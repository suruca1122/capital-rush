// Cultura general · Música: ¿qué melodía suena?
// La pantalla del profesorado toca la melodía con sonido sintetizado (sin archivos de audio) y en los móviles
// hay un botón para escucharla. Solo hay melodías de dominio público: clásica, tradicionales y populares antiguas.
// Notación: NOTA+octava:duración en pulsos (R = silencio). Fácil = canciones populares · avanzado = música clásica.
const { makeOptions, pickUnused, shuffle } = require('../bank-utils');

// [id, nivel, nombre, tempo (pulsos por minuto), notas, explicación]
const MELODIES = [
  ['alegria', 'b', 'Himno de la alegría (Beethoven)', 150, 'E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:0.5 D4:2', 'Es el final de la Novena Sinfonía de Beethoven (1824) y el himno de la Unión Europea.'],
  ['cumple', 'b', 'Cumpleaños feliz', 120, 'G4:0.75 G4:0.25 A4:1 G4:1 C5:1 B4:2 G4:0.75 G4:0.25 A4:1 G4:1 D5:1 C5:2', 'La melodía es de dos hermanas maestras de Kentucky, de 1893. Hoy es de dominio público.'],
  ['estrellita', 'b', 'Estrellita, ¿dónde estás?', 140, 'C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2', 'Es una melodía francesa del siglo XVIII; Mozart compuso doce variaciones sobre ella.'],
  ['martinillo', 'b', 'Martinillo (Frère Jacques)', 140, 'C4:1 D4:1 E4:1 C4:1 C4:1 D4:1 E4:1 C4:1 E4:1 F4:1 G4:2 E4:1 F4:1 G4:2', 'Canción tradicional francesa que se canta en canon: cada grupo empieza un poco después.'],
  ['cucaracha', 'b', 'La cucaracha', 160, 'C4:0.5 C4:0.5 C4:0.5 F4:1.5 A4:1 R:0.5 C4:0.5 C4:0.5 C4:0.5 F4:1.5 A4:2 F4:1 F4:0.5 E4:0.5 E4:0.5 D4:0.5 D4:0.5 C4:2', 'Corrido popular mexicano que se hizo muy famoso durante la Revolución mexicana.'],
  ['jingle', 'b', 'Jingle Bells', 180, 'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4', 'La compuso James Lord Pierpont en 1857 y fue una de las primeras canciones que sonaron desde el espacio, en 1965.'],
  ['nupcial', 'b', 'Marcha nupcial (Wagner)', 76, 'C4:1 F4:0.75 F4:0.25 F4:2 C4:1 G4:0.75 E4:0.25 F4:2', 'Es el «Coro nupcial» de la ópera «Lohengrin» (1850). Suena cuando entra la novia en muchas bodas.'],
  ['elisa', 'a', 'Para Elisa (Beethoven)', 120, 'E5:0.5 D#5:0.5 E5:0.5 D#5:0.5 E5:0.5 B4:0.5 D5:0.5 C5:0.5 A4:1.5 C4:0.5 E4:0.5 A4:0.5 B4:1.5 E4:0.5 G#4:0.5 B4:0.5 C5:1.5', 'Pieza para piano de 1810. Nadie sabe con seguridad quién era Elisa.'],
  ['primavera', 'a', 'La primavera (Vivaldi)', 110, 'E5:0.5 G#5:0.5 G#5:0.5 G#5:0.5 F#5:0.25 E5:0.25 B5:1.5 B5:0.25 A5:0.25 G#5:0.5 G#5:0.5 G#5:0.5 F#5:0.25 E5:0.25 B5:1.5', 'Primer concierto de «Las cuatro estaciones» (1725): los violines imitan el canto de los pájaros.'],
  ['serenata', 'a', 'Pequeña serenata nocturna (Mozart)', 120, 'G4:1 R:0.5 D4:0.5 G4:1 R:0.5 D4:0.5 G4:0.5 D4:0.5 G4:0.5 B4:0.5 D5:2', 'Mozart la compuso en 1787 para orquesta de cuerda: «Eine kleine Nachtmusik».'],
  ['toreador', 'a', 'Canción del toreador (Carmen, de Bizet)', 104, 'C5:1 D5:0.75 C5:0.25 A4:1 A4:1 A4:0.75 G4:0.25 A4:0.75 A#4:0.25 A4:2', 'De la ópera «Carmen» (1875), que transcurre en Sevilla. Bizet nunca estuvo en España.'],
  ['danubio', 'a', 'El Danubio azul (Strauss)', 200, 'D4:1 D4:1 F#4:1 A4:1 A4:2 A5:1 A5:2 F#5:1 F#5:2 D4:1 D4:1 F#4:1 A4:1 A4:2 A5:1 A5:2 G5:1 G5:2', 'El vals más famoso, de Johann Strauss hijo (1866). Suena cada Año Nuevo en el concierto de Viena.'],
].map(([id, lv, name, bpm, notes, why]) => ({ id, lv, name, bpm, notes, why }));

function melodyGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const lv = adv ? 'a' : 'b';
  const items = MELODIES.filter((m) => m.lv === lv).map((m) => ({ ...m, id: 'mel:' + m.id }));
  const m = pickUnused(items, used);
  // las opciones falsas son del mismo nivel; si faltan, del otro
  const same = shuffle(MELODIES.filter((x) => x.lv === lv && x.name !== m.name));
  const other = shuffle(MELODIES.filter((x) => x.lv !== lv));
  const wrong = [...same, ...other].slice(0, 3).map((x) => x.name);
  const { options, correctIndex } = makeOptions(m.name, wrong);
  return {
    text: `<span class="xl-tag">🎵 Escucha</span> ¿Qué melodía suena?`
      + `<button type="button" class="q-melody" data-mel="${m.notes}" data-bpm="${m.bpm}">🔊 Escuchar</button>`,
    options, correctIndex, formula: m.name,
    steps: m.why,
  };
}
melodyGen.leveled = true;
module.exports = melodyGen;
