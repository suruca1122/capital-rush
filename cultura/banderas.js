// Cultura general · Banderas
// Las banderas se sirven como SVG desde /flags (paquete flag-icons, licencia MIT).
// Los emojis de bandera no se usan porque Windows los muestra como letras.
const { bankGen, makeOptions, pickUnused, shuffle } = require('../bank-utils');

// [código ISO, nombre, región, nivel 'b' (conocida) | 'a' (difícil)]
const COUNTRIES = [
  // Europa
  ['es', 'España', 'eu', 'b'], ['fr', 'Francia', 'eu', 'b'], ['it', 'Italia', 'eu', 'b'], ['de', 'Alemania', 'eu', 'b'],
  ['pt', 'Portugal', 'eu', 'b'], ['gb', 'Reino Unido', 'eu', 'b'], ['ie', 'Irlanda', 'eu', 'b'], ['gr', 'Grecia', 'eu', 'b'],
  ['se', 'Suecia', 'eu', 'b'], ['ch', 'Suiza', 'eu', 'b'], ['nl', 'Países Bajos', 'eu', 'b'], ['be', 'Bélgica', 'eu', 'b'],
  ['no', 'Noruega', 'eu', 'b'], ['dk', 'Dinamarca', 'eu', 'b'], ['fi', 'Finlandia', 'eu', 'b'], ['pl', 'Polonia', 'eu', 'b'],
  ['ua', 'Ucrania', 'eu', 'b'], ['ru', 'Rusia', 'eu', 'b'], ['at', 'Austria', 'eu', 'b'], ['ro', 'Rumanía', 'eu', 'a'],
  ['hu', 'Hungría', 'eu', 'a'], ['cz', 'Chequia', 'eu', 'a'], ['hr', 'Croacia', 'eu', 'a'], ['bg', 'Bulgaria', 'eu', 'a'],
  ['is', 'Islandia', 'eu', 'a'], ['ee', 'Estonia', 'eu', 'a'], ['lt', 'Lituania', 'eu', 'a'], ['lv', 'Letonia', 'eu', 'a'],
  ['sk', 'Eslovaquia', 'eu', 'a'], ['si', 'Eslovenia', 'eu', 'a'], ['rs', 'Serbia', 'eu', 'a'], ['al', 'Albania', 'eu', 'a'],
  ['ad', 'Andorra', 'eu', 'a'], ['mt', 'Malta', 'eu', 'a'], ['cy', 'Chipre', 'eu', 'a'], ['lu', 'Luxemburgo', 'eu', 'a'],
  ['md', 'Moldavia', 'eu', 'a'], ['by', 'Bielorrusia', 'eu', 'a'], ['ba', 'Bosnia y Herzegovina', 'eu', 'a'], ['me', 'Montenegro', 'eu', 'a'],
  // América
  ['us', 'Estados Unidos', 'am', 'b'], ['ca', 'Canadá', 'am', 'b'], ['mx', 'México', 'am', 'b'], ['br', 'Brasil', 'am', 'b'],
  ['ar', 'Argentina', 'am', 'b'], ['co', 'Colombia', 'am', 'b'], ['cl', 'Chile', 'am', 'b'], ['pe', 'Perú', 'am', 'b'],
  ['cu', 'Cuba', 'am', 'b'], ['jm', 'Jamaica', 'am', 'b'], ['ve', 'Venezuela', 'am', 'a'], ['ec', 'Ecuador', 'am', 'a'],
  ['bo', 'Bolivia', 'am', 'a'], ['py', 'Paraguay', 'am', 'a'], ['uy', 'Uruguay', 'am', 'a'], ['cr', 'Costa Rica', 'am', 'a'],
  ['pa', 'Panamá', 'am', 'a'], ['do', 'República Dominicana', 'am', 'a'], ['tt', 'Trinidad y Tobago', 'am', 'a'], ['gt', 'Guatemala', 'am', 'a'],
  ['hn', 'Honduras', 'am', 'a'], ['sv', 'El Salvador', 'am', 'a'], ['ni', 'Nicaragua', 'am', 'a'], ['ht', 'Haití', 'am', 'a'],
  // Asia
  ['cn', 'China', 'as', 'b'], ['jp', 'Japón', 'as', 'b'], ['in', 'India', 'as', 'b'], ['kr', 'Corea del Sur', 'as', 'b'],
  ['tr', 'Turquía', 'as', 'b'], ['il', 'Israel', 'as', 'b'], ['sa', 'Arabia Saudí', 'as', 'b'], ['th', 'Tailandia', 'as', 'a'],
  ['vn', 'Vietnam', 'as', 'a'], ['ph', 'Filipinas', 'as', 'a'], ['id', 'Indonesia', 'as', 'a'], ['pk', 'Pakistán', 'as', 'a'],
  ['ir', 'Irán', 'as', 'a'], ['iq', 'Irak', 'as', 'a'], ['np', 'Nepal', 'as', 'a'], ['kp', 'Corea del Norte', 'as', 'a'],
  ['my', 'Malasia', 'as', 'a'], ['sg', 'Singapur', 'as', 'a'], ['lb', 'Líbano', 'as', 'a'], ['bd', 'Bangladés', 'as', 'a'],
  ['ae', 'Emiratos Árabes Unidos', 'as', 'a'], ['qa', 'Catar', 'as', 'a'], ['mn', 'Mongolia', 'as', 'a'], ['kz', 'Kazajistán', 'as', 'a'],
  // África
  ['ma', 'Marruecos', 'af', 'b'], ['eg', 'Egipto', 'af', 'b'], ['za', 'Sudáfrica', 'af', 'b'], ['ng', 'Nigeria', 'af', 'a'],
  ['dz', 'Argelia', 'af', 'a'], ['tn', 'Túnez', 'af', 'a'], ['sn', 'Senegal', 'af', 'a'], ['gh', 'Ghana', 'af', 'a'],
  ['ke', 'Kenia', 'af', 'a'], ['et', 'Etiopía', 'af', 'a'], ['cm', 'Camerún', 'af', 'a'], ['ci', 'Costa de Marfil', 'af', 'a'],
  ['gq', 'Guinea Ecuatorial', 'af', 'a'], ['ml', 'Malí', 'af', 'a'], ['ao', 'Angola', 'af', 'a'], ['mz', 'Mozambique', 'af', 'a'],
  // Oceanía
  ['au', 'Australia', 'oc', 'b'], ['nz', 'Nueva Zelanda', 'oc', 'b'], ['fj', 'Fiyi', 'oc', 'a'], ['pg', 'Papúa Nueva Guinea', 'oc', 'a'],
].map(([code, name, region, lv]) => ({ id: `ban:f:${code}`, code, name, region, advanced: lv === 'a' }));

