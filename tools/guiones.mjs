// Guion de cada recorrido: el mismo orden y los mismos segundos para compu y celular.
// ir: baja hasta un selector o altura · clic: toca algo · abrir: cambia de página · sin nada: espera.
// Un valor { compu, celu } permite apuntar distinto en cada pantalla sin cambiar el tiempo.
const RAZ = 'https://raz-group-nueva.vercel.app';
const PE = 'https://perfumes-arabes-kohl.vercel.app';
const KI = 'https://kin-editor-landing.vercel.app';
const PG = 'https://pg-perfumes-web.vercel.app';
const VW = 'https://volkswagen-uy-web.vercel.app';
const MO = 'https://monster-energy-web-eta.vercel.app';
const DO = 'https://doritos-web.vercel.app';
const JB = 'https://jbl-uruguay-web.vercel.app';
const CC = 'https://coca-cola-uy-web.vercel.app';
const FO = 'https://ford-uruguay-web.vercel.app';
export const GUIONES = {
  amira: { url: 'https://amira-pos-web.vercel.app/', pasos: [
    { seg: 2.4 },
    { ir: '#antes', seg: 1.8 }, { seg: 1.2 },
    { ir: '#funciones', seg: 1.8 }, { seg: 1 },
    { clic: '#funciones .key[data-i="1"]', seg: 1.7 }, { clic: '#funciones .key[data-i="2"]', seg: 1.7 }, { clic: '#funciones .key[data-i="5"]', seg: 1.7 },
    { ir: '#celular', seg: 1.8 }, { seg: 1.8 },
    { ir: '#precio', seg: 1.8 }, { seg: 0.8 }, { clic: ['#precio button', 'Uruguay'], seg: 1.8 },
    { ir: '#empezar', seg: 2 }, { seg: 1.8 },
  ] },
  raz: { url: RAZ + '/', espera: 9000, calentar: true, pasos: [
    { seg: 2.6 },
    { ir: ['h2', 'Propiedades destacadas'], dy: -40, seg: 1.8 }, { seg: 1.4 },
    { ir: ['h2', 'El proceso'], dy: -40, seg: 1.8 }, { seg: 0.6 }, { clic: ['button', 'Comprar'], seg: 1.4 }, { clic: ['button', 'Invertir'], seg: 1.4 },
    { ir: ['h2', 'Mapa de propiedades'], dy: -30, seg: 2 }, { seg: 1.8 },
    { abrir: RAZ + '/propiedades', espera: 6000, seg: 1.8 }, { ir: { compu: 480, celu: 560 }, seg: 1.8 }, { seg: 1 }, { ir: { compu: 1200, celu: 1500 }, seg: 1.8 }, { seg: 0.6 },
    { abrir: RAZ + '/propiedades/patios-rodo-2dorm', espera: 6000, seg: 2 }, { ir: 620, seg: 1.8 }, { seg: 1.2 },
  ] },
  venhux: { url: 'https://venhux-web.vercel.app/', pasos: [
    { seg: 2.6 },
    { ir: '#servicios', seg: 1.8 }, { seg: 1.4 },
    { ir: '#packs', seg: 1.9 }, { clic: '.pk[data-i="0"]', seg: 1.5 }, { clic: '.pk[data-i="2"]', seg: 1.5 }, { clic: '.pk[data-i="3"]', seg: 1.7 },
    { ir: '#catalogo', seg: 1.9 }, { seg: 0.8 }, { clic: ['#filtros button', 'Carteles'], seg: 1.4 }, { clic: ['#filtros button', 'Todos'], seg: 1.4 },
    { ir: '#empresa', seg: 1.9 }, { seg: 1.4 }, { ir: '#contacto', seg: 1.7 }, { seg: 1.2 },
  ] },
  perfumes: { url: PE + '/', pasos: [
    { seg: 2.6 },
    { ir: '#catalogo', seg: 1.8 }, { seg: 1.6 },
    { ir: '#diferenciales', seg: 1.7 }, { seg: 1 }, { ir: '#alquimia', seg: 1.8 }, { seg: 1.4 },
    { abrir: PE + '/catalogo.html', seg: 1.8 }, { ir: { compu: 620, celu: 620 }, seg: 1.8 }, { seg: 0.8 }, { ir: { compu: 1350, celu: 1500 }, seg: 1.8 }, { seg: 0.8 },
    { abrir: PE + '/khamrah.html', seg: 2.4 }, { ir: { compu: 500, celu: 700 }, seg: 1.8 }, { seg: 1.2 },
    { abrir: PE + '/nosotros.html', seg: 1.8 }, { ir: { compu: 650, celu: 700 }, seg: 1.8 }, { seg: 1 },
  ] },
  kin: { url: KI + '/', pasos: [
    { seg: 2.6 },
    { ir: '#trabajos', seg: 1.8 }, { seg: 2.8 },
    { ir: '#clientes', seg: 1.8 }, { seg: 1.4 }, { ir: '#proceso', seg: 1.8 }, { seg: 1.8 },
    { ir: '#faq', seg: 1.7 }, { clic: '.faq__q', seg: 1.6 }, { ir: '#contacto', seg: 1.7 }, { seg: 1 },
    { abrir: KI + '/portafolio.html', seg: 2 }, { ir: { compu: 500, celu: 560 }, seg: 1.8 }, { seg: 1.6 },
  ] },
  yeni: { url: 'https://www.yeninspira.com/', pasos: [
    { seg: 2.6 },
    { ir: '.testimonios', seg: 1.8 }, { seg: 1.6 },
    { ir: '.diferenciales', seg: 1.8 }, { seg: 1.6 },
    { ir: '.faq, #faq', seg: 1.8 }, { clic: '.faq button, .faq summary, #faq button', seg: 1.8 },
    { abrir: 'https://www.yeninspira.com/servicios.html', seg: 1.8 }, { ir: 700, seg: 1.8 }, { seg: 1 }, { ir: 1500, seg: 1.8 }, { seg: 1 },
    { abrir: 'https://www.yeninspira.com/mi-historia.html', seg: 1.8 }, { ir: 700, seg: 1.8 }, { seg: 1.2 },
  ] },
  pg: { url: PG + '/', pasos: [
    { seg: 2.6 },
    { ir: '#catalogo', seg: 1.8 }, { seg: 1 },
    { clic: ['#catalogo button', 'Árabes'], seg: 1.8 }, { clic: ['#catalogo button', 'Diseñador'], seg: 1.8 }, { ir: { compu: 1500, celu: 1300 }, seg: 1.6 }, { seg: 0.6 },
    { abrir: PG + '/perfume/lattafa-yara-pink-elixir', seg: 2 },
    { clic: ['button', '10 ml'], seg: 1.5 }, { clic: ['button', '100 ml'], seg: 1.3 },
    { ir: { compu: 700, celu: 800 }, seg: 1.8 }, { seg: 1 }, { ir: { compu: 1450, celu: 1900 }, seg: 1.8 }, { seg: 1 },
    { ir: 0, seg: 1.6 }, { clic: ['button', 'Agregar al carrito'], seg: 2.6 },
  ] },
  vanguardia: { url: 'https://vanguardia-formaciones.vercel.app/', pasos: [
    { seg: 2.4 },
    { ir: 1000, seg: 2.6 }, { seg: 1.2 }, { ir: 2000, seg: 2.6 }, { seg: 1.2 }, { ir: 3000, seg: 2.6 }, { seg: 1.2 }, { ir: 4000, seg: 2.6 }, { seg: 1.2 },
    { ir: '#contacto', seg: 2.2 }, { seg: 2 },
  ] },
  volkswagen: { url: VW + '/', pasos: [
    { seg: 2 }, { clic: ['.hero__opt', 'Tiguan'], seg: 1.6 }, { clic: ['.hero__opt', 'Amarok'], seg: 1.6 },
    { ir: '#encontra', seg: 1.6 }, { clic: ['.opt', 'Ciudad y ruta'], seg: 1 }, { clic: ['.opt', 'Cinco y equipaje'], seg: 1 }, { clic: ['.opt', 'Más de USD'], seg: 1.6 },
    { ir: '.suvw', seg: 1.7 }, { seg: 0.8 }, { ir: '#gama', seg: 1.5 }, { clic: ['#gama button', 'Pick-up'], seg: 1.6 },
    { abrir: VW + '/modelos/tiguan/', seg: 1.7 }, { ir: ['button', 'Verde Avocado'], dy: { compu: -640, celu: -260 }, seg: 1.8 }, { clic: ['button', 'Verde Avocado'], seg: 1.5 }, { clic: ['button', 'Negro Profundo'], seg: 1.5 },
    { ir: '.feat', dy: -120, seg: 1.6 }, { seg: 1 }, { ir: ['a', 'Cotizar esta versión'], dy: -500, seg: 2 }, { seg: 1 },
  ] },
  monster: { url: MO + '/', pasos: [
    { seg: 2.4 },
    { ir: '#bebidas', seg: 1.8 }, { clic: '.picker__b:nth-of-type(2)', seg: 1.5 }, { clic: '.picker__b:nth-of-type(4)', seg: 1.5 }, { clic: '.picker__b:nth-of-type(5)', seg: 1.7 },
    { ir: '.beast', seg: 1.8 }, { ir: { compu: 3600, celu: 3800 }, seg: 2.6 }, { seg: 0.6 }, { ir: '.videos', seg: 1.6 }, { seg: 1 },
    { abrir: MO + '/bebidas/', seg: 1.6 }, { ir: '.dcard__a', dy: -120, seg: 1.8 }, { seg: 0.8 },
    { abrir: MO + '/bebidas/mango-loco/', seg: 2.2 }, { ir: { compu: 700, celu: 800 }, seg: 1.8 }, { seg: 1.2 }, { ir: { compu: 1150, celu: 1500 }, seg: 1.6 }, { seg: 1 },
  ] },
  doritos: { url: DO + '/', pasos: [
    { seg: 2.4 },
    { ir: '#flavors', seg: 1.7 }, { clic: ['.fl__th', 'COOL RANCH'], seg: 1.5 }, { clic: ['.fl__th', 'SRIRACHA'], seg: 1.5 }, { clic: ['.fl__th', 'SALSA'], seg: 1.5 },
    { ir: '#lineup', seg: 1.6 }, { seg: 0.8 },
    { ir: '#crunch', seg: 1.6 }, { clic: ['button', 'MAKE IT RAIN'], seg: 2.8 },
    { ir: '#recipes', seg: 1.8 }, { seg: 0.8 },
    { abrir: DO + '/products/index.html', seg: 1.5 }, { clic: ['.flt', 'FLAMIN'], seg: 1 }, { ir: '.flt', dy: -40, seg: 1.4 }, { seg: 0.8 },
    { abrir: DO + '/products/nacho-cheese/index.html', seg: 2.2 }, { ir: { compu: 750, celu: 800 }, seg: 1.8 }, { seg: 1.2 },
  ] },
  jbl: { url: JB + '/', pasos: [
    { seg: 1.8 },
    { ir: '#lineup', seg: 1.4 }, { clic: ['#lineup .seg__b', 'fiesta'], seg: 1.6 },
    { ir: '#regalos', seg: 1.3 }, { seg: 0.5 },
    { ir: '[data-anc-switch]', dy: { compu: -560, celu: -560 }, seg: 1.7 },
    { marca: 'sonido', clic: '[data-anc-sound]', seg: 3.8 }, { clic: '[data-anc-switch]', seg: 3.4 },
    { ir: '#casa', seg: 1.4 }, { seg: 0.7 }, { ir: '#original', seg: 1.4 }, { seg: 0.7 }, { ir: '#historia', seg: 1.4 }, { seg: 0.7 },
    { abrir: JB + '/auriculares/index.html', seg: 1.7 }, { ir: '.pcard', dy: -170, seg: 1.5 }, { clic: ['.seg__b', 'True wireless'], seg: 1.8 }, { ir: { compu: 1450, celu: 1700 }, seg: 1.4 }, { seg: 0.6 },
  ] },
  'coca-cola': { url: CC + '/', pasos: [
    { seg: 2.4 },
    { ir: '#variedades', seg: 1.7 }, { clic: ['.seg__btn', 'Liviano'], seg: 1.7 }, { clic: ['.seg__btn', 'Sin Az'], seg: 1.7 },
    { ir: '#momentos', seg: 1.8 }, { seg: 0.8 }, { ir: { compu: 2550, celu: 2700 }, seg: 1.5 }, { seg: 0.8 },
    { ir: '#marcas', seg: 1.7 }, { seg: 1.2 }, { ir: '#hecha', seg: 1.7 }, { seg: 1 },
    { abrir: CC + '/marcas/fanta/', seg: 2.2 }, { clic: ['.rail__btn', 'Sin Az'], seg: 1.8 }, { ir: { compu: 850, celu: 900 }, seg: 1.8 }, { seg: 1.2 },
  ] },
  ford: { url: FO + '/', pasos: [
    { seg: 2.2 },
    { ir: '.terreno', seg: 1.7 }, { clic: '#tab-aventura', seg: 1.6 }, { clic: '#tab-performance', seg: 1.6 },
    { ir: '.imposible', seg: 1.7 }, { ir: { compu: 3500, celu: 3000 }, seg: 2.4 }, { seg: 0.6 },
    { ir: '.leyendas', seg: 1.8 }, { compu: { clic: ['button', 'Ver Bronco'] }, celu: { ir: 5500 }, seg: 1.7 },
    { abrir: FO + '/vehiculos/mustang/', seg: 2 }, { ir: ['button', 'Carbonized'], dy: { compu: -640, celu: -560 }, seg: 1.9 }, { clic: ['button', 'Carbonized'], seg: 1.4 }, { clic: ['button', 'Shadow'], seg: 1.4 },
    { ir: '.eq__btn', dy: -120, seg: 1.5 }, { clic: ['.eq__btn', 'TECNOLOG'], seg: 1.6 }, { ir: '.gal__it', dy: -120, seg: 1.7 }, { seg: 1 },
  ] },
};
