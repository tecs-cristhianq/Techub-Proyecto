// Datos de ejemplo (no hay base de datos). Para cambiar una imagen, edita el campo "imagen" con la URL.
// TEMA: DOM – estos arrays se recorren con forEach/map/filter en cada página
const LIBROS=[
{id:1,titulo:"Fundamentos de programación en Python",autor:"Luis Joyanes Aguilar",estado:"Como nuevo",por:"Jeremy Ortiz (1er ciclo)",tipo:"trueque",precio:0,ciclo:1,imagen:"img/libro-1.jpg"},
{id:2,titulo:"Estructuras de Matemáticas para Computación",autor:"Judith L. Gersting",estado:"Usado (Buenas Notas)",por:"José Crisólogo (1er ciclo)",tipo:"venta",precio:35,ciclo:1,imagen:"img/libro-2.jpg"},
{id:3,titulo:"Introducción a Sistemas de Bases de Datos",autor:"C.J. Date",estado:"Desgastado pero legible",por:"Juan Ruiz (1er ciclo)",tipo:"trueque",precio:0,ciclo:1,imagen:"img/libro-3.jpg"},
{id:4,titulo:"Cálculo de una variable",autor:"James Stewart",estado:"Buen estado",por:"Ana Torres (2do ciclo)",tipo:"venta",precio:45,ciclo:2,imagen:"img/libro-4.jpg"},
{id:5,titulo:"Física universitaria Vol. 1",autor:"Sears y Zemansky",estado:"Como nuevo",por:"Diego Paredes (2do ciclo)",tipo:"trueque",precio:0,ciclo:2,imagen:"img/libro-5.jpg"},
{id:6,titulo:"No me hagas pensar (diseño web)",autor:"Steve Krug",estado:"Usado (subrayado)",por:"Camila Rojas (3er ciclo)",tipo:"venta",precio:28,ciclo:3,imagen:"img/libro-6.jpg"},
{id:7,titulo:"Redes de computadoras",autor:"Andrew Tanenbaum",estado:"Buen estado",por:"Luis Mendoza (4to ciclo)",tipo:"venta",precio:50,ciclo:4,imagen:"img/libro-7.jpg"},
{id:8,titulo:"Kit de sensores para Arduino",autor:"Sin placa, solo sensores",estado:"Completo",por:"Marco Quispe (3er ciclo)",tipo:"trueque",precio:0,ciclo:3,imagen:"img/libro-8.jpg"}];
const LUGARES=[
{id:1,de:"Comedor Central",a:"Cualquier pabellón de Tecsup",envio:"S/ 2.50",pago:"Yape / Plin",estado:"Cierra en 5 min",tipo:"menus",delivery:true,menu:["Menú del día: arroz con pollo S/ 8","Menú light: ensalada + sopa S/ 7","Refresco S/ 2"]},
{id:2,de:"Comedor Central",a:"Biblioteca Central",envio:"Un café o S/ 2.00",pago:"Efectivo",estado:"Disponible",tipo:"delivery",delivery:true,menu:["Sándwich de pollo S/ 5","Empanada S/ 3","Café S/ 2"]},
{id:3,de:"Comedor Central",a:"Zonas de Estudio (Pabellón A)",envio:"S/ 3.00",pago:"Solo efectivo",estado:"Disponible",tipo:"delivery",delivery:true,menu:["Menú del día S/ 8","Jugo de naranja S/ 3"]},
{id:4,de:"Microondas Pabellón B",a:"Sin delivery (uso libre)",envio:"No incluye",pago:"Gratis",estado:"Libre ahora",tipo:"microondas",delivery:false,menu:["2 microondas disponibles","Lleva tu propio táper"]},
{id:5,de:"Sala de Estudio Wi-Fi 24h",a:"Pabellón C, 2do piso",envio:"No incluye",pago:"Gratis",estado:"Abierta",tipo:"estudio",delivery:false,menu:["Wi-Fi rápido","Enchufes en todas las mesas"]},
{id:6,de:"Kiosko El Buen Punto",a:"Entrada principal",envio:"S/ 1.50",pago:"Yape",estado:"Disponible",tipo:"menus",delivery:true,menu:["Menú económico S/ 6","Chicha morada S/ 2"]}];
const CUARTOS=[
{id:1,nombre:"Cuarto amoblado con baño propio",direccion:"Av. Los Eucaliptos 245, Santa Anita",zona:"Santa Anita",precio:450,metodo:"Yape o transferencia",contacto:"+51 900 000 101",detalle:"A 8 min caminando de TECSUP. Wi-Fi incluido.",imagen:"img/cuarto-1.jpg"},
{id:2,nombre:"Habitación compartida para 2 estudiantes",direccion:"Jr. Las Orquídeas 112, Santa Anita",zona:"Santa Anita",precio:280,metodo:"Efectivo",contacto:"+51 900 000 102",detalle:"Roommate verificado. Cocina compartida.",imagen:"img/cuarto-2.jpg"},
{id:3,nombre:"Mini departamento cerca al Mall",direccion:"Av. Los Ficus 890, Santa Anita",zona:"Santa Anita",precio:700,metodo:"Transferencia",contacto:"+51 900 000 103",detalle:"Para 1 o 2 personas. 10 min en mototaxi.",imagen:"img/cuarto-3.jpg"},
{id:4,nombre:"Cuarto con ventana a la calle",direccion:"Calle Los Pinos 36, Ate",zona:"Ate",precio:350,metodo:"Yape",contacto:"+51 900 000 104",detalle:"Cerca al paradero de la línea al instituto.",imagen:"img/cuarto-4.jpg"},
{id:5,nombre:"Habitación amoblada con escritorio",direccion:"Av. Metropolitana 310, Ate",zona:"Ate",precio:420,metodo:"Yape o efectivo",contacto:"+51 900 000 105",detalle:"Incluye luz y agua.",imagen:"img/cuarto-5.jpg"},
{id:6,nombre:"Cuarto económico para estudiante",direccion:"Psje. Los Alisos 18, El Agustino",zona:"El Agustino",precio:250,metodo:"Efectivo",contacto:"+51 900 000 106",detalle:"Dueña vive en el primer piso.",imagen:"img/cuarto-6.jpg"}];
// logo: pon aquí la URL o ruta de la imagen del juego (ej. "img/valorant.png")
const EQUIPOS=[
{id:1,neon:"#ff4655",emoji:"🎯",logo:"img/valorant.png",juego:"Valorant",desc:"Shadow Agents - Controlador Requerido",horario:"Noches (8pm - 11pm)",max:5,miembros:3},
{id:2,neon:"#ffb400",emoji:"🔫",logo:"img/csgo.png",juego:"CSGO",desc:"Shadow Agents - Controlador Requerido",horario:"Noches (8pm - 11pm)",max:5,miembros:4},
{id:3,neon:"#a259ff",emoji:"🥷",logo:"img/shadow.png",juego:"Shadow",desc:"Shadow Agents - Controlador Requerido",horario:"Noches (8pm - 11pm)",max:4,miembros:4}];
const COMPANEROS=[
{nombre:"Rodrigo Salas",zona:"Ate",ref:"Óvalo Santa Anita",medio:"Bus",hora:"6:30",dias:"L M M J V",dist:250},
{nombre:"Valeria Núñez",zona:"Santa Anita",ref:"Mall de Santa Anita",medio:"Taxi / app",hora:"6:45",dias:"L M M J V",dist:400},
{nombre:"Kevin Arce",zona:"El Agustino",ref:"Plaza Vea Evitamiento",medio:"Ambos",hora:"6:20",dias:"L M V",dist:800},
{nombre:"Fiorella Vega",zona:"Santa Anita",ref:"Parque Los Ficus",medio:"Bus",hora:"7:00",dias:"M J V S",dist:300}];
const SOLICITUDES=[
{texto:"Jeremy Ortiz quiere hacer trueque con tu libro de Python."},
{texto:"Camila Rojas pide unirse a tu equipo de Valorant."},
{texto:"Diego Paredes quiere intercambiar «Física universitaria»."},
{texto:"Luis Mendoza pide unirse a tu equipo de CSGO."}];
const NOTIFS=[
{ico:"👋",texto:"¡Bienvenido a TecHub, {nombre}! Explora los módulos del sistema."},
{ico:"📚",texto:"Hay libros nuevos en Librería & Trueque."},
{ico:"🎮",texto:"Un equipo de Valorant busca un jugador más."}];
const MODULOS=[
{nombre:"Librería y Trueque",ico:"📚",url:"libreria.html",desc:"Intercambia manuales, libros y apuntes, etc."},
{nombre:"Nutrición & Campus",ico:"🍔",url:"nutricion.html",desc:"Encuentra menús económicos y zonas de estudio con Wi-Fi"},
{nombre:"Alojamiento",ico:"🏠",url:"alojamiento.html",desc:"Encuentra cuartos y roommates cerca a la sede."},
{nombre:"Movilidad",ico:"🚕",url:"movilidad.html",desc:"Comparte rutas largas y viaja seguro con amigos."},
{nombre:"Zona Gamer",ico:"🎮",url:"zonagamer.html",desc:"Arma tu squad para jugar tus videojuegos favoritos."},
{nombre:"Cuenta",ico:"👤",url:"cuenta.html",desc:"Mira tu información personal y date a conocer."}];
