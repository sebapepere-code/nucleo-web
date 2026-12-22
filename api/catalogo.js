import { catalogo } from '../servidor/datos.js';
export async function GET() {
  return Response.json(await catalogo(), { headers: {
    'cache-control': 'public, max-age=0, must-revalidate',
    'vercel-cdn-cache-control': 'max-age=3600',
    'vercel-cache-tag': 'catalogo',
  } });
}
