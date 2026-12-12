// Cultura general · Logos misteriosos
// logoGen: se ve solo un trozo de un logotipo y hay que reconocer la marca
// (fácil = se ve algo más de la mitad · avanzado = se ve un trozo pequeño). En la solución aparece entero.
// facts: preguntas sobre la historia y los secretos de los logotipos (con realidad y leyenda).
const { makeOptions, pickUnused, shuffle, pick, bankGen } = require('../bank-utils');
const LOGOS = require('./logos-data');

const svg = (o, vb) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#${o.hex}" d="${o.path}"/></svg>`;

function logoGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const items = LOGOS.map((o) => ({ ...o, id: 'logo:' + level + ':' + o.slug }));
  const o = pickUnused(items, used);
  const w = adv ? 9 : 14;
  const [x, y] = pick(adv ? o.hard : o.easy);
  // opciones falsas: en avanzado, todas del mismo tipo (apps, motor, marcas); en fácil, una del mismo tipo y dos de otros
  const same = shuffle(LOGOS.filter((l) => l.slug !== o.slug && l.cat === o.cat));
  const others = shuffle(LOGOS.filter((l) => l.cat !== o.cat));
  const wrong = (adv ? [...same, ...others] : [...same.slice(0, 1), ...others]).slice(0, 3).map((l) => l.name);
  const { options, correctIndex } = makeOptions(o.name, wrong);
  return {
    text: `<span class="xl-tag">Logo incompleto</span> ¿De qué marca es este logotipo?<span class="q-logo">${svg(o, `${x} ${y} ${w} ${w}`)}</span>`,
    options, correctIndex, formula: o.name,
    steps: `<span class="logo-full">${svg(o, '-1 -1 26 26')}</span>`,
  };
}
logoGen.leveled = true;

