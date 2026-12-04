// Inicio. TEMA: DOM y Queries en JS
const s = getSesion();
// Un color neón distinto por módulo (TEMA: Variables CSS: se pasa como --neon)
const NEONES = ['#ff8a3d','#ffd23f','#ff4d6d','#00e5ff','#b66dff','#39ff88'];
document.querySelector('#nombreUsuario').textContent = s ? nombreActual() : 'invitado';
document.querySelector('#modulos').innerHTML = MODULOS.map((m, i) =>
  `<a class="tarjeta modulo" style="--neon:${NEONES[i]}" href="${m.url}"><div class="caja-ico">${m.ico}</div><div><h3>${m.nombre}</h3><p class="peque mb-0">${m.desc}</p></div></a>`).join('');
document.querySelector('#nSolicitudes').textContent = SOLICITUDES.length;
document.querySelector('#nNotifs').textContent = NOTIFS.length;

crearModal('modalSol', 'Solicitudes pendientes', '<ul class="list-group" id="listaSol"></ul>');
crearModal('modalNot', 'Notificaciones', '<ul class="list-group" id="listaNot"></ul>');
document.querySelector('#listaNot').innerHTML = NOTIFS.map(n => `<li class="list-group-item">${n.ico} ${n.texto.replace('{nombre}', s ? nombreActual() : 'invitado')}</li>`).join('');
document.querySelector('#listaSol').innerHTML = SOLICITUDES.map((x, i) =>
  `<li class="list-group-item d-flex flex-wrap gap-2 justify-content-between align-items-center"><span>${x.texto}</span><span><button class="btn btn-sm btn-primary" data-r="aceptada">Aceptar</button> <button class="btn btn-sm btn-outline-light" data-r="rechazada">Rechazar</button></span></li>`).join('');

// TEMA: Eventos
document.querySelector('#btnSol').addEventListener('click', () => { if(requireLogin()) mostrarModal('modalSol'); });
document.querySelector('#btnNot').addEventListener('click', () => mostrarModal('modalNot'));
document.querySelector('#listaSol').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  alert('Solicitud ' + b.dataset.r + '.');   // TEMA: Alertas JS
  b.closest('li').remove();
});
