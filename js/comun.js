// ===== comun.js: código compartido por todas las páginas =====
// TEMA: DOM – el encabezado, el menú y el pie se construyen aquí una sola vez para todas las páginas

// ---------- Sesión (TEMA: localStorage) ----------
function getSesion(){ return JSON.parse(localStorage.getItem('sesion') || sessionStorage.getItem('sesion') || 'null'); }
function guardarSesion(s, mantener){
  // Borra cualquier sesión anterior (en ambos lugares) para que no quede un nombre viejo
  localStorage.removeItem('sesion'); sessionStorage.removeItem('sesion');
  (mantener ? localStorage : sessionStorage).setItem('sesion', JSON.stringify(s));
}
// Perfil guardado por usuario: el nombre editado en Cuenta se usa en todas las páginas
function perfilKey(){ const s = getSesion(); return 'perfil_' + (s ? s.usuario : 'invitado'); }
function getPerfil(){ return JSON.parse(localStorage.getItem(perfilKey()) || '{}'); }
function nombreActual(){ const s = getSesion(); return getPerfil().nombre || (s ? s.nombre : 'Invitado'); }
function cerrarSesion(){ localStorage.removeItem('sesion'); sessionStorage.removeItem('sesion'); location.href = 'login.html'; }

// ---------- Validación del login ----------
const NOMBRES = ["Carlos Mamani","Lucía Fernández","Diego Ramos","Valeria Quispe","Mateo Huamán","Sofía Castillo"];
function detectarTipo(v){
  if(/^\d+$/.test(v)) return v.length === 8 ? 'dni' : v.length === 6 ? 'codigo' : 'numero';
  return v.includes('@') ? 'correo' : 'otro';
}
function validarCredenciales(usuario, clave){
  usuario = usuario.trim();
  if(!usuario) return {error:'Escribe tu DNI, código de alumno o correo institucional.'};
  const tipo = detectarTipo(usuario);
  if(tipo === 'numero') return {error:'Los números deben ser de 8 dígitos (DNI) o 6 (código de alumno).'};
  if(tipo === 'otro') return {error:'Formato inválido: usa tu DNI, tu código o tu correo @tecsup.edu.pe.'};
  if(tipo === 'correo' && !/^[a-z]+(\.[a-z]+)+@tecsup\.edu\.pe$/i.test(usuario)) return {error:'Usa tu correo institucional: nombre.apellido@tecsup.edu.pe'};
  if(!clave) return {error:'Escribe tu contraseña.'};
  if(clave.length < 8) return {error:'La contraseña es muy corta: mínimo 8 caracteres.'};
  if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/.test(clave)) return {error:'La contraseña debe tener mayúscula, minúscula, número y un carácter especial.'};
  let nombre, correo;
  if(tipo === 'correo'){
    correo = usuario.toLowerCase();
    nombre = correo.split('@')[0].split('.').map(p => p[0].toUpperCase() + p.slice(1)).join(' ');
  } else {
    nombre = NOMBRES[parseInt(usuario, 10) % NOMBRES.length];
    correo = nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(' ').join('.') + '@tecsup.edu.pe';
  }
  return {ok:true, sesion:{usuario, tipo, nombre, correo}};
}

// ---------- Utilidades ----------
// Imagen con tamaño fijo (clase r34, r169, r11) y fondo de reemplazo si no carga
function imgBox(url, alt, clase, emoji){
  return `<div class="img-box ${clase}"><span>${emoji || '🖼️'}</span>${url ? `<img src="${url}" alt="${alt}" onerror="this.remove()">` : ''}</div>`;
}
// TEMA: Modal – Bootstrap crea el modal desde este molde
function crearModal(id, titulo, cuerpo){
  const d = document.createElement('div');
  d.innerHTML = `<div class="modal fade" id="${id}" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><h2 class="modal-title fs-4">${titulo}</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body">${cuerpo}</div></div></div></div>`;
  document.body.appendChild(d.firstElementChild);
}
function mostrarModal(id){ bootstrap.Modal.getOrCreateInstance(document.getElementById(id)).show(); }
function ocultarModal(id){ bootstrap.Modal.getOrCreateInstance(document.getElementById(id)).hide(); }
function requireLogin(){ if(getSesion()) return true; mostrarModal('modalLogin'); return false; }

