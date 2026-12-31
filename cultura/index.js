// Edición «Cultura general»: se activa con la variable de entorno EDICION=cultura.
const { flagGen, facts: flagFacts } = require('./banderas');
const ingenio = require('./ingenio');
const logos = require('./logos');
const precio = require('./precio');

const T = (name, icon, color, gens) => ({ name, icon, color, gens, group: 'cult' });

const TOPICS = {
  deportes: T('Deportes', '⚽', '#39ff88', [require('./deportes')]),
  geografia: T('Geografía sorprendente', '🌍', '#00e5ff', [require('./geografia')]),
  gastronomia: T('Gastronomía', '🍳', '#ff9f1c', [require('./gastronomia')]),
  television: T('Televisión', '📺', '#b388ff', [require('./television')]),
  cine: T('Cine y series', '🎬', '#ff2bd6', [require('./cine')]),
  literatura: T('Literatura', '📚', '#e8b86d', [require('./literatura')]),
  curiosidades: T('Curiosidades', '🤔', '#ffd400', [require('./curiosidades')]),
  rioja: T('La Rioja', '🍇', '#f06595', [require('./rioja')]),
  // 3 de cada 4 preguntas de banderas muestran una bandera para adivinar el país
  banderas: T('Banderas', '🚩', '#ff5d73', [flagGen, flagGen, flagGen, flagFacts]),
  idiomas: T('Idiomas', '🗣️', '#4dabf7', [require('./idiomas')]),
  // 1 de cada 4 preguntas de música es «¿qué melodía suena?» (la toca la pantalla)
  musica: T('Música de todas las épocas', '🎵', '#f783ac', [require('./musica'), require('./musica'), require('./musica'), require('./melodias')]),
  historia: T('Historia curiosa', '🏺', '#ffa94d', [require('./historia')]),
  animales: T('Animales increíbles', '🐾', '#a9e34b', [require('./animales')]),
  objeto: T('¿Qué objeto es?', '🔍', '#63e6be', [require('./objetos')]),
  inventos: T('Inventos y tecnología', '💡', '#ffe066', [require('./inventos')]),
  antesyahora: T('Antes y ahora', '⏳', '#d0bfff', [require('./antesyahora')]),
  dilemas: T('Situaciones imposibles', '🤯', '#ff8787', [require('./dilemas')]),
  frases: T('¿Quién lo dijo?', '💬', '#74c0fc', [require('./frases')]),
  // mitad acertijos y trampas mentales, mitad retos visuales (ilusiones, contar cuadrados, Stroop)
  ingenio: T('Retos de ingenio', '🧩', '#c0eb75', [ingenio.bank, ingenio.bank, ingenio.bank, ingenio.illusionGen, ingenio.squaresGen, ingenio.stroopGen]),
  leyes: T('Leyes absurdas', '⚖️', '#ffc078', [require('./leyes')]),
  // 3 de cada 4 preguntas muestran un logotipo incompleto; la otra es sobre la historia de los logos
  logos: T('Logos misteriosos', '🏷️', '#e599f7', [logos.logoGen, logos.logoGen, logos.logoGen, logos.facts]),
  // 3 de cada 4 preguntas muestran la foto de un producto para adivinar su precio; la otra es un precio curioso
  precio: T('El precio justo', '💶', '#8ce99a', [precio.precioGen, precio.precioGen, precio.precioGen, precio.facts]),
  cronica: T('Famosos y corazón', '💖', '#faa2c1', [require('./cronica')]),
  emojis: T('Adivina con emojis', '😎', '#ffe066', [require('./emojis')]),
  cualmas: T('¿Cuál es más…?', '📈', '#63e6be', [require('./cualmas')]),
  bulos: T('¿Verdad o bulo?', '🕵️', '#ff8787', [require('./bulos')]),
  refranes: T('Refranes y expresiones', '📜', '#d0bfff', [require('./refranes')]),
  videojuegos: T('Videojuegos', '🎮', '#74c0fc', [require('./videojuegos')]),
  siluetas: T('Siluetas de países', '🗺️', '#ffc078', [require('./siluetas')]),
  jerga: T('Jerga de generaciones', '🗨️', '#ffa8a8', [require('./jerga')]),
  antes: T('¿Qué fue antes?', '🕰️', '#a9e34b', [require('./antes')]),
  palabras: T('¿Existe esta palabra?', '🔤', '#91a7ff', [require('./palabras')]),
  eastwood: T('Clint Eastwood', '🤠', '#e9c46a', [require('./eastwood')]),
  musica80: T('Música de los 80', '📼', '#da77f2', [require('./musica80')]),
  musica2010: T('Música de 2010 a hoy', '🎧', '#3bc9db', [require('./musica2010')]),
};

const EDITION = {
  key: 'cultura',
  name: '¿QUIÉN SABE MÁS?',            // logotipo en una línea
  nameHtml: '¿QUIÉN<br>SABE MÁS?',      // logotipo grande, en dos líneas
  small: 'CULTURA GENERAL',
  docTitle: '¿Quién sabe más?',
  // Textos propios de esta edición: en lugar de un rey o una reina, gana la persona más sabia.
  // El servidor los aplica a host.html, index.html, common.js, host.js y player.js (por orden; el 👑 → 🧠 va al final).
  replace: [
    ['<li><b>Nivel:</b> Fácil, Progresivas (empieza fácil y sube a avanzado) o Avanzada.</li>', '<li><b>Preguntas:</b> se mezclan fáciles y difíciles de todos los temas marcados.</li>'],
    ['Gana quien llegue antes al <b>trono 👑</b>.', 'Gana quien llegue antes a la <b>meta</b> y se convierte en <b>la persona más sabia 🧠</b>.'],
    ['llegar al trono', 'llegar a la meta'],
    ['👑 TRONO', '🧠 META'],
    ['¡LARGA VIDA AL REY O A LA REINA!', '¡LA MENTE MÁS SABIA!'],
    ['¡Quien llegue antes al trono se llevará la corona! 👑', '¡Quien llegue antes a la meta será la persona más sabia! 🧠'],
    ['👑 ¡LA CORONA ES TUYA! 👑', '🧠 ¡ERES LA MENTE MÁS SABIA! 🧠'],
    ['¡Al podio de la corte!', '¡Al podio del saber!'],
    ["const icons = ['👑', '💰', '📈', '🪙', '📒', '🧾', '%'];", "const icons = ['🧠', '📚', '🌍', '🎬', '🎵', '⚽', '❓'];"],
    // Complementos del avatar y confeti (common.js): fuera el dinero, dentro el saber
    ["{ e: '👑', label: 'Corona', cls: 'hat' }", "{ e: '🎓', label: 'Birrete', cls: 'hat' }"],
    ["{ e: '💰', label: 'Pasta', cls: 'hand' }", "{ e: '📚', label: 'Libros', cls: 'hand' }"],
    ["{ e: '💸', label: 'Billetes', cls: 'hand' }", "{ e: '💡', label: 'Idea', cls: 'hand' }"],
    ["['💸', '💰', '🪙', '⭐']", "['🧠', '📚', '💡', '⭐']"],
    ['👑', '🧠'],
  ],
};

module.exports = { TOPICS, EDITION };
