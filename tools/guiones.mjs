// Guion de cada recorrido: el mismo orden y los mismos segundos para compu y celular.
// ir: baja hasta un selector o altura · clic: toca algo · abrir: cambia de página · sin nada: espera.
// Un valor { compu, celu } permite apuntar distinto en cada pantalla sin cambiar el tiempo.
const RAZ = 'https://raz-group-bienes-raices.vercel.app';
const PG = 'https://pg-perfumes-web.vercel.app';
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
  raz: { url: RAZ + '/', espera: 8000, pasos: [
    { seg: 2.2 },
    { ir: '#propiedades', seg: 1.6 }, { seg: 1 },
    { ir: '#procesos', seg: 1.6 }, { seg: 1 },
    { abrir: RAZ + '/propiedades', seg: 1.2 }, { ir: { compu: 480, celu: 620 }, seg: 1.8 }, { seg: 1 }, { ir: { compu: 1250, celu: 1500 }, seg: 1.6 },
    { abrir: RAZ + '/propiedades/patios-rodo-2dorm', seg: 1.8 }, { ir: 620, seg: 1.8 }, { seg: 0.8 },
    { abrir: RAZ + '/servicios', seg: 1.4 }, { ir: '#procesos', seg: 1.6 },
    { clic: ['button', 'Vender'], seg: 1.5 }, { clic: ['button', 'Alquilar'], seg: 1.5 }, { clic: ['button', 'Invertir'], seg: 1.7 },
  ] },
  yeni: { url: 'https://www.yeninspira.com/', pasos: [
    { seg: 2.6 },
    { ir: '#testimonios', seg: 1.8 }, { seg: 1.6 },
    { ir: '#diferenciales', seg: 1.8 }, { seg: 1.6 },
    { ir: '#faq', seg: 1.8 }, { clic: '#faq button, #faq summary', seg: 1.8 },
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
};
