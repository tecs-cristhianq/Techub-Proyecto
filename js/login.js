// Login inteligente. TEMA: Eventos, DOM y Queries en JS (querySelector)
const campo = document.querySelector('#usuario');
const ayuda = document.querySelector('#ayuda');
const clave = document.querySelector('#clave');
const err = document.querySelector('#error');
const AYUDAS = {
  dni:'✔ Detectamos tu DNI (8 dígitos).',
  codigo:'✔ Detectamos tu código de alumno (6 dígitos).',
  correo:'✔ Detectamos tu correo. Debe ser el institucional @tecsup.edu.pe.',
  numero:'Los números deben ser de 8 dígitos (DNI) o 6 (código).',
  otro:'Usa tu DNI, tu código o tu correo institucional.'
};
// Cambia el texto de ayuda según lo que se escribe
campo.addEventListener('input', () => {
  const v = campo.value.trim();
  ayuda.textContent = v ? AYUDAS[detectarTipo(v)] : '8 dígitos del DNI o 6 del código de alumno.';
});
document.querySelector('#formLogin').addEventListener('submit', e => {
  e.preventDefault();
  const r = validarCredenciales(campo.value, clave.value);
  if(!r.ok){ err.textContent = r.error; err.classList.remove('d-none'); return; }
  guardarSesion(r.sesion, document.querySelector('#mantener').checked);
  location.href = 'inicio.html';
});
// TEMA: Alertas JS
document.querySelector('#recuperar').addEventListener('click', e => { e.preventDefault(); alert('Te enviaremos un enlace a tu correo institucional (simulado).'); });
document.querySelector('#activar').addEventListener('click', () => alert('Activación de cuenta (simulada): revisa tu correo institucional.'));
