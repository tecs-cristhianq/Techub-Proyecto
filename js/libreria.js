// Librería & Trueque: filtros, buscador, carrusel y publicar. TEMA: DOM, Eventos y Queries en JS
let libros = [...LIBROS, ...JSON.parse(localStorage.getItem('librosExtra') || '[]')];
let filtro = 'todos', ciclo = '', texto = '';
const lista = document.querySelector('#listaLibros');

function cardLibro(l){
  const badge = l.tipo === 'trueque' ? '♾️ Trueque' : 'S/ ' + l.precio;
  return `<article class="tarjeta"><span class="badge-t">${badge}</span>${imgBox(l.imagen, l.titulo, 'r34 portada', '📘')}
    <small class="azul">Diseño de Software - Ciclo ${l.ciclo}</small><h3>${l.titulo}</h3><p class="mb-1">${l.autor}</p>
    <p class="peque">Estado: ${l.estado}<br>👤 Por: ${l.por}</p>
    ${esMio(l) ? botonesMios(l) : `<button class="btn btn-primary w-100 accion" data-id="${l.id}">${l.tipo === 'trueque' ? 'Solicitar trueque' : 'Contactar Vendedor'}</button>`}</article>`;
}
function pintar(){
  const f = libros.filter(l =>
    (filtro === 'todos' || (filtro === 'ciclo' ? l.ciclo <= 3 : l.tipo === filtro)) &&
    (!ciclo || l.ciclo == ciclo) && (l.titulo + l.autor).toLowerCase().includes(texto));
  lista.innerHTML = f.length ? f.map(cardLibro).join('') : '<p class="vacio">No hay publicaciones con esos filtros.</p>';
}
// TEMA: Bootstrap – carrusel grande: en escritorio foto a la izquierda e información a la derecha; en celular la foto con degradado negro
function pintarCarrusel(){
  const ventas = libros.filter(l => l.tipo === 'venta').slice(0, 5);
  document.querySelector('#carruselInd').innerHTML = ventas.map((l, i) => `<button type="button" data-bs-target="#carrusel" data-bs-slide-to="${i}" class="${i === 0 ? 'active' : ''}" aria-label="Libro ${i + 1}"></button>`).join('');
  document.querySelector('#carruselItems').innerHTML = ventas.map((l, i) =>
    `<div class="carousel-item ${i === 0 ? 'active' : ''}"><div class="slide-g"><div class="foto">${imgBox(l.imagen, l.titulo, '', '📘')}</div>
    <div class="info"><span class="etiqueta">En venta · Ciclo ${l.ciclo}</span><h3>${l.titulo}</h3><p class="autor">${l.autor}</p>
    <p class="peque mb-2">Estado: ${l.estado}<br>👤 ${l.por}</p><b class="precio">S/ ${l.precio}</b>
    <button class="btn btn-primary mt-2 comprar" data-id="${l.id}">Contactar Vendedor</button></div></div></div>`).join('');
}
document.querySelector('#carruselItems').addEventListener('click', e => {
  const b = e.target.closest('.comprar'); if(!b || !requireLogin()) return;
  const l = libros.find(x => x.id == b.dataset.id);
  alert(`Enviamos tu mensaje a ${l.por} por «${l.titulo}».`);
});
pintar(); pintarCarrusel();

document.querySelectorAll('.chip[data-f]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.chip[data-f]').forEach(x => x.classList.remove('activo'));
  b.classList.add('activo'); filtro = b.dataset.f; pintar();
}));
document.querySelector('#masFiltros').addEventListener('click', () => document.querySelector('#selCiclo').classList.toggle('d-none'));
document.querySelector('#selCiclo').addEventListener('change', e => { ciclo = e.target.value; pintar(); });
document.querySelector('#buscarLibro').addEventListener('input', e => { texto = e.target.value.toLowerCase(); pintar(); });
lista.addEventListener('click', e => {
  const b = e.target.closest('.accion'); if(!b || !requireLogin()) return;
  const l = libros.find(x => x.id == b.dataset.id);
  alert(`Enviamos tu solicitud a ${l.por} por «${l.titulo}».`);   // TEMA: Alertas JS
});

