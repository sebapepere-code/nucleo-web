import { SinAlmacen, catalogo } from '../servidor/datos.js';
const responder = (d, seg) => Response.json(d, { headers: {
  'cache-control': 'public, max-age=0, must-revalidate',
  'vercel-cdn-cache-control': `max-age=${seg}`,
  'vercel-cache-tag': 'catalogo',
} });
export async function GET() {
  try { return responder(await catalogo(), 3600); }
  catch (e) {
    // Sin almacenamiento la web sigue con sus catálogos de siempre. No se mandan listas vacías: borrarían la copia del visitante.
    if (e instanceof SinAlmacen) return responder({ disponible: false }, 300);
    throw e;
  }
}