// ---------- Estado: en línea / en delivery / inactivo ----------
const ESTADOS = {linea:'Sistema en línea', delivery:'En delivery', inactivo:'Inactivo'};
function getEstado(){ return localStorage.getItem('estadoUsuario') || 'linea'; }
function setEstado(e){ localStorage.setItem('estadoUsuario', e); if(e !== 'delivery') localStorage.removeItem('delivery'); actualizarEstado(); }
function actualizarEstado(){
  const e = getEstado();
  document.querySelector('#estadoTxt').textContent = ESTADOS[e];
  document.querySelector('#estadoIco').textContent = e === 'delivery' ? '🛵' : '';
  document.querySelector('#estado').className = 'estado ' + e;
}
// ---------- Ojo para mostrar / ocultar contraseña ----------
function ojoHTML(id){
  return `<button type="button" class="ojo" data-target="${id}" aria-label="Mostrar u ocultar contraseña" aria-pressed="false">
  <svg class="abierto" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
  <svg class="cerrado" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg></button>`;
}
function activarOjos(){
  document.querySelectorAll('.ojo').forEach(b => b.addEventListener('click', () => {
    const inp = document.getElementById(b.dataset.target), ver = inp.type === 'password';
    inp.type = ver ? 'text' : 'password'; b.setAttribute('aria-pressed', ver);
  }));
}
const LOGO_HTML = '<span class="logo-box"><span>🎓</span><img src="img/logo.png" alt="Logo TecHub" onerror="this.remove()"></span>';

// ---------- Búsqueda general ----------
function buscarGlobal(q){
  q = q.toLowerCase();
  const r = [];
  const extra = JSON.parse(localStorage.getItem('librosExtra') || '[]');
  [...LIBROS, ...extra].forEach(l => { if((l.titulo + l.autor).toLowerCase().includes(q)) r.push({m:'Librería & Trueque', t:l.titulo, u:'libreria.html'}); });
  [...LUGARES, ...getLista('lugaresExtra')].forEach(l => { if((l.de + l.a + l.menu.join(' ')).toLowerCase().includes(q)) r.push({m:'Nutrición & Campus', t:l.de + ' → ' + l.a, u:'nutricion.html'}); });
  [...CUARTOS, ...getLista('cuartosExtra')].forEach(c => { if((c.nombre + c.direccion + c.zona).toLowerCase().includes(q)) r.push({m:'Alojamiento', t:c.nombre, u:'alojamiento.html'}); });
  COMPANEROS.forEach(c => { if((c.nombre + c.zona + c.ref).toLowerCase().includes(q)) r.push({m:'Movilidad', t:c.nombre + ' (' + c.zona + ')', u:'movilidad.html'}); });
  (JSON.parse(localStorage.getItem('equipos') || 'null') || EQUIPOS).forEach(e => { if((e.juego + e.desc).toLowerCase().includes(q)) r.push({m:'Zona Gamer', t:'Equipo de ' + e.juego, u:'zonagamer.html'}); });
  return r;
}

// ---------- Construcción de la página ----------
const MENU = [["inicio","Panel Principal","📊"],["libreria","Librería & Trueque","📚"],["nutricion","Nutrición & Campus","🍔"],["alojamiento","Alojamiento","🏠"],["movilidad","Movilidad","🚕"],["zonagamer","Zona Gamer","🎮"],["cuenta","Cuenta","👤"]];

