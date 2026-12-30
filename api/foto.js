import { SinAlmacen, leerFoto } from '../servidor/datos.js';
const TIPOS = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' };
export async function GET(req) {
  const m = /^[a-z0-9-]{1,100}\.(webp|png|jpg)$/.exec(new URL(req.url).searchParams.get('n') || '');
  let b;
  try { b = m && await leerFoto(m[0]); }
  catch (e) { if (e instanceof SinAlmacen) return new Response('No disponible', { status: 503, headers: { 'cache-control': 'no-store' } }); throw e; }
  if (!b) return new Response('No encontrada', { status: 404 });
  return new Response(b, { headers: { 'content-type': TIPOS[m[1]], 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=31536000, immutable' } });
}
