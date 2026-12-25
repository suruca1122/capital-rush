// Cultura general · Adivina con emojis
// Una película, serie, libro, canción o refrán contado solo con emojis.
const { bankGen } = require('../bank-utils');

const E = (s) => `<span class="q-emoji">${s}</span>`;
const P = (s) => `¿Qué película es?${E(s)}`;
const S = (s) => `¿Qué serie es?${E(s)}`;
const R = (s) => `¿Qué refrán es?${E(s)}`;
const L = (s) => `¿Qué libro es?${E(s)}`;
const C = (s) => `¿Qué canción es?${E(s)}`;

module.exports = bankGen('emo', [
  // ---- Fácil ----
  ['b', 'Película', P('🦁👑'), 'El rey león', ['La jungla de cristal', 'Madagascar', 'El libro de la selva'], 'Simba, el león, acaba siendo el rey de la sabana.'],
  ['b', 'Película', P('🧊🚢💔'), 'Titanic', ['Piratas del Caribe', 'Frozen', 'La tormenta perfecta'], 'Un barco choca con un iceberg y hay una historia de amor con final triste.'],
  ['b', 'Película', P('🦖🏝️'), 'Jurassic Park', ['Náufrago', 'King Kong', 'Ice Age'], 'Un parque con dinosaurios en una isla.'],
  ['b', 'Película', P('🐠🔍'), 'Buscando a Nemo', ['La sirenita', 'Tiburón', 'Vaiana'], 'Un pez payaso busca a su hijo por todo el océano.'],
  ['b', 'Película', P('❄️👸⛄'), 'Frozen', ['Blancanieves', 'Brave', 'Enredados'], 'Una princesa con poderes de hielo y un muñeco de nieve que habla, Olaf.'],
  ['b', 'Película', P('⚡👓🧙'), 'Harry Potter', ['El señor de los anillos', 'Las crónicas de Narnia', 'Percy Jackson'], 'La cicatriz en forma de rayo, las gafas redondas y la magia.'],
  ['b', 'Película', P('🧙‍♂️💍🌋'), 'El señor de los anillos', ['Harry Potter', 'Las crónicas de Narnia', 'Piratas del Caribe'], 'Hay que destruir el anillo en el volcán del Monte del Destino.'],
  ['b', 'Película', P('🦈🏊'), 'Tiburón', ['Buscando a Nemo', 'Titanic', 'Aquaman'], 'La película de Spielberg de 1975 sobre un tiburón que ataca a los bañistas.'],
  ['b', 'Película', P('🐀👨‍🍳'), 'Ratatouille', ['Stuart Little', 'Chef', 'Ratonpolis'], 'Una rata con un gran talento para cocinar en París.'],
  ['b', 'Película', P('🏠🎈👴'), 'Up', ['Mary Poppins', 'Solo en casa', 'El mago de Oz'], 'Un anciano hace volar su casa con miles de globos.'],
  ['b', 'Película', P('🧸🤠🚀'), 'Toy Story', ['Cars', 'Monstruos, S.A.', 'Los Increíbles'], 'Los juguetes cobran vida: Woody el vaquero y Buzz Lightyear, el astronauta.'],
  ['b', 'Película', P('🐼🥋'), 'Kung Fu Panda', ['Karate Kid', 'Zootrópolis', 'Mulán'], 'Un panda torpe se convierte en maestro de kung-fu.'],
  ['b', 'Película', P('🧞‍♂️🪔'), 'Aladdín', ['El rey león', 'Hércules', 'Simbad'], 'El genio de la lámpara maravillosa concede tres deseos.'],
  ['b', 'Película', P('🍫🏭'), 'Charlie y la fábrica de chocolate', ['Willy Wonka y el gran pastel', 'Chocolat', 'Matilda'], 'Cinco niños visitan la fábrica de Willy Wonka.'],
  ['b', 'Película', P('🚗⚡🏁'), 'Cars', ['Fast & Furious', 'Turbo', 'Speed Racer'], 'Rayo McQueen, un coche de carreras, quiere ganar la Copa Pistón.'],
  ['b', 'Película', P('👻🚫'), 'Cazafantasmas', ['Casper', 'Beetlejuice', 'Scary Movie'], 'El famoso logotipo es un fantasma con una señal de prohibido.'],
  ['b', 'Serie', S('🦑🎮💰'), 'El juego del calamar', ['La casa de papel', 'Black Mirror', 'Alice in Borderland'], 'Juegos infantiles mortales con un gran premio en dinero. Es surcoreana.'],
  ['b', 'Serie', S('🎭🔴💵'), 'La casa de papel', ['Élite', 'El juego del calamar', 'Vis a vis'], 'Atracadores con máscara de Dalí y mono rojo fabrican billetes en la Fábrica de Moneda.'],
  ['b', 'Serie', S('👦🚲👾🔦'), 'Stranger Things', ['Los Goonies', 'Dark', 'Miércoles'], 'Unos niños en bici, con linternas, buscan a su amigo en el «Mundo del Revés».'],
  ['b', 'Serie', S('👨‍👩‍👧‍👦💛🍩'), 'Los Simpson', ['Padre de familia', 'Futurama', 'Bob Esponja'], 'La familia amarilla de Springfield; a Homer le encantan los dónuts.'],
  ['b', 'Refrán', R('🐦✋ > 💯🐦🌳'), 'Más vale pájaro en mano que ciento volando', ['A quien buen árbol se arrima, buena sombra le cobija', 'Cría cuervos y te sacarán los ojos', 'Una golondrina no hace verano'], 'Es mejor algo seguro que mucho dudoso.'],
  ['b', 'Refrán', R('🦐😴🌊'), 'Camarón que se duerme se lo lleva la corriente', ['Agua pasada no mueve molino', 'El pez grande se come al chico', 'A río revuelto, ganancia de pescadores'], 'Si te despistas, pierdes la oportunidad.'],
  ['b', 'Refrán', R('🤐🪰'), 'En boca cerrada no entran moscas', ['Quien calla otorga', 'Perro ladrador, poco mordedor', 'Las palabras se las lleva el viento'], 'A veces es mejor no hablar para no meter la pata.'],
  ['b', 'Refrán', R('⏰🌅🙏'), 'A quien madruga, Dios le ayuda', ['No por mucho madrugar amanece más temprano', 'Al que madruga, el sol le alumbra', 'Mañana será otro día'], 'Levantarse pronto y ser diligente trae buenos resultados.'],
  ['b', 'Libro', L('🛡️🐴🌬️🏰'), 'El Quijote', ['El Lazarillo de Tormes', 'La Celestina', 'El Cid'], 'Don Quijote, con su caballo Rocinante, lucha contra molinos de viento que cree gigantes.'],
  // ---- Avanzado ----
  ['a', 'Película', P('👽📞🏠'), 'E.T., el extraterrestre', ['Encuentros en la tercera fase', 'Men in Black', 'Independence Day'], '«E.T. mi casa, teléfono»: el extraterrestre quiere volver a casa.'],
  ['a', 'Película', P('👨‍🔬⏰🚗'), 'Regreso al futuro', ['Interstellar', 'La máquina del tiempo', 'Tenet'], 'El científico Doc Brown convierte un coche DeLorean en máquina del tiempo.'],
  ['a', 'Película', P('💊🕶️🐇'), 'Matrix', ['Alicia en el País de las Maravillas', 'Men in Black', 'Origen'], 'Pastilla roja o azul, gafas de sol y «sigue al conejo blanco».'],
  ['a', 'Película', P('🤖❤️🌱'), 'WALL·E', ['Big Hero 6', 'Robots', 'Yo, robot'], 'Un robot que limpia la Tierra se enamora y protege una plantita.'],
  ['a', 'Película', P('🧠💭🎢😢😡'), 'Del revés (Inside Out)', ['Una mente maravillosa', 'Soul', 'Origen'], 'Las emociones de una niña viven dentro de su cabeza: Alegría, Tristeza, Ira…'],
  ['a', 'Película', P('💀🎸🌼'), 'Coco', ['La novia cadáver', 'Pesadilla antes de Navidad', 'El libro de la vida'], 'Un niño mexicano con una guitarra viaja a la Tierra de los Muertos; flores de cempasúchil.'],
  ['a', 'Película', P('🏃‍♂️🍫🦐🪶'), 'Forrest Gump', ['Carros de fuego', 'Big Fish', 'Náufrago'], 'Corre sin parar, «la vida es como una caja de bombones», gambas y una pluma al viento.'],
  ['a', 'Película', P('🌪️👠🦁🤖🧹'), 'El mago de Oz', ['Alicia en el País de las Maravillas', 'Twister', 'La historia interminable'], 'Un tornado, los zapatos rojos de Dorothy, el león cobarde, el hombre de hojalata y la bruja.'],
  ['a', 'Película', P('🔁⏰🐿️❄️'), 'Atrapado en el tiempo', ['Regreso al futuro', 'Ice Age', 'Origen'], 'Un hombre revive una y otra vez el Día de la Marmota.'],
  ['a', 'Película', P('🚀🌽⏳🕳️'), 'Interstellar', ['Gravity', 'Marte', 'Avatar'], 'Astronautas buscan un nuevo planeta porque las cosechas mueren; agujeros negros y el tiempo que se estira.'],
  ['a', 'Película', P('🎈🤡🌧️'), 'It', ['Joker', 'Saw', 'Cazafantasmas'], 'El payaso Pennywise y su globo rojo, en la historia de Stephen King.'],
  ['a', 'Película', P('🚪🔪🚿'), 'Psicosis', ['El resplandor', 'Scream', 'Viernes 13'], 'La famosa escena de la ducha de la película de Hitchcock (1960).'],
  ['a', 'Película', P('🌊🛶🌺🐔'), 'Vaiana', ['Lilo y Stitch', 'Pocahontas', 'Buscando a Dory'], 'Una joven navega por el Pacífico con el semidiós Maui y un gallo despistado, Heihei.'],
  ['a', 'Película', P('🦸‍♂️🦸‍♀️👨‍👩‍👧‍👦'), 'Los Increíbles', ['Los Vengadores', 'La Liga de la Justicia', 'X-Men'], 'Una familia entera de superhéroes.'],
  ['a', 'Serie', S('🧪👨‍🏫💵🏜️'), 'Breaking Bad', ['Narcos', 'Ozark', 'Better Call Saul'], 'Un profesor de química del desierto de Nuevo México se vuelve delincuente.'],
  ['a', 'Serie', S('☕🛋️👫👫👫'), 'Friends', ['Cómo conocí a vuestra madre', 'The Big Bang Theory', 'Modern Family'], 'Seis amigos, el sofá de la cafetería Central Perk.'],
  ['a', 'Serie', S('🖤👧✋'), 'Miércoles', ['La familia Addams (1964)', 'Sabrina', 'Coraline'], 'Miércoles Addams va siempre de negro y la acompaña Dedos, una mano que anda.'],
  ['a', 'Libro', L('👦👑🌹🦊🪐'), 'El principito', ['Alicia en el País de las Maravillas', 'Peter Pan', 'La historia interminable'], 'Un pequeño príncipe de otro planeta, su rosa y el zorro que quiere ser domesticado.'],
  ['a', 'Libro', L('🐳⚓🦵'), 'Moby Dick', ['Veinte mil leguas de viaje submarino', 'La isla del tesoro', 'El viejo y el mar'], 'El capitán Ahab, que perdió una pierna, persigue a una ballena blanca.'],
  ['a', 'Libro', L('🏝️👣🧔'), 'Robinson Crusoe', ['La isla del tesoro', 'Náufrago', 'Los viajes de Gulliver'], 'Un náufrago vive años solo en una isla, hasta que encuentra una huella: Viernes.'],
  ['a', 'Canción', C('🟡🚢🌊'), 'Yellow Submarine (The Beatles)', ['Titanium', 'Under the Sea', 'Octopus\'s Garden'], 'Submarino amarillo, una canción de los Beatles de 1966.'],
  ['a', 'Canción', C('💜☔'), 'Purple Rain (Prince)', ['Umbrella (Rihanna)', 'Singin\' in the Rain', 'November Rain (Guns N\' Roses)'], 'Lluvia morada: la canción y película de Prince de 1984.'],
  ['a', 'Refrán', R('🐕🗣️🚫🦷'), 'Perro ladrador, poco mordedor', ['A otro perro con ese hueso', 'Muerto el perro, se acabó la rabia', 'El perro del hortelano'], 'Quien amenaza mucho suele hacer poco.'],
  ['a', 'Refrán', R('🙈❤️'), 'Ojos que no ven, corazón que no siente', ['Amor con amor se paga', 'Ojo por ojo, diente por diente', 'Más ven cuatro ojos que dos'], 'Lo que no sabes no te hace sufrir.'],
  ['a', 'Refrán', R('🌧️😊'), 'Al mal tiempo, buena cara', ['Nunca llueve a gusto de todos', 'Después de la tormenta llega la calma', 'Abril, aguas mil'], 'Hay que afrontar los problemas con optimismo.'],
]);