const REGION = { eu: 'Europa', am: 'América', as: 'Asia', af: 'África', oc: 'Oceanía' };
// Oceanía tiene pocos países: sus distractores salen de Asia y Oceanía
const NEAR = { eu: ['eu'], am: ['am'], as: ['as'], af: ['af'], oc: ['oc', 'as'] };

const flagGen = (used, level = 'basic') => {
  const c = pickUnused(COUNTRIES.filter((x) => x.advanced === (level === 'advanced')), used);
  const near = COUNTRIES.filter((x) => x !== c && NEAR[c.region].includes(x.region));
  const wrong = shuffle(near).slice(0, 3).map((x) => x.name);
  const { options, correctIndex } = makeOptions(c.name, wrong);
  return {
    text: `<span class="xl-tag">${REGION[c.region]}</span> ¿De qué país es esta bandera?<img class="q-flag" src="/flags/${c.code}.svg" alt="">`,
    options, correctIndex, formula: c.name,
    steps: `Es la bandera de ${c.name}.`,
  };
};
flagGen.leveled = true;
flagGen.countries = COUNTRIES;

const facts = bankGen('ban', [
  ['b', 'Banderas', '¿Qué figura aparece en el centro de la bandera de Japón?', 'Un círculo rojo (el Sol)', ['Una estrella roja', 'Una flor de cerezo', 'Un dragón'], 'Se llama Hinomaru, «círculo del Sol».'],
  ['b', 'Banderas', '¿Qué hoja aparece en la bandera de Canadá?', 'Una hoja de arce', ['Una hoja de roble', 'Una hoja de olivo', 'Una hoja de palma'], 'La hoja de arce roja es el símbolo nacional desde 1965.'],
  ['b', 'Banderas', '¿Cuántas estrellas tiene la bandera de Estados Unidos?', '50', ['13', '48', '52'], 'Una por cada estado; las 13 franjas representan las colonias originales.'],
  ['b', 'Banderas', '¿Cuántas estrellas tiene la bandera de la Unión Europea?', '12', ['27', '15', '10'], 'El número 12 simboliza la perfección y la unidad; no depende del número de países.'],
  ['b', 'Banderas', '¿De qué color es la bandera olímpica de fondo?', 'Blanco', ['Azul', 'Negro', 'Verde'], 'Sobre el fondo blanco aparecen cinco anillos entrelazados: azul, amarillo, negro, verde y rojo.'],
  ['b', 'Banderas', '¿Qué aparece en el centro de la bandera de Brasil?', 'Un globo azul con estrellas y el lema «Ordem e Progresso»', ['Un sol de mayo', 'Un águila', 'Una palmera'], 'Las estrellas representan el cielo de Río de Janeiro el día de la proclamación de la República.'],
  ['b', 'Banderas', '¿Qué animal aparece en el escudo de la bandera de México?', 'Un águila devorando una serpiente', ['Un jaguar', 'Un cóndor', 'Un león'], 'Recuerda la leyenda de la fundación de Tenochtitlan.'],
  ['b', 'Banderas', '¿Qué figura aparece en la bandera de Argentina?', 'Un sol con rostro (el Sol de Mayo)', ['Una estrella blanca', 'Un cóndor', 'Una cruz'], 'Las franjas son celestes y blanca.'],
  ['b', 'Banderas', '¿Cuál es la forma especial de la bandera de Nepal?', 'Dos triángulos superpuestos', ['Un círculo', 'Un cuadrado', 'Una estrella'], 'Es la única bandera nacional que no es rectangular.'],
  ['b', 'Banderas', '¿Qué figura geométrica aparece en la bandera de Israel?', 'Una estrella de David azul', ['Una media luna', 'Un triángulo rojo', 'Un círculo verde'], 'Está entre dos franjas azules horizontales.'],
  ['b', 'Banderas', '¿Qué dos países tienen banderas cuadradas?', 'Suiza y Ciudad del Vaticano', ['Japón y Corea del Sur', 'Nepal y Bután', 'Mónaco e Indonesia'], 'Casi todas las demás banderas nacionales son rectangulares.'],
  ['b', 'Banderas', '¿Cuál es la bandera de La Rioja?', 'Cuatro franjas: roja, blanca, verde y amarilla', ['Roja y amarilla con un escudo', 'Blanca y verde', 'Blanca con la cruz de San Andrés'], 'Se adoptó con el Estatuto de Autonomía de 1982.'],
  ['a', 'Banderas', '¿Qué nombre recibe la bandera del Reino Unido?', 'Union Jack', ['Stars and Stripes', 'Tricolore', 'Old Glory'], 'Combina las cruces de San Jorge (Inglaterra), San Andrés (Escocia) y San Patricio (Irlanda).'],
  ['a', 'Banderas', '¿Cómo se llama la ciencia que estudia las banderas?', 'Vexilología', ['Heráldica', 'Numismática', 'Filatelia'], 'La heráldica estudia los escudos; la numismática, las monedas; la filatelia, los sellos.'],
  ['a', 'Banderas', '¿Qué dos países tienen banderas casi idénticas, roja arriba y blanca abajo?', 'Indonesia y Mónaco', ['Polonia y Austria', 'Japón y Bangladés', 'Italia y México'], 'Solo cambian las proporciones; Polonia tiene los colores al revés (blanco arriba).'],
  ['a', 'Banderas', '¿Qué arma aparece en la bandera de Mozambique?', 'Un fusil AK-47', ['Una espada', 'Un arco', 'Un cañón'], 'Junto a un libro y una azada; es la única bandera nacional con un fusil moderno.'],
  ['a', 'Banderas', '¿Qué animal aparece en la bandera de Gales?', 'Un dragón rojo', ['Un león dorado', 'Un unicornio', 'Un águila'], 'Gales no aparece en la Union Jack.'],
  ['a', 'Banderas', '¿Cuál se considera la bandera nacional más antigua en uso continuado?', 'La de Dinamarca', ['La de España', 'La del Reino Unido', 'La de Francia'], 'La Dannebrog, cruz blanca sobre fondo rojo, se usa desde la Edad Media.'],
  ['a', 'Banderas', '¿Qué tienen en común las banderas de los países nórdicos?', 'Una cruz desplazada hacia el asta (cruz escandinava)', ['Una estrella polar', 'Tres franjas verticales', 'Un escudo con un vikingo'], 'Dinamarca, Suecia, Noruega, Finlandia e Islandia la usan.'],
  ['a', 'Banderas', '¿Qué colores tienen las banderas «panafricanas» de países como Ghana o Senegal?', 'Verde, amarillo y rojo', ['Azul, blanco y rojo', 'Negro, blanco y verde', 'Naranja, blanco y verde'], 'Se inspiran en la bandera de Etiopía, nunca colonizada de forma duradera.'],
  ['a', 'Banderas', '¿Qué edificio aparece en la bandera de Camboya?', 'El templo de Angkor Wat', ['La Gran Muralla', 'El Taj Mahal', 'La Ciudad Prohibida'], 'Es la única bandera nacional que muestra un edificio de forma destacada.'],
  ['a', 'Banderas', '¿Qué significa el lema «Plus Ultra» del escudo de España?', '«Más allá»', ['«Siempre fieles»', '«Unidos venceremos»', '«Dios, patria, rey»'], 'Aparece entre las columnas de Hércules y alude a las tierras más allá del Atlántico.'],
  ['a', 'Banderas', '¿Qué colores tiene la bandera de Irlanda?', 'Verde, blanco y naranja', ['Verde, blanco y rojo', 'Azul, blanco y verde', 'Verde, amarillo y naranja'], 'Verde por la tradición católica, naranja por la protestante y blanco por la paz entre ambas.'],
  ['a', 'Banderas', '¿Qué país tiene en su bandera un cedro?', 'Líbano', ['Marruecos', 'Canadá', 'Chipre'], 'El cedro del Líbano es su símbolo nacional.'],
  ['a', 'Banderas', '¿Qué constelación aparece en las banderas de Australia y Nueva Zelanda?', 'La Cruz del Sur', ['La Osa Mayor', 'Orión', 'Las Pléyades'], 'Solo se ve desde el hemisferio sur.'],
]);

module.exports = { flagGen, facts, COUNTRIES };
