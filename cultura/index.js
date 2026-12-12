// Edición «Cultura general»: se activa con la variable de entorno EDICION=cultura.
const { flagGen, facts: flagFacts } = require('./banderas');

const T = (name, icon, color, gens) => ({ name, icon, color, gens, group: 'cult' });

const TOPICS = {
  deportes: T('Deportes', '⚽', '#39ff88', [require('./deportes')]),
  geografia: T('Geografía', '🌍', '#00e5ff', [require('./geografia')]),
  gastronomia: T('Gastronomía', '🍳', '#ff9f1c', [require('./gastronomia')]),
  television: T('Televisión', '📺', '#b388ff', [require('./television')]),
  cine: T('Cine y series', '🎬', '#ff2bd6', [require('./cine')]),
  literatura: T('Literatura', '📚', '#e8b86d', [require('./literatura')]),
  curiosidades: T('Curiosidades', '🤔', '#ffd400', [require('./curiosidades')]),
  rioja: T('La Rioja', '🍇', '#f06595', [require('./rioja')]),
  // 3 de cada 4 preguntas de banderas muestran una bandera para adivinar el país
  banderas: T('Banderas', '🚩', '#ff5d73', [flagGen, flagGen, flagGen, flagFacts]),
  idiomas: T('Idiomas', '🗣️', '#4dabf7', [require('./idiomas')]),
  musica: T('Música', '🎵', '#f783ac', [require('./musica')]),
  historia: T('Historia', '🏺', '#ffa94d', [require('./historia')]),
  animales: T('Animales', '🐾', '#a9e34b', [require('./animales')]),
};

const EDITION = {
  key: 'cultura',
  name: '¿QUIÉN SABE MÁS?',            // logotipo en una línea
  nameHtml: '¿QUIÉN<br>SABE MÁS?',      // logotipo grande, en dos líneas
  small: 'CULTURA GENERAL<br>IES REY DON GARCÍA',
  docTitle: '¿Quién sabe más?',
};

module.exports = { TOPICS, EDITION };
