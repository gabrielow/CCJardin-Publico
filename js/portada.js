// La propuesta se puede leer sin JavaScript. Los enlaces antiguos siguen siendo útiles.
function abrirTema() {
  const id = location.hash.slice(1);
  const destino = document.getElementById(id === 'plaza' ? 'ejemplo' : id);
  if (!destino) return;
  const detalle = destino.matches('details') ? destino : destino.querySelector(':scope > details:only-of-type');
  if (detalle) detalle.open = true;
  destino.scrollIntoView({block: 'start'});
}
window.addEventListener('hashchange', abrirTema);
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', () => {
    if (enlace.hash === location.hash) abrirTema();
  });
});
abrirTema();
