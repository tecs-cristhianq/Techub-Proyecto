// Movilidad: formulario de ruta, resultados de ejemplo y mapa. TEMA: DOM, Eventos y Queries en JS
const mapa = document.querySelector('#mapa');
const enlace = document.querySelector('#enlaceMapa');
const SEDE_MAPA = 'TECSUP Lima, Santa Anita';
mapa.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(SEDE_MAPA) + '&output=embed';

// Días que viaja (botones que se activan o desactivan)
document.querySelectorAll('.dia').forEach(b => b.addEventListener('click', () => {
  b.classList.toggle('activo'); b.setAttribute('aria-pressed', b.classList.contains('activo'));
}));

function datosRuta(){
  const origen = (document.querySelector('#distrito').value + ' ' + document.querySelector('#referencia').value).trim();
  const medio = document.querySelector('input[name=medio]:checked').value;
  return {origen, destino: document.querySelector('#sede').value, medio};
}
// Ver ruta: actualiza el iframe e intenta mostrar el camino azul
document.querySelector('#btnRuta').addEventListener('click', () => {
  const r = datosRuta();
  if(!r.origen){ alert('Escribe tu distrito o punto de referencia para ver la ruta.'); return; }
  mapa.src = `https://maps.google.com/maps?saddr=${encodeURIComponent(r.origen + ', Lima')}&daddr=${encodeURIComponent(r.destino)}&output=embed`;
  const modo = r.medio === 'Bus' ? 'transit' : 'driving';
  enlace.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(r.origen + ', Lima')}&destination=${encodeURIComponent(r.destino)}&travelmode=${modo}`;
});

// Buscar compañeros cercanos (resultados de ejemplo)
document.querySelector('#formRuta').addEventListener('submit', e => {
  e.preventDefault();
  if(!requireLogin()) return;
  const radio = +document.querySelector('#radio').value;
  const f = COMPANEROS.filter(c => c.dist <= radio);
  document.querySelector('#resultados').innerHTML = f.length ? f.map(c => `<article class="tarjeta"><h3>${c.nombre}</h3>
    <p class="mb-1">📍 ${c.zona} · cerca de ${c.ref} (${c.dist} m)</p><p class="peque">${c.medio} · sale ${c.hora} · ${c.dias}</p>
    <button class="btn btn-primary w-100 unirme" data-n="${c.nombre}">Proponer viajar juntos</button></article>`).join('') : '<p class="vacio">No hay compañeros dentro de ese radio. Prueba con uno mayor.</p>';
});
document.querySelector('#resultados').addEventListener('click', e => {
  const b = e.target.closest('.unirme'); if(b) alert('Propuesta enviada a ' + b.dataset.n + '.');
});
