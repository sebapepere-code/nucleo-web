// Guarda los cambios de los catálogos y las capturas que se suben desde el panel.
// En Vercel usa un Blob privado; en la compu, la carpeta .datos (no se sube al repo).
const enNube = () => !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const CATALOGO = 'catalogo.json';
/** El almacenamiento no responde (por ejemplo, Vercel lo pausa 30 días si se pasa el límite del plan gratis). */
export class SinAlmacen extends Error {}
const nube = async tarea => {
  try { return await tarea(await import('@vercel/blob')); }
  catch (e) { console.error('Almacenamiento no disponible:', e?.message); throw new SinAlmacen(e?.message, { cause: e }); }
};
export const CATEGORIAS = ['clientes', 'proyectos-propios', 'propuestas'];

async function leer(ruta) {
  if (enNube()) {
    return nube(async ({ get }) => {
      const r = await get(ruta, { access: 'private', useCache: false });
      return r && r.stream ? Buffer.from(await new Response(r.stream).arrayBuffer()) : null;
    });
  }
  if (process.env.VERCEL) return null; // publicada, pero todavía sin almacenamiento conectado
  const fs = await import('node:fs/promises');
  try { return await fs.readFile(new URL('../.datos/' + ruta, import.meta.url)); } catch { return null; }
}
async function escribir(ruta, cuerpo, tipo) {
  if (enNube()) {
    await nube(({ put }) => put(ruta, cuerpo, { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: tipo }));
    return;
  }
  if (process.env.VERCEL) throw new Error('Falta conectar el almacenamiento (Blob).');
  const fs = await import('node:fs/promises');
  const u = new URL('../.datos/' + ruta, import.meta.url);
  await fs.mkdir(new URL('.', u), { recursive: true });
  await fs.writeFile(u, cuerpo);
}

/** cambios: lo editado de las webs que vienen con la página. nuevos: las webs agregadas desde el panel. */
export async function catalogo() {
  const b = await leer(CATALOGO);
  const d = b ? JSON.parse(b.toString('utf8')) : {};
  return { version: d.version || 0, cambios: d.cambios || {}, nuevos: Object.fromEntries(CATEGORIAS.map(c => [c, d.nuevos?.[c] || []])) };
}
export async function guardarCatalogo(d) {
  d.version++;
  await escribir(CATALOGO, JSON.stringify(d), 'application/json');
  // Borra la copia de la red de Vercel: el cambio lo ve todo el mundo al instante.
  if (process.env.VERCEL) {
    const { dangerouslyDeleteByTag } = await import('@vercel/functions');
    await dangerouslyDeleteByTag('catalogo');
  }
  return d;
}
export const guardarFoto = (nombre, buf, tipo) => escribir('fotos/' + nombre, buf, tipo);
export const leerFoto = nombre => leer('fotos/' + nombre);
