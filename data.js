// data.js — puntos de ejemplo. Edita/añade los tuyos.
// x,y en PORCENTAJE (0–100) respecto a la imagen.
window.HOTSPOTS = [
  { x: 30.1, y: 18.4, n: 1,  title: "Código:",           text: "Identificador único del equipo."},
  { x: 30.1, y: 24.4, n: 2,  title: "Nombre:",           text: "Nombre con el que el equipo se reconocerá, recomendable asociarlo a el lugar donde presta el servicio."},
  { x: 30.1, y: 29.4, n: 3,  title: "Descripción:",      text: "Párrafo pequeño donde se indiquen características del equipo." },
  { x: 30.1, y: 33.9, n: 4,  title: "Número de serie:",  text: "Identificador de fábrica único." },
  { x: 30.1, y: 38.8, n: 5,  title: "Agencia:",          text: "Nombre de la agencia a la que estará asociado el equipo." },
  { x: 30.1, y: 48.0, n: 7,  title: "Fabricante:",       text: "Nombre del fabricante del equipo." },
  { x: 30.1, y: 52.5, n: 8,  title: "Modelo:",           text: "Modelo del equipo según fabricante. " },
  { x: 30.1, y: 57.0, n: 9,  title: "IMEI:",             text: "Número único de identificación ante la red móvil." },
  { x: 30.1, y: 61.5, n: 10,  title: "SAM:",             text: "Número de SAM asociada al dispositivo, para la firma de transacciones." },
  { x: 30.1, y: 66.5, n: 11, title: "Capacidad almacenamiento: ",            text: "Se da el número en gigas de la totalidad de almacenamiento del equipo." },
  { x: 30.1, y: 71.2, n: 12, title: "Tipo de movilidad:",          text: "Se selecciona si el equipo es fijo inamovible, fijo movible o móvil. " },
  { x: 30.1, y: 76.0, n: 13, title: "Tipo categoría:",          text: "Se selecciona si el equipo es propio o es una integración de otra empresa." },
  { x: 30.1, y: 80.3, n: 14, title: "Dispositivo:",        text: "Se selecciona el tipo de dispositivo, ya sea validador, recargador entre otros, los cuales se crean en tipo de equipos." },
  { x: 8.9, y: 83.0, n: 15,  title: "Características:",     text: "Se seleccionan las características con las que cuenta el equipo a registrar. " },
  { x: 30.1, y: 43.5, n: 6,  title: "Estado:",           text: "Estado con el que iniciará el equipo (Sin activar, Activo o Desactivado)." },


];


/* ===== BOTONES flotantes =====
   IMPORTANTE: El último objeto NO lleva coma al final.
*/
window.BUTTONS = [
  { x: 95, y: 95, label: "Manual", href: "manuales/MANUAL SIR EQUIPOS.pdf", target: "blank", variant: "ghost" },
  {
    x: 82.9, y: 95, // Menu SIR
    label: "Equipos",
    href: "https://wilvar88.github.io/SIR-Gesti-n-de-Equipos/",
    target: "self",
    // Si quieres totalmente transparente, puedes usar la variante 'transparent'
    // (ojo: pone background transparente con !important)
    variant: "transparent",
    style: {
      // Como usamos la variante 'transparent', NO pongas bg aquí.
      bg: "#ff0000ff",
      bgOpacity: 9.1,
      textColor: "#222121ff",
      width: 90,
      height: 28,
      fontSize: 12,
      fontWeight: 600,
      radius: 200,
      shadow: false,           // sin sombra
      borderColor: "transparent"},
    }

];

