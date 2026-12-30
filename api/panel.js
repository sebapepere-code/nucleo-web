import { randomBytes } from 'node:crypto';
import { CATEGORIAS, SinAlmacen, catalogo, guardarCatalogo, guardarFoto } from '../servidor/datos.js';
import { claveCorrecta, conSesion, cookieNueva, cookieVacia } from '../servidor/sesion.js';
const json = (o, status = 200, h = {}) => Response.json(o, { status, headers: { 'cache-control': 'no-store', ...h } });
const intentos = new Map();
const protegido = f => async req => {
  try { return await f(req); }
  catch (e) {
    if (e instanceof SinAlmacen) return json({ error: 'Vercel pausó el almacenamiento del panel, así que ahora no se puede guardar. Tu web sigue funcionando igual.' }, 503);
    throw e;
  }
};

const esFoto = v => /^\/subidas\/[a-z0-9-]{1,100}\.(webp|png|jpg)$/.test(v || '');
function enlace(v) {
  let t = String(v ?? '').trim();
  if (t && !/^[a-z][a-z0-9+.-]*:/i.test(t)) t = 'https://' + t;
  try { const u = new URL(t); if (/^https?:$/.test(u.protocol) && u.hostname.includes('.') && u.href.length < 500) return u.href; } catch { /* sigue abajo */ }
  throw 'El link no es válido. Tiene que ser como https://tuweb.com';
}
function limpiar(b, exigeFoto) {
  const titulo = String(b.titulo ?? '').trim().replace(/\s+/g, ' ').slice(0, 80);
  if (!titulo) throw 'Falta el nombre.';
  const link = enlace(b.link);
  if (b.img && !esFoto(b.img)) throw 'La imagen no es válida.';
  if (exigeFoto && !b.img) throw 'Falta la imagen de la página.';
  return { titulo, link, ...(b.img ? { img: b.img } : {}) };
}

export const GET = protegido(async req => {
  if (!conSesion(req)) return json({ error: 'Entrá con tu contraseña.' }, 401);
  return json(await catalogo());
});

export const POST = protegido(async req => {
  const a = new URL(req.url).searchParams.get('a');
  const origen = req.headers.get('origin');
  if (origen && new URL(origen).host !== (req.headers.get('x-forwarded-host') || req.headers.get('host'))) return json({ error: 'Origen no permitido.' }, 403);

  if (a === 'entrar') {
    if (!process.env.PANEL_CLAVE || !process.env.PANEL_SECRETO) return json({ error: 'El panel todavía no tiene contraseña configurada.' }, 503);
    const ip = (req.headers.get('x-forwarded-for') || 'local').split(',')[0], i = intentos.get(ip) || { n: 0, t: 0 };
    if (i.n >= 8 && Date.now() - i.t < 600000) return json({ error: 'Demasiados intentos. Probá de nuevo en 10 minutos.' }, 429);
    const { clave } = await req.json().catch(() => ({}));
    if (!claveCorrecta(clave || '')) {
      intentos.set(ip, { n: Date.now() - i.t < 600000 ? i.n + 1 : 1, t: Date.now() });
      await new Promise(r => setTimeout(r, 700));
      return json({ error: 'La contraseña no es correcta.' }, 401);
    }
    intentos.delete(ip);
    return json({ ok: true }, 200, { 'set-cookie': cookieNueva() });
  }
  if (a === 'salir') return json({ ok: true }, 200, { 'set-cookie': cookieVacia() });
  if (!conSesion(req)) return json({ error: 'La sesión venció. Entrá de nuevo.' }, 401);

  if (a === 'foto') {
    const b = Buffer.from(await req.arrayBuffer());
    if (b.length > 4e6) return json({ error: 'La imagen es muy pesada.' }, 413);
    const ext = b.length < 12 ? '' : b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP' ? 'webp' : b.readUInt32BE(0) === 0x89504e47 ? 'png' : b.readUInt16BE(0) === 0xffd8 ? 'jpg' : '';
    if (!ext) return json({ error: 'El archivo no es una imagen válida.' }, 415);
    const n = `${Date.now().toString(36)}-${randomBytes(4).toString('hex')}.${ext}`;
    await guardarFoto(n, b, { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' }[ext]);
    return json({ url: '/subidas/' + n });
  }

  const b = await req.json().catch(() => null);
  if (!b || typeof b !== 'object') return json({ error: 'Formato inválido.' }, 400);
  const d = await catalogo();
  try {
    if (a === 'agregar') {
      if (!CATEGORIAS.includes(b.categoria)) throw 'Elegí una categoría.';
      d.nuevos[b.categoria].unshift({ id: `${b.categoria}/n-${randomBytes(5).toString('hex')}`, ...limpiar(b, true) });
    } else if (a === 'editar') {
      const id = String(b.id || ''), cat = CATEGORIAS.find(c => id.startsWith(c + '/'));
      if (!cat || !/^[a-z-]+\/[a-z0-9-]{1,80}$/.test(id)) throw 'Esa página no existe.';
      const lista = d.nuevos[cat], i = lista.findIndex(x => x.id === id);
      if (i >= 0) lista[i] = { ...lista[i], ...limpiar(b, false) };
      else if (id.startsWith(cat + '/n-')) throw 'Esa página ya no existe.';
      else d.cambios[id] = { ...d.cambios[id], ...limpiar(b, false) };
    } else if (a === 'eliminar') {
      const cat = CATEGORIAS.find(c => String(b.id || '').startsWith(c + '/')), lista = d.nuevos[cat] || [];
      const i = lista.findIndex(x => x.id === b.id);
      if (i < 0) throw 'Solo se eliminan las páginas agregadas desde el panel.';
      lista.splice(i, 1);
    } else return json({ error: 'Acción desconocida.' }, 404);
  } catch (e) { if (typeof e === 'string') return json({ error: e }, 422); throw e; }
  return json(await guardarCatalogo(d));
});
