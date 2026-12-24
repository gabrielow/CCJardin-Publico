// Conservar los enlaces anteriores a la demostración sin cargar un simulador.
const secciones = new Map([
  ['#sec-pilares', 'propuesta'],
  ['#sec-gobierno', 'como'],
  ['#sec-tramites', 'economia'],
  ['#sec-proyectos', 'propuesta'],
  ['#sec-rentas', 'dinero'],
  ['#sec-reclamos', 'ejemplo']
]);
location.replace('index.html#' + (secciones.get(location.hash) || 'cuentas'));
