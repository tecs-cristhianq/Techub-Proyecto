// Nutrición & Campus: "buenos points", filtros, pedidos y delivery. TEMA: DOM, Eventos y Queries en JS
let tipo = 'todos';
const lugares = () => [...LUGARES, ...getLista('lugaresExtra')];
const lista = document.querySelector('#listaLugares');
function pintar(){
  const f = lugares().filter(l => tipo === 'todos' || l.tipo === tipo || (tipo === 'delivery' && l.delivery));
  lista.innerHTML = f.map(l => `<article class="tarjeta"><span class="badge-t">⏳ ${l.estado}</span>
    <p class="mb-1 mt-4">📍 <b>De: ${l.de}</b></p><p class="mb-2">➡️ A: ${l.a}</p>
    <p class="peque">Envío: ${l.envio} · ${l.pago}<br>${l.delivery ? '🛵 Incluye delivery' : 'Sin delivery'}</p>
    <button class="btn btn-primary w-100 pedir" data-id="${l.id}">💬 Coordinar Pedido</button>${botonesMios(l)}</article>`).join('') || '<p class="vacio">No hay puntos para este filtro.</p>';
}
pintar();
document.querySelectorAll('.chip[data-f]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.chip[data-f]').forEach(x => x.classList.remove('activo'));
  b.classList.add('activo'); tipo = b.dataset.f; pintar();
}));

// Coordinar pedido: menú + formulario (TEMA: Modal)
crearModal('modalPedido', 'Coordinar pedido', '<div id="menuLugar" class="mb-3"></div><form id="formPedido"><label class="form-label" for="qPedido">¿Qué quieres pedir?</label><input class="form-control mb-3" id="qPedido" required><label class="form-label" for="qDonde">Punto de entrega</label><input class="form-control mb-3" id="qDonde" required><button class="btn btn-primary w-100">Enviar pedido</button></form>');
lista.addEventListener('click', e => {
  const b = e.target.closest('.pedir'); if(!b || !requireLogin()) return;
  const l = lugares().find(x => x.id == b.dataset.id);
  document.querySelector('#menuLugar').innerHTML = `<h3 class="h5">Menú en ${l.de}</h3><ul>${l.menu.map(m => `<li>${m}</li>`).join('')}</ul>`;
  mostrarModal('modalPedido');
});
document.querySelector('#formPedido').addEventListener('submit', e => {
  e.preventDefault(); ocultarModal('modalPedido'); e.target.reset();
  alert('Pedido enviado. Coordina por chat con quien hace el delivery.');   // TEMA: Alertas JS
});

// Ofrecer delivery: días y horas disponibles
const dias = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
crearModal('modalDelivery', 'Ofrecer Delivery', `<form id="formDelivery"><p class="mb-2">Días disponibles</p><div class="d-flex flex-wrap gap-3 mb-3">${dias.map(d => `<div class="form-check"><input class="form-check-input" type="checkbox" id="d${d}" value="${d}"><label class="form-check-label" for="d${d}">${d}</label></div>`).join('')}</div>
  <div class="row g-3 mb-3"><div class="col-6"><label class="form-label" for="hDesde">Desde</label><input class="form-control" type="time" id="hDesde" value="12:00" required></div><div class="col-6"><label class="form-label" for="hHasta">Hasta</label><input class="form-control" type="time" id="hHasta" value="14:00" required></div></div>
  <button class="btn btn-primary w-100">Activar delivery</button><button type="button" class="btn btn-outline-light w-100 mt-2" id="btnParar">Dejar de ofrecer delivery</button></form>`);
document.querySelector('#btnDelivery').addEventListener('click', () => { if(requireLogin()) mostrarModal('modalDelivery'); });
document.querySelector('#formDelivery').addEventListener('submit', e => {
  e.preventDefault();
  const sel = [...document.querySelectorAll('#formDelivery input[type=checkbox]:checked')].map(c => c.value);
  if(!sel.length){ alert('Elige al menos un día.'); return; }
  localStorage.setItem('delivery', JSON.stringify({dias: sel, desde: hDesde.value, hasta: hHasta.value}));
  localStorage.setItem('estadoUsuario','delivery'); actualizarEstado(); ocultarModal('modalDelivery');
  alert(`Delivery activo: ${sel.join(', ')} de ${hDesde.value} a ${hHasta.value}.`);
});
document.querySelector('#btnParar').addEventListener('click', () => { localStorage.removeItem('delivery'); localStorage.setItem('estadoUsuario','delivery'); actualizarEstado(); ocultarModal('modalDelivery'); });