const facts = bankGen('lgo', [
  // ---- Fácil ----
  ['b', 'Secretos', '¿Cuántos aros tiene el logotipo de Audi?', '4', ['3', '5', '6'], 'Representan las cuatro marcas que se unieron en 1932 para formar Auto Union: Audi, DKW, Horch y Wanderer.'],
  ['b', 'Secretos', '¿Qué representa el logotipo de Mitsubishi?', 'Tres diamantes (o rombos)', ['Tres hojas de árbol', 'Una estrella fugaz', 'Tres montañas'], '«Mitsubishi» significa más o menos «tres diamantes» en japonés.'],
  ['b', 'Secretos', '¿Qué personaje aparece en el logotipo de Starbucks?', 'Una sirena de dos colas', ['Una reina', 'Una diosa griega', 'Una camarera'], 'La marca toma su nombre de un personaje de «Moby Dick»; la sirena evoca el mar y los puertos.'],
  ['b', 'Realidad o leyenda', '¿Por qué está mordida la manzana de Apple, según su diseñador?', 'Para que no se confundiera con una cereza o un tomate', ['Por homenaje a Alan Turing', 'Por un juego de palabras con «byte»', 'Porque Steve Jobs mordió la maqueta'], 'Lo explicó Rob Janoff, que la diseñó en 1977. Lo de Turing es una leyenda bonita, pero falsa.'],
  ['b', 'Realidad o leyenda', '¿Representa el logotipo de BMW una hélice de avión girando?', 'No: son los colores de Baviera; lo de la hélice salió de un anuncio de 1929', ['Sí: BMW fabricaba hélices', 'Sí: es un homenaje a un piloto', 'No: es una rueda de bicicleta'], 'La propia BMW reconoce que el mito nació de su publicidad, pero el diseño viene de la bandera bávara.'],
  ['b', 'Historia', '¿Cuánto cobró la estudiante que diseñó el logotipo de Nike en 1971?', '35 dólares', ['1 millón de dólares', '5.000 dólares', 'Nada: lo hizo gratis'], 'Carolyn Davidson cobró por horas. Años después la empresa le regaló acciones y un anillo de oro con el logo.'],
  ['b', 'Historia', '¿Qué animal aparece en el logotipo de Ferrari?', 'Un caballo encabritado', ['Un toro', 'Un león', 'Un águila'], 'Era el emblema del avión de Francesco Baracca, piloto italiano de la Primera Guerra Mundial.'],
  ['b', 'Historia', '¿Por qué tiene un toro el logotipo de Lamborghini?', 'Porque Ferruccio Lamborghini era Tauro y le gustaban las corridas', ['Porque la empresa empezó criando toros', 'Por el escudo de Bolonia', 'Para competir con el caballo de Ferrari'], 'Muchos de sus coches llevan nombres de toros famosos o razas de toros: Miura, Diablo, Murciélago…'],
  ['b', 'Secretos', '¿Qué se esconde en el logotipo de FedEx, entre la «E» y la «x»?', 'Una flecha', ['Una estrella', 'Un avión', 'Una letra F'], 'El espacio en blanco entre las dos letras forma una flecha que apunta hacia delante.'],
  ['b', 'Secretos', '¿Qué se ve en la flecha que va de la «a» a la «z» en el logotipo de Amazon?', 'Una sonrisa', ['Un camión', 'Un río', 'Una caja'], 'Indica que venden «de la A a la Z» y que el cliente queda contento.'],
  ['b', 'Historia', '¿Qué artista diseñó el logotipo de Chupa Chups en 1969?', 'Salvador Dalí', ['Pablo Picasso', 'Joan Miró', 'Andy Warhol'], 'Lo dibujó en menos de una hora en una servilleta, según cuenta la empresa.'],
  ['b', 'Secretos', '¿Qué letra se esconde en el logotipo de Carrefour?', 'Una C, en el hueco blanco entre las dos flechas', ['Una F', 'Una R', 'Una X'], 'Las dos formas de colores apuntan en direcciones contrarias y el espacio entre ellas dibuja la C.'],
  ['b', 'Historia', '¿Qué tiene de especial el globo del logotipo de Wikipedia?', 'Es un puzle al que le faltan piezas', ['Está hecho de letras chinas', 'Gira cuando entras', 'Tiene forma de cerebro'], 'Las piezas que faltan simbolizan que la enciclopedia nunca está acabada.'],

  // ---- Avanzado ----
  ['a', 'Secretos', '¿Qué representan las estrellas del logotipo de Subaru?', 'El cúmulo de las Pléyades', ['Las provincias de Japón', 'Los Juegos Olímpicos de Tokio', 'La Osa Mayor'], '«Subaru» es el nombre japonés de las Pléyades. Son seis estrellas porque la marca nació de la unión de cinco empresas en una.'],
  ['a', 'Historia', '¿Por qué el logotipo de Shell es una concha?', 'Porque la familia fundadora empezó vendiendo conchas marinas', ['Por el petróleo que hay bajo el mar', 'Porque «shell» significa gasolina', 'Por una playa de Holanda'], 'Marcus Samuel padre vendía cajitas decoradas con conchas en Londres en el siglo XIX.'],
  ['a', 'Historia', '¿Cómo se llamaba el pájaro del antiguo logotipo de Twitter?', 'Larry', ['Tweety', 'Jack', 'Blue'], 'Por el jugador de baloncesto Larry Bird. En 2023 la red pasó a llamarse X y el pájaro desapareció.'],
  ['a', 'Secretos', '¿Qué símbolo antiguo inspira el círculo con flecha del logotipo de Volvo?', 'El del hierro (y del dios Marte)', ['El de la brújula', 'El del oro', 'El del cobre'], 'Quería transmitir la fortaleza del acero sueco. «Volvo» significa «yo ruedo» en latín.'],
  ['a', 'Historia', '¿Qué aparecía en el primer logotipo de Apple, de 1976?', 'Isaac Newton sentado bajo un manzano', ['Una manzana arcoíris', 'Un ordenador con una manzana', 'Steve Jobs'], 'Lo dibujó Ronald Wayne, el tercer fundador, que vendió su parte pocos días después por 800 dólares.'],
  ['a', 'Historia', '¿Qué hermanos fundaron Adidas y Puma, que fueron rivales toda su vida?', 'Adolf y Rudolf Dassler', ['Los hermanos Wright', 'Los hermanos Lumière', 'Los hermanos Grimm'], 'Se pelearon en los años 40 y cada uno fundó su marca en el mismo pueblo alemán, Herzogenaurach.'],
  ['a', 'Secretos', '¿Qué representan las tres puntas de la estrella de Mercedes-Benz?', 'Tierra, mar y aire', ['Los tres fundadores', 'Oro, plata y bronce', 'Pasado, presente y futuro'], 'Gottlieb Daimler soñaba con motores para coches, barcos y aviones.'],
  ['a', 'Secretos', '¿Qué animal se esconde en la montaña del logotipo de Toblerone?', 'Un oso', ['Un águila', 'Una cabra', 'Una vaca'], 'El oso es el símbolo de Berna, la ciudad suiza donde se creó el chocolate.'],
  ['a', 'Realidad o leyenda', '¿Qué animal es en realidad el «firefox» que da nombre al navegador?', 'El panda rojo', ['El zorro rojo', 'El lince', 'La ardilla roja'], '«Firefox» es un nombre del panda rojo en inglés, aunque el dibujo del logotipo es un zorro.'],
  ['a', 'Historia', '¿Qué significa «Nike», el nombre de la marca?', 'Es la diosa griega de la victoria', ['Significa «correr» en japonés', 'Son las iniciales de sus fundadores', 'Es el nombre de un río de Oregón'], 'El logotipo, el «swoosh», recuerda al ala de la diosa y al movimiento.'],
  ['a', 'Historia', '¿Qué era el logotipo original de Instagram, de 2010?', 'Una cámara de fotos marrón al estilo Polaroid', ['Un cuadrado arcoíris', 'Un ojo', 'Una letra I'], 'En 2016 lo cambiaron por el icono actual de colores degradados.'],
]);

module.exports = { logoGen, facts };
