// Cuenta: perfil guardado en el navegador (por usuario). TEMA: localStorage, DOM y Eventos
const s = getSesion();
const base = {nombre: s ? s.nombre : 'Invitado', carrera: 'Diseño y Desarrollo de Software', correo: s ? s.correo : '', telefono: '', sede: 'Sede Lima', bio: '', foto: ''};
const campos = ['nombre', 'carrera', 'correo', 'telefono', 'sede', 'bio'];
const leerPerfil = () => ({...base, ...getPerfil()});
const guardarPerfil = p => localStorage.setItem(perfilKey(), JSON.stringify(p));
function pintar(){
  const p = leerPerfil();
  campos.forEach(c => document.querySelector('#f_' + c).value = p[c]);
  document.querySelector('#nombrePerfil').textContent = p.nombre;
  const av = document.querySelector('#avatar');
  av.innerHTML = p.foto ? `<img src="${p.foto}" alt="Foto de perfil">` : `<span>${p.nombre.split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase()}</span>`;
}
pintar();
document.querySelector('#btnFoto').addEventListener('click', () => document.querySelector('#inputFoto').click());
document.querySelector('#inputFoto').addEventListener('change', e => {
  const f = e.target.files[0]; if(!f) return;
  const lector = new FileReader();
  lector.onload = () => { const p = leerPerfil(); p.foto = lector.result; guardarPerfil(p); pintar(); };
  lector.readAsDataURL(f);
});
document.querySelector('#formPerfil').addEventListener('submit', e => {
  e.preventDefault(); if(!requireLogin()) return;
  const p = leerPerfil(); campos.forEach(c => p[c] = document.querySelector('#f_' + c).value.trim() || p[c]);
  guardarPerfil(p); pintar();
  alert('Cambios guardados. Tu nombre ya se actualizó en todas las páginas.');   // TEMA: Alertas JS
});
document.querySelector('#btnCancelar').addEventListener('click', pintar);
const prefs = JSON.parse(localStorage.getItem('prefs') || '{"p1":true,"p2":true,"p3":false}');
document.querySelectorAll('.pref').forEach(i => {
  i.checked = !!prefs[i.id];
  i.addEventListener('change', () => { prefs[i.id] = i.checked; localStorage.setItem('prefs', JSON.stringify(prefs)); });
});
document.querySelector('#btnCerrar').addEventListener('click', cerrarSesion);

// Mis publicaciones de todos los módulos, con un indicador del módulo
const MODS = [
  {key:'librosExtra', mod:'Librería & Trueque', url:'libreria.html', neon:'#ff8a3d', t:i => i.titulo},
  {key:'lugaresExtra', mod:'Nutrición & Campus', url:'nutricion.html', neon:'#ffd23f', t:i => i.de + ' → ' + i.a},
  {key:'cuartosExtra', mod:'Alojamiento', url:'alojamiento.html', neon:'#ff4d6d', t:i => i.nombre},
  {key:'equipos', mod:'Zona Gamer', url:'zonagamer.html', neon:'#b66dff', t:i => i.juego + ' – ' + i.desc}];
function pintarMis(){
  const cont = document.querySelector('#listaMisPub');
  if(!s){ cont.innerHTML = '<p class="vacio">Inicia sesión para ver tus publicaciones.</p>'; return; }
  const items = [];
  MODS.forEach(m => getLista(m.key).filter(i => i.owner === s.usuario).forEach(i => items.push({m, i})));
  cont.innerHTML = items.length ? items.map(({m, i}) => `<article class="tarjeta" style="--neon:${m.neon}"><span class="badge-mod">${m.mod}</span><h3 class="mt-4">${m.t(i)}</h3>
    <div class="d-flex gap-2"><a class="btn btn-sm btn-outline-light flex-fill" href="${m.url}">Ver y editar</a><button class="btn btn-sm btn-outline-danger flex-fill borrar-mis" data-k="${m.key}" data-id="${i.id}">🗑️ Borrar</button></div></article>`).join('')
    : '<p class="vacio">Aún no has publicado nada. Prueba en Librería & Trueque, Nutrición & Campus, Alojamiento o Zona Gamer.</p>';
}
document.querySelector('#listaMisPub').addEventListener('click', e => {
  const b = e.target.closest('.borrar-mis'); if(!b || !confirm('¿Borrar esta publicación?')) return;
  setLista(b.dataset.k, getLista(b.dataset.k).filter(x => x.id != b.dataset.id)); pintarMis();
});
pintarMis();
