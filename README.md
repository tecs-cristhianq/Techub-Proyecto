# TecHub – página web (HTML + CSS + JS + Bootstrap 5.3.3)

## Cómo abrirla
1. Descomprime el ZIP y abre la carpeta en VS Code.
2. Abre `login.html` en Chrome (necesita internet: Bootstrap, la fuente Afacad Flux y los mapas se cargan por CDN).
3. Entra con un correo `nombre.apellido@tecsup.edu.pe`, un DNI (8 dígitos) o un código (6 dígitos) y una contraseña con mínimo 8 caracteres, mayúscula, minúscula, número y carácter especial.

## Estructura
- Una página por archivo: `login`, `inicio`, `libreria`, `nutricion`, `alojamiento`, `movilidad`, `zonagamer`, `cuenta` (cada una con su `css/<pagina>.css` y `js/<pagina>.js`).
- Compartido: `css/global.css`, `js/datos.js` (datos de ejemplo) y `js/comun.js` (sesión, menú, pie de página, búsqueda general, modal de login).
- Busca la etiqueta **`TEMA:`** (Ctrl + F) para encontrar dónde se aplicó cada tema del profesor.

## Imágenes (pon tus URL)
- Cada imagen vive en un contenedor de tamaño fijo (`.img-box` con `r34` = 3:4, `r169` = 16:9, `r11` = 1:1); cualquier resolución se recorta y encaja. Si no carga, se ve un fondo con emoji.
- Libros, habitaciones: campo `imagen` en `js/datos.js` (portada 3:4 en libros, 16:9 en habitaciones).
- Logo: `img/logo.png`. Imagen del login: `img/login.jpg`. (Si no existen, simplemente no se muestran.)
- Los íconos del menú son emojis; puedes cambiarlos en `js/comun.js` (constante `MENU`) y `js/datos.js` (`MODULOS`).

## Decisiones y notas
- El menú, el encabezado y el pie se construyen con JS desde `comun.js` para que sean iguales en todas las páginas.
- Mapa de Movilidad: iframe de Google Maps sin API key. «Ver ruta» intenta mostrar la ruta; el botón «Ver ruta en Google Maps» abre la ruta completa. Revisa cómo se comporta el iframe en tu navegador.
- Preferencias de Cuenta: el Figma tenía una; agregué dos más (solicitudes de trueque y equipos) por el scroll del diseño.
- Los datos (publicaciones, equipos, perfil, sesión, delivery) se guardan en `localStorage`.
- Teléfonos y direcciones son inventados.

## Publicaciones
- Librería, Nutrición, Alojamiento y Zona Gamer permiten publicar con un formulario; lo que publicas muestra «Editar» y «Borrar». En Zona Gamer, quien se une puede «Salir del grupo».
- Cuenta → «Mis publicaciones» lista todo lo tuyo con el módulo donde lo publicaste.

## Subirla a internet
La página de entrada es `index.html` (redirige a `login.html`). Sube el CONTENIDO de la carpeta (no la carpeta dentro de otra) a Netlify (arrastrar y soltar) o GitHub Pages.