function construirShell(){
  const pagina = document.body.dataset.pagina, s = getSesion();
  const nombre = nombreActual();
  const cab = document.createElement('header');   // TEMA: HTML semántico
  cab.className = 'top';
  cab.innerHTML = `
    <button class="icbtn d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#menuLateral" aria-controls="menuLateral" aria-label="Abrir menú">☰</button>
    <a class="logo-movil d-lg-none" href="inicio.html">${LOGO_HTML}<b>Tec<span>Hub</span></b></a>
    <form class="buscador" id="formBuscar" role="search"><label class="visually-hidden" for="buscar">Buscar en todos los módulos</label><input id="buscar" type="search" placeholder="Buscar en todos los módulos..."></form>
    <div class="dropdown"><button class="estado linea" id="estado" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Cambiar mi estado"><i class="punto"></i><span class="ico-est" id="estadoIco"></span><span id="estadoTxt">Sistema en línea</span><span class="flecha">▾</span></button>
      <ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark">
        <li><button class="dropdown-item" data-e="linea">🟢 En línea</button></li>
        <li><button class="dropdown-item" data-e="delivery">🛵 En delivery</button></li>
        <li><button class="dropdown-item" data-e="inactivo">⚪ Inactivo</button></li></ul></div>
    <div class="dropdown"><button class="icbtn" data-bs-toggle="dropdown" aria-label="Notificaciones">🔔<span class="n">${NOTIFS.length}</span></button>
      <ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark p-2" style="min-width:260px">${NOTIFS.map(n => `<li class="p-2 small">${n.ico} ${n.texto.replace('{nombre}', nombre)}</li>`).join('')}</ul></div>
    <a class="icbtn" href="cuenta.html" aria-label="Configuración de la cuenta">⚙️</a>`;

  const main = document.querySelector('main');
  const layout = document.createElement('div'); layout.className = 'layout';
  const side = document.createElement('aside'); side.className = 'side';
  const der = document.createElement('div'); der.className = 'derecha';
  // TEMA: Bootstrap – offcanvas-lg: panel lateral en celular, barra fija a pantalla completa en escritorio
  side.innerHTML = `<nav class="offcanvas-lg offcanvas-start sidebar" id="menuLateral" tabindex="-1" aria-label="Menú principal">
    <div class="side-logo"><a href="inicio.html" class="logo-lado">${LOGO_HTML}<b>Tec<span>Hub</span></b></a><button type="button" class="btn-close btn-close-white ms-auto d-lg-none" data-bs-dismiss="offcanvas" data-bs-target="#menuLateral" aria-label="Cerrar"></button></div>
    <div class="offcanvas-body"><div class="perfil"><div class="avatar-s"></div><div><b>Diseño de Soft.</b><small>Ciclo 1</small></div></div>
    ${MENU.map(m => `<a class="item ${m[0] === pagina ? 'activo' : ''}" href="${m[0]}.html"${m[0] === pagina ? ' aria-current="page"' : ''}><span class="ico">${m[2]}</span>${m[1]}</a>`).join('')}
    <a class="item mt-auto" href="#" id="btnSalir"><span class="ico">🚪</span>${s ? 'Cerrar sesión' : 'Iniciar sesión'}</a></div></nav>`;
  main.before(layout); der.append(cab, main); layout.append(side, der);

  crearModal('modalLogin', 'Inicia sesión para continuar', `<form id="formModalLogin" novalidate><label class="form-label" for="mlUsuario">DNI, código o correo institucional</label><input class="form-control mb-3" id="mlUsuario"><label class="form-label" for="mlClave">Contraseña</label><div class="campo-ojo mb-3"><input class="form-control" id="mlClave" type="password">${ojoHTML('mlClave')}</div><div class="text-danger mb-3 d-none" id="mlError" role="alert"></div><button class="btn btn-primary w-100">Ingresar</button></form>`);
  crearModal('modalBusqueda', 'Resultados de la búsqueda', '<ul class="list-group" id="resBusqueda"></ul>');

  // TEMA: Eventos – envío de formularios y clics
  document.querySelector('#btnSalir').addEventListener('click', e => { e.preventDefault(); s ? cerrarSesion() : location.href = 'login.html'; });
  document.querySelectorAll('#estado + .dropdown-menu [data-e]').forEach(b => b.addEventListener('click', () => {
    if(b.dataset.e === 'delivery' && !localStorage.getItem('delivery')){
      alert('Primero elige tus días y horas en Nutrición & Campus → Ofrecer Delivery.'); location.href = 'nutricion.html'; return;
    }
    setEstado(b.dataset.e);
  }));
  document.querySelector('#formModalLogin').addEventListener('submit', e => {
    e.preventDefault();
    const r = validarCredenciales(document.querySelector('#mlUsuario').value, document.querySelector('#mlClave').value);
    const err = document.querySelector('#mlError');
    if(!r.ok){ err.textContent = r.error; err.classList.remove('d-none'); return; }
    guardarSesion(r.sesion, true); location.reload();
  });
  document.querySelector('#formBuscar').addEventListener('submit', e => {
    e.preventDefault();
    const q = document.querySelector('#buscar').value.trim();
    if(!q) return;
    const res = buscarGlobal(q);
    document.querySelector('#resBusqueda').innerHTML = res.length ? res.map(r => `<li class="list-group-item"><a href="${r.u}" class="text-decoration-none"><b>${r.m}:</b> ${r.t}</a></li>`).join('') : '<li class="list-group-item">Sin resultados para esa búsqueda.</li>';
    mostrarModal('modalBusqueda');
  });
  actualizarEstado();
}

function construirPie(){
  const f = document.createElement('footer');
  f.innerHTML = '<p class="mb-1">¿Problemas para ingresar? Escribe a la mesa de ayuda</p><p class="mb-0">© 2026 Tecsup · Comunidad TecHub</p>';
  const cont = document.querySelector('.derecha') || document.querySelector('.login-form');
  cont.appendChild(f);
  if(document.body.dataset.login) cont.insertAdjacentHTML('beforeend', '<div class="tecsup-logo">Tecsup</div>');
}

if(!document.body.dataset.login) construirShell();
construirPie();
activarOjos();

// ---------- Publicaciones propias (editar / borrar). TEMA: localStorage ----------
function getLista(k){ return JSON.parse(localStorage.getItem(k) || '[]'); }
function setLista(k, a){ localStorage.setItem(k, JSON.stringify(a)); }
function usuarioId(){ const s = getSesion(); return s ? s.usuario : ''; }
function esMio(i){ return !!i.owner && i.owner === usuarioId(); }
function botonesMios(i){
  return esMio(i) ? `<div class="d-flex gap-2 mt-2"><button class="btn btn-sm btn-outline-light flex-fill editar" data-id="${i.id}">✏️ Editar</button><button class="btn btn-sm btn-outline-danger flex-fill borrar" data-id="${i.id}">🗑️ Borrar</button></div>` : '';
}