// Publicar o editar un lugar (TEMA: Modal)
let editL = null;
crearModal('modalLugar', 'Publicar lugar', `<form id="formLugar"><div class="row g-3">
  <div class="col-md-6"><label class="form-label" for="lDe">Nombre del lugar (De)</label><input class="form-control" id="lDe" required></div>
  <div class="col-md-6"><label class="form-label" for="lA">Dónde entregan / ubicación (A)</label><input class="form-control" id="lA" required></div>
  <div class="col-md-6"><label class="form-label" for="lTipo">Tipo</label><select class="form-select" id="lTipo"><option value="menus">Menús</option><option value="microondas">Microondas</option><option value="delivery">Delivery Alumno</option><option value="estudio">Zona de Estudio</option></select></div>
  <div class="col-md-6"><label class="form-label" for="lEstado">Estado</label><input class="form-control" id="lEstado" value="Disponible" required></div>
  <div class="col-md-6"><label class="form-label" for="lEnvio">Costo de envío</label><input class="form-control" id="lEnvio" placeholder="Ej. S/ 2.00 o No incluye" required></div>
  <div class="col-md-6"><label class="form-label" for="lPago">Forma de pago</label><input class="form-control" id="lPago" placeholder="Ej. Yape / Efectivo" required></div>
  <div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" id="lDelivery"><label class="form-check-label" for="lDelivery">Incluye delivery</label></div></div>
  <div class="col-12"><label class="form-label" for="lMenu">Menú o detalles (uno por línea)</label><textarea class="form-control" id="lMenu" rows="3" required></textarea></div>
  <div class="col-12"><button class="btn btn-primary w-100" id="btnEnviarLugar">Publicar</button></div></div></form>`);
function abrirLugar(l){
  editL = l ? l.id : null;
  document.querySelector('#modalLugar .modal-title').textContent = l ? 'Editar lugar' : 'Publicar lugar';
  document.querySelector('#btnEnviarLugar').textContent = l ? 'Guardar cambios' : 'Publicar';
  lDe.value = l ? l.de : ''; lA.value = l ? l.a : ''; lTipo.value = l ? l.tipo : 'menus'; lEstado.value = l ? l.estado : 'Disponible';
  lEnvio.value = l ? l.envio : ''; lPago.value = l ? l.pago : ''; lDelivery.checked = l ? l.delivery : false; lMenu.value = l ? l.menu.join('\n') : '';
  mostrarModal('modalLugar');
}
document.querySelector('#btnPublicarLugar').addEventListener('click', () => { if(requireLogin()) abrirLugar(); });
lista.addEventListener('click', e => {
  const b = e.target.closest('.editar, .borrar'); if(!b) return;
  const extra = getLista('lugaresExtra'), l = extra.find(x => x.id == b.dataset.id);
  if(b.classList.contains('editar')) abrirLugar(l);
  else if(confirm('¿Borrar esta publicación?')){ setLista('lugaresExtra', extra.filter(x => x.id != l.id)); pintar(); }
});
document.querySelector('#formLugar').addEventListener('submit', e => {
  e.preventDefault();
  const datos = {de: lDe.value, a: lA.value, tipo: lTipo.value, estado: lEstado.value, envio: lEnvio.value, pago: lPago.value, delivery: lDelivery.checked, menu: lMenu.value.split('\n').map(x => x.trim()).filter(Boolean)};
  const extra = getLista('lugaresExtra');
  if(editL) setLista('lugaresExtra', extra.map(x => x.id === editL ? {...x, ...datos} : x));
  else { extra.push({id: Date.now(), owner: usuarioId(), ...datos}); setLista('lugaresExtra', extra); }
  pintar(); ocultarModal('modalLugar'); alert(editL ? 'Publicación actualizada.' : '¡Lugar publicado!');
});
