import { createHmac, createHash, timingSafeEqual } from 'node:crypto';
const DIAS = 30;
const secreto = () => { const s = process.env.PANEL_SECRETO; if (!s || s.length < 24) throw new Error('Falta PANEL_SECRETO'); return s; };
const firma = t => createHmac('sha256', secreto()).update(t).digest('base64url');
const igual = (a, b) => timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());
export const claveCorrecta = c => !!process.env.PANEL_CLAVE && igual(c, process.env.PANEL_CLAVE);
export function cookieNueva() {
  const v = String(Date.now() + DIAS * 864e5);
  return `nw_panel=${v}.${firma(v)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${DIAS * 86400}${process.env.VERCEL ? '; Secure' : ''}`;
}
export const cookieVacia = () => `nw_panel=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${process.env.VERCEL ? '; Secure' : ''}`;
export function conSesion(req) {
  const m = /(?:^|;\s*)nw_panel=(\d+)\.([\w-]+)/.exec(req.headers.get('cookie') || '');
  return !!m && +m[1] > Date.now() && igual(m[2], firma(m[1]));
}