// Publicar o editar libro (TEMA: Modal)
let editId = null;
const recargar = () => { libros = [...LIBROS, ...getLista('librosExtra')]; pintar(); pintarCarrusel(); };
crearModal('modalPublicar', 'Publicar libro', `<form id="formPub"><div class="row g-3">
  <div class="col-12"><label class="form-label" for="pTitulo">Título</label><input class="form-control" id="pTitulo" required></div>
  <div class="col-md-6"><label class="form-label" for="pAutor">Autor</label><input class="form-control" id="pAutor" required></div>
  <div class="col-md-6"><label class="form-label" for="pEstado">Estado del libro</label><input class="form-control" id="pEstado" placeholder="Ej. Como nuevo" required></div>
  <div class="col-md-4"><label class="form-label" for="pTipo">Tipo</label><select class="form-select" id="pTipo"><option value="trueque">Trueque</option><option value="venta">En venta</option></select></div>
  <div class="col-md-4"><label class="form-label" for="pPrecio">Precio (S/)</label><input class="form-control" id="pPrecio" type="number" min="0" value="0"></div>
  <div class="col-md-4"><label class="form-label" for="pCiclo">Ciclo</label><select class="form-select" id="pCiclo">${[1,2,3,4,5,6].map(c => `<option>${c}</option>`).join('')}</select></div>
  <div class="col-12"><label class="form-label" for="pImg">URL de la imagen (opcional)</label><input class="form-control" id="pImg"></div>
  <div class="col-12"><button class="btn btn-primary w-100" id="btnEnviarPub">Publicar</button></div></div></form>`);
function abrirForm(l){
  editId = l ? l.id : null;
  document.querySelector('#modalPublicar .modal-title').textContent = l ? 'Editar publicación' : 'Publicar libro';
  document.querySelector('#btnEnviarPub').textContent = l ? 'Guardar cambios' : 'Publicar';
  pTitulo.value = l ? l.titulo : ''; pAutor.value = l ? l.autor : ''; pEstado.value = l ? l.estado : '';
  pTipo.value = l ? l.tipo : 'trueque'; pPrecio.value = l ? l.precio : 0; pCiclo.value = l ? l.ciclo : 1; pImg.value = l ? l.imagen : '';
  mostrarModal('modalPublicar');
}
document.querySelector('#btnPublicar').addEventListener('click', () => { if(requireLogin()) abrirForm(); });
lista.addEventListener('click', e => {
  const b = e.target.closest('.editar, .borrar'); if(!b) return;
  const extra = getLista('librosExtra'), l = extra.find(x => x.id == b.dataset.id);
  if(b.classList.contains('editar')) abrirForm(l);
  else if(confirm('¿Borrar esta publicación?')){ setLista('librosExtra', extra.filter(x => x.id != l.id)); recargar(); }
});
document.querySelector('#formPub').addEventListener('submit', e => {
  e.preventDefault();
  const datos = {titulo: pTitulo.value, autor: pAutor.value, estado: pEstado.value, tipo: pTipo.value, precio: +pPrecio.value, ciclo: +pCiclo.value, imagen: pImg.value.trim()};
  const extra = getLista('librosExtra');
  if(editId){   // editar: se guarda al instante
    setLista('librosExtra', extra.map(x => x.id === editId ? {...x, ...datos} : x));
    recargar(); ocultarModal('modalPublicar'); alert('Publicación actualizada.'); return;
  }
  const btn = document.querySelector('#btnEnviarPub');
  btn.disabled = true; btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Validando la publicación…';
  setTimeout(() => {   // simula que alguien revisa que la publicación sea apropiada
    extra.push({id: Date.now(), owner: usuarioId(), por: nombreActual() + ' (tú)', ...datos});
    setLista('librosExtra', extra); recargar();
    e.target.reset(); btn.disabled = false; btn.textContent = 'Publicar'; ocultarModal('modalPublicar');
    alert('¡Tu publicación fue aprobada!');
  }, 2500);
});
