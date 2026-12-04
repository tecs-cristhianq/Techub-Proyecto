// Zona Gamer: equipos neón con logo, unirse y crear equipos. TEMA: DOM, Eventos y Queries en JS
const NEONES = ['#00e5ff','#39ff88','#ff4d6d','#ffd23f','#ff8a3d','#b66dff'];
let equipos = JSON.parse(localStorage.getItem('equipos') || 'null') || EQUIPOS.map(e => ({...e}));

// Los equipos de ejemplo siempre toman logo, color y textos de datos.js (así tus cambios se ven); solo se conservan los cupos
equipos = equipos.map(e => { const b = EQUIPOS.find(x => x.id === e.id); return b ? {...e, juego: b.juego, desc: b.desc, horario: b.horario, max: b.max, neon: b.neon, emoji: b.emoji, logo: b.logo} : e; });

const lista = document.querySelector('#listaEquipos');
const guardar = () => localStorage.setItem('equipos', JSON.stringify(equipos));
// Grupos a los que me uní (por usuario)
const kUnidos = () => 'unidos_' + usuarioId();
const getUnidos = () => getLista(kUnidos());
function pintar(){
  const q = document.querySelector('#buscarEquipo').value.toLowerCase(), unidos = getUnidos();
  const f = equipos.filter(e => (e.juego + e.desc).toLowerCase().includes(q));
  lista.innerHTML = f.map(e => {
    const cupos = Array.from({length: e.max}, (_, i) => `<span class="cupo ${i < e.miembros ? 'lleno' : ''}">${i < e.miembros ? i + 1 : '+'}</span>`).join('');
    const dentro = unidos.includes(e.id);
    return `<article class="tarjeta equipo" style="--neon:${e.neon || '#00e5ff'}"><h3>${e.desc}</h3><p class="peque mb-3">Horario: ${e.horario}</p>
      <div class="fila-juego"><span class="logo-juego">${imgBox(e.logo, 'Logo de ' + e.juego, 'r11', e.emoji || '🎮')}</span><b>${e.juego}</b></div>
      <div class="d-flex gap-2 my-3 flex-wrap">${cupos}</div>
      ${dentro ? `<button class="btn-unir salir" data-id="${e.id}">Salir del grupo</button>` : `<button class="btn-unir unir" data-id="${e.id}">Solicitar Unirse</button>`}${botonesMios(e)}</article>`;
  }).join('') || '<p class="vacio">No encontramos equipos con ese nombre.</p>';
  document.querySelector('#nEquipos').textContent = equipos.filter(e => e.miembros < e.max).length;
}
pintar();
document.querySelector('#buscarEquipo').addEventListener('input', pintar);
lista.addEventListener('click', e => {
  const b = e.target.closest('.unir, .salir, .editar, .borrar'); if(!b) return;
  if(b.classList.contains('unir') || b.classList.contains('salir')){ if(!requireLogin()) return; }
  const eq = equipos.find(x => x.id == b.dataset.id);
  if(b.classList.contains('unir')){
    if(eq.miembros >= eq.max){ alert('😕 El equipo de ' + eq.juego + ' está lleno.'); return; }   // TEMA: Alertas JS
    eq.miembros++; setLista(kUnidos(), [...getUnidos(), eq.id]); guardar(); pintar(); alert('¡Te uniste al equipo de ' + eq.juego + '!');
  } else if(b.classList.contains('salir')){
    if(!confirm('¿Salir del grupo de ' + eq.juego + '?')) return;
    eq.miembros = Math.max(0, eq.miembros - 1); setLista(kUnidos(), getUnidos().filter(x => x !== eq.id)); guardar(); pintar();
  } else if(b.classList.contains('editar')) abrirEquipo(eq);
  else if(confirm('¿Borrar este equipo?')){ equipos = equipos.filter(x => x.id !== eq.id); setLista(kUnidos(), getUnidos().filter(x => x !== eq.id)); guardar(); pintar(); }
});

// Crear equipo con imagen del juego: un link o una imagen subida desde el equipo (TEMA: Modal)
crearModal('modalEquipo', 'Crear equipo', `<form id="formEquipo"><label class="form-label" for="eJuego">Juego</label><input class="form-control mb-3" id="eJuego" required>
  <label class="form-label" for="eDesc">Título del equipo (¿a quién buscas?)</label><input class="form-control mb-3" id="eDesc" placeholder="Ej. Duelista requerido" required>
  <label class="form-label" for="eHorario">Horario</label><input class="form-control mb-3" id="eHorario" placeholder="Ej. Noches (8pm - 11pm)" required>
  <label class="form-label" for="eMax">Cupos del equipo</label><input class="form-control mb-3" id="eMax" type="number" min="2" max="10" value="5">
  <label class="form-label" for="eLogoUrl">Imagen del juego: pega un link…</label><input class="form-control mb-2" id="eLogoUrl" placeholder="https://...">
  <label class="form-label" for="eLogoArchivo">…o sube una imagen</label><input class="form-control mb-3" id="eLogoArchivo" type="file" accept="image/*">
  <button class="btn btn-primary w-100">Crear equipo</button></form>`);
let editE = null;
function abrirEquipo(eq){
  editE = eq ? eq.id : null;
  document.querySelector('#modalEquipo .modal-title').textContent = eq ? 'Editar equipo' : 'Crear equipo';
  document.querySelector('#formEquipo button:last-child').textContent = eq ? 'Guardar cambios' : 'Crear equipo';
  eJuego.value = eq ? eq.juego : ''; eDesc.value = eq ? eq.desc : ''; eHorario.value = eq ? eq.horario : '';
  eMax.value = eq ? eq.max : 5; eLogoUrl.value = eq && !String(eq.logo).startsWith('data:') ? eq.logo : ''; eLogoArchivo.value = '';
  mostrarModal('modalEquipo');
}
document.querySelector('#btnCrear').addEventListener('click', () => { if(requireLogin()) abrirEquipo(); });
document.querySelector('#formEquipo').addEventListener('submit', e => {
  e.preventDefault();
  const guardarEq = logo => {
    if(editE){
      equipos = equipos.map(x => x.id === editE ? {...x, juego: eJuego.value, desc: eDesc.value, horario: eHorario.value, max: Math.max(+eMax.value, x.miembros), logo: logo || x.logo} : x);
    } else {
      const id = Date.now();
      equipos.push({id, owner: usuarioId(), neon: NEONES[equipos.length % NEONES.length], emoji: '🎮', logo, juego: eJuego.value, desc: eDesc.value, horario: eHorario.value, max: +eMax.value, miembros: 1});
      setLista(kUnidos(), [...getUnidos(), id]);   // quien crea el equipo ya está dentro
    }
    guardar(); pintar(); e.target.reset(); ocultarModal('modalEquipo');
  };
  const archivo = eLogoArchivo.files[0];
  if(archivo){ const lector = new FileReader(); lector.onload = () => guardarEq(lector.result); lector.readAsDataURL(archivo); }
  else guardarEq(eLogoUrl.value.trim());
});
