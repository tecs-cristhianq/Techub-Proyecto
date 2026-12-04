// Alojamiento: tarjetas, filtros, Google Maps y publicar / editar / borrar. TEMA: DOM, Eventos y Modal
const cuartos = () => [...CUARTOS, ...getLista('cuartosExtra')];
const lista = document.querySelector('#listaCuartos');
function pintar(){
  const z = document.querySelector('#fZona').value, p = +document.querySelector('#fPrecio').value;
  const f = cuartos().filter(c => (!z || c.zona === z) && (!p || c.precio <= p));
  lista.innerHTML = f.map(c => `<article class="tarjeta">${imgBox(c.imagen, c.nombre, 'r169', '🏠')}
    <h3 class="mt-3">${c.nombre}</h3><p class="mb-1">📍 ${c.direccion}</p>
    <p class="peque">${c.detalle}<br>Pago: ${c.metodo}</p><p class="fs-4 fw-bold azul">S/ ${c.precio} <small class="peque">al mes</small></p>
    <div class="d-flex gap-2 flex-wrap"><a class="btn btn-outline-light flex-fill" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.direccion + ', Lima')}">📍 Ver en Google Maps</a>
    ${esMio(c) ? '' : `<button class="btn btn-primary flex-fill contactar" data-id="${c.id}">Contactar</button>`}</div>${botonesMios(c)}</article>`).join('') || '<p class="vacio">No hay habitaciones con esos filtros.</p>';
}
pintar();
document.querySelectorAll('#fZona,#fPrecio').forEach(el => el.addEventListener('change', pintar));
lista.addEventListener('click', e => {
  const b = e.target.closest('.contactar');
  if(b){ if(!requireLogin()) return; const c = cuartos().find(x => x.id == b.dataset.id); alert(`Contacto del dueño: ${c.contacto}`); return; }   // TEMA: Alertas JS
  const m = e.target.closest('.editar, .borrar'); if(!m) return;
  const extra = getLista('cuartosExtra'), c = extra.find(x => x.id == m.dataset.id);
  if(m.classList.contains('editar')) abrirCuarto(c);
  else if(confirm('¿Borrar esta publicación?')){ setLista('cuartosExtra', extra.filter(x => x.id != c.id)); pintar(); }
});
// Publicar o editar habitación
let editC = null;
crearModal('modalCuarto', 'Publicar habitación', `<form id="formCuarto"><div class="row g-3">
  <div class="col-12"><label class="form-label" for="aNombre">Título</label><input class="form-control" id="aNombre" placeholder="Ej. Cuarto amoblado con baño propio" required></div>
  <div class="col-md-8"><label class="form-label" for="aDir">Dirección</label><input class="form-control" id="aDir" required></div>
  <div class="col-md-4"><label class="form-label" for="aZona">Zona</label><select class="form-select" id="aZona"><option>Santa Anita</option><option>Ate</option><option>El Agustino</option></select></div>
  <div class="col-md-4"><label class="form-label" for="aPrecio">Precio al mes (S/)</label><input class="form-control" id="aPrecio" type="number" min="0" required></div>
  <div class="col-md-8"><label class="form-label" for="aMetodo">Método de pago</label><input class="form-control" id="aMetodo" placeholder="Ej. Yape o efectivo" required></div>
  <div class="col-12"><label class="form-label" for="aContacto">Teléfono de contacto</label><input class="form-control" id="aContacto" required></div>
  <div class="col-12"><label class="form-label" for="aDetalle">Detalles</label><textarea class="form-control" id="aDetalle" rows="2" required></textarea></div>
  <div class="col-12"><label class="form-label" for="aImg">URL de la imagen (opcional)</label><input class="form-control" id="aImg"></div>
  <div class="col-12"><button class="btn btn-primary w-100" id="btnEnviarCuarto">Publicar</button></div></div></form>`);
function abrirCuarto(c){
  editC = c ? c.id : null;
  document.querySelector('#modalCuarto .modal-title').textContent = c ? 'Editar habitación' : 'Publicar habitación';
  document.querySelector('#btnEnviarCuarto').textContent = c ? 'Guardar cambios' : 'Publicar';
  aNombre.value = c ? c.nombre : ''; aDir.value = c ? c.direccion : ''; aZona.value = c ? c.zona : 'Santa Anita'; aPrecio.value = c ? c.precio : '';
  aMetodo.value = c ? c.metodo : ''; aContacto.value = c ? c.contacto : ''; aDetalle.value = c ? c.detalle : ''; aImg.value = c ? c.imagen : '';
  mostrarModal('modalCuarto');
}
document.querySelector('#btnPublicarCuarto').addEventListener('click', () => { if(requireLogin()) abrirCuarto(); });
document.querySelector('#formCuarto').addEventListener('submit', e => {
  e.preventDefault();
  const datos = {nombre: aNombre.value, direccion: aDir.value, zona: aZona.value, precio: +aPrecio.value, metodo: aMetodo.value, contacto: aContacto.value, detalle: aDetalle.value, imagen: aImg.value.trim()};
  const extra = getLista('cuartosExtra');
  if(editC) setLista('cuartosExtra', extra.map(x => x.id === editC ? {...x, ...datos} : x));
  else { extra.push({id: Date.now(), owner: usuarioId(), ...datos}); setLista('cuartosExtra', extra); }
  pintar(); ocultarModal('modalCuarto'); alert(editC ? 'Publicación actualizada.' : '¡Habitación publicada!');
});
