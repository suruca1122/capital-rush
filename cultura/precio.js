// Cultura general · El precio justo
// precioGen: se ve la foto de un producto y hay que adivinar cuánto cuesta (4 precios a elegir).
// Para que siempre haya una sola respuesta correcta aunque cada tienda cobre distinto, cada producto
// tiene una horquilla de precio habitual en España y las opciones falsas quedan muy lejos de ella
// (fácil: muy separadas · avanzado: algo más cerca, pero siempre fuera de la horquilla).
// facts: precios curiosos sin foto (récords, pesetas, historia), que son datos fijos.
// Fotos: Open Images (Flickr, CC BY 2.0), en public/fotos (créditos en public/fotos/CREDITOS.txt).
const { makeOptions, pickUnused, shuffle, pick, esc, bankGen } = require('../bank-utils');

// [archivo, producto, tipo, precio habitual mínimo, máximo (€), autoría de la foto]
const PRODUCTS = [
  ["pina", "Una piña", "compra", 1.5, 3.5, "Camera Eye Photography"],
  ["sandia", "Una sandía entera (unos 8 kg)", "compra", 6, 14, "OakleyOriginals"],
  ["manzana", "Una manzana (una sola pieza)", "compra", 0.3, 0.7, "Black Zero"],
  ["cruasan", "Un cruasán de pastelería", "compra", 1, 2.2, "Wenjie, Zhang  | A Certain Slant of Light"],
  ["donut", "Un dónut glaseado de pastelería", "compra", 1, 2.5, "Piutus"],
  ["pizza", "Una pizza familiar a domicilio", "compra", 12, 22, "kaythaney"],
  ["hamburguesa", "Una hamburguesa doble en un restaurante", "compra", 9, 16, "Dale Cruse"],
  ["palomitas", "Un cubo mediano de palomitas en el cine", "compra", 5, 8, "David Flores"],
  ["rollo-de-papel-higienico", "Un rollo de papel de cocina", "compra", 0.8, 2, "J. Ott"],
  ["huevo", "Una docena de huevos", "compra", 2.5, 4, "yoppy"],
  ["p-leche", "Un brik de leche entera de 1 litro", "compra", 0.85, 1.3, "Ralph Aichinger"],
  ["p-cafe-con-leche", "Un café con leche en una cafetería", "compra", 1.5, 2.3, "Alex Negranza"],
  ["p-tarta-fresas", "Una tarta de nata y fresas entera de pastelería", "compra", 20, 35, "John Hritz"],
  ["p-tomate", "Un kilo de tomates", "compra", 1.8, 3.5, "woodleywonderworks"],
  ["rosa", "Una rosa suelta en una floristería", "compra", 2, 6, "Scott Wylie"],
  ["paraguas", "Un paraguas plegable", "hogar", 8, 20, "Zach Flanders"],
  ["cepillo-de-dientes", "Un cepillo de dientes manual", "hogar", 1.5, 4, "sunshinecity"],
  ["sarten", "Una sartén antiadherente de 28 cm", "hogar", 15, 40, "Arnold Gatilao"],
  ["despertador", "Un despertador de agujas", "hogar", 8, 20, "John Christian Fjellestad"],
  ["p-microondas", "Un microondas", "hogar", 80, 180, "Melinda"],
  ["p-horno", "Un horno de cocina empotrable", "hogar", 350, 1000, "Stiftelsen Elektronikkbransjen"],
  ["p-frigorifico", "Un frigorífico combi", "hogar", 450, 1000, "woodleywonderworks"],
  ["p-lavadora", "Una lavadora", "hogar", 350, 700, "macbosse"],
  ["p-batidora", "Una batidora de vaso", "hogar", 30, 90, "Elizabeth"],
  ["p-cafetera-capsulas", "Una cafetera de cápsulas", "hogar", 50, 140, "Rob Enslin"],
  ["p-lampara", "Una lámpara de mesa", "hogar", 25, 90, "Bill Bradford"],
  ["p-silla-oficina", "Una silla de oficina", "hogar", 100, 300, "David Jackmanson"],
  ["p-colchon", "Un colchón de matrimonio (150 × 190 cm)", "hogar", 300, 900, "Edwin &amp; Kelly Tofslie"],
  ["p-tetera-hierro", "Una tetera de hierro fundido", "hogar", 30, 80, "KARL-SEBASTIAN SCHULTE"],
  ["p-botas-montana", "Unas botas de montaña", "ropa", 70, 180, "Program Executive Office Soldier"],
  ["p-tacones", "Unos zapatos de tacón de charol", "ropa", 40, 120, "Haydn Curtis"],
  ["p-mochila", "Una mochila de senderismo", "ropa", 40, 120, "Imamon"],
  ["p-maleta", "Una maleta rígida grande", "ropa", 80, 250, "ngader"],
  ["p-gorra", "Una gorra", "ropa", 10, 30, "James Creegan"],
  ["p-pintalabios", "Una barra de labios", "ropa", 5, 30, "www.homejobsbymom.com"],
  ["reloj", "Un reloj digital Casio", "tecno", 15, 40, "MIKI Yoshihito"],
  ["telefono-movil", "Un móvil Android de gama media", "tecno", 200, 400, "@Daman"],
  ["portatil", "Un portátil MacBook Air nuevo", "tecno", 1000, 1500, "wizardjournal"],
  ["auriculares", "Unos auriculares de diadema con cable", "tecno", 15, 60, "Max"],
  ["raton-de-ordenador", "Un ratón inalámbrico de gama alta", "tecno", 60, 120, "Kate Haskell"],
  ["calculadora", "Una calculadora básica", "tecno", 5, 15, "Michael Pedersen"],
  ["p-tableta", "Una tableta iPad nueva", "tecno", 350, 600, "Ivan Bandura"],
  ["p-televisor", "Un televisor de 50 pulgadas", "tecno", 300, 700, "One Laptop per Child"],
  ["p-impresora", "Una impresora láser multifunción", "tecno", 200, 500, "Andrew Michael Nathan"],
  ["p-casco-bici", "Un casco de bicicleta", "ocio", 30, 90, "Julie Tvaruzek"],
  ["monopatin", "Un monopatín completo", "ocio", 50, 120, "Luiz Oliveiraa"],
  ["patines", "Unos patines en línea", "ocio", 60, 150, "Samantha Marx"],
  ["balon-de-futbol", "Un balón de fútbol de entrenamiento", "ocio", 15, 35, "Joe Bar"],
  ["osito-de-peluche", "Un osito de peluche mediano", "ocio", 15, 35, "Crystal"],
  ["libro", "Un libro de bolsillo", "ocio", 8, 13, "Rafael Nepô"],
  ["violin", "Un violín de estudiante", "ocio", 150, 400, "Daniel Timm"],
  ["guitarra", "Una guitarra acústica de gama media", "ocio", 200, 500, "Larry Jacobsen"],
  ["piano", "Un piano de pared nuevo", "caro", 3000, 7000, "adegie"],
  ["globo-aerostatico", "Un viaje en globo aerostático (por persona)", "caro", 150, 250, "Martin Pettitt"],
  ["gafas-de-sol", "Unas gafas de sol de aviador de marca", "caro", 120, 200, "Anil Chudasama"],
  ["p-langosta", "Una langosta cocida entera (unos 700 g)", "caro", 30, 70, "Vernon Chan"],
  ["p-amasadora", "Un robot amasador KitchenAid", "caro", 450, 750, "Maurina Rara"],
  ["p-fotocopiadora", "Una fotocopiadora grande de oficina", "caro", 3000, 10000, "Andrew Michael Nathan"],
  ["p-vespa", "Una Vespa nueva (moto de 125 cc)", "caro", 4500, 7000, "postopp1"],
  ["p-range-rover", "Un Range Rover Evoque nuevo", "caro", 45000, 70000, "Indi Samarajiva"],
  ["p-mercedes-g", "Un Mercedes-Benz Clase G nuevo", "caro", 150000, 250000, "el7bara"],
  ["p-bolso-lv", "Un bolso Louis Vuitton Speedy", "caro", 1500, 2300, "foeoc kannilc"],
  ["p-perfume", "Un perfume Chanel Nº 5 (100 ml)", "caro", 140, 210, "Spixey"],
  ["p-casco-moto", "Un casco integral de moto", "caro", 100, 400, "Diabolic Preacher"]
];

// Redondea a un precio «de tienda» según su tamaño
function nice(v) {
  const steps = [[2, 0.05], [10, 0.1], [30, 0.5], [100, 1], [300, 5], [1000, 10], [3000, 50], [10000, 100], [30000, 500], [100000, 1000], [Infinity, 5000]];
  const st = steps.find(([lim]) => v < lim)[1];
  return Math.max(0.05, Math.round(v / st) * st);
}
const fmtNum = (v, dec) => v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true });
// 1,25 € · 18 € · 1.500 € · 18.000 € (también agrupa los miles de 4 cifras)
function euros(v) {
  const dec = Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2;
  let s = fmtNum(v, dec);
  if (v >= 1000 && v < 10000 && !s.includes('.')) s = s.replace(/^(\d)(\d{3})/, '$1.$2');
  return s + '\u00a0€';   // espacio que no se parte: el € no se queda solo en otra línea
}

function precioGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const items = PRODUCTS.map(([file, name, cat, lo, hi, author]) => ({ id: 'precio:' + file, file, name, cat, lo, hi, author }));
  const o = pickUnused(items, used);
  const mid = Math.sqrt(o.lo * o.hi);
  const p = nice(mid);
  // salto entre opciones: siempre deja fuera de la horquilla (con un 25 % de margen) a las falsas
  const r = Math.max(adv ? 2 : 2.6, (adv ? 1.3 : 1.45) * Math.sqrt(o.hi / o.lo));
  // escalera de precios: elige 4 seguidos que incluyan el correcto en una posición al azar
  const start = -Math.floor(Math.random() * 4);
  let vals = [];
  for (let k = start; k < start + 4; k++) vals.push(k === 0 ? p : nice(mid * Math.pow(r, k)));
  // si al redondear alguno muy pequeño coincide (p. ej. 0,05 €), la escalera sube en vez de bajar
  if (new Set(vals).size < 4 || vals.some((v) => v !== p && v > o.lo / 1.25 && v < o.hi * 1.25)) {
    vals = [p, nice(mid * r), nice(mid * r * r), nice(mid * r * r * r)];
  }
  const correct = euros(p);
  const { options, correctIndex } = makeOptions(correct, vals.filter((v) => v !== p).map(euros));
  return {
    text: `<span class="xl-tag">Precio de venta</span> ${esc(o.name)}: ¿cuánto cuesta?`
      + `<span class="q-zoom q-price"><img src="/fotos/${o.file}.jpg" alt=""></span>`,
    options, correctIndex, formula: correct,
    steps: `Suele costar entre <b>${euros(o.lo)}</b> y <b>${euros(o.hi)}</b> (precio orientativo en España).`
      + `<span class="obj-credit">Foto: ${esc(o.author)} · CC BY 2.0</span>`,
  };
}
precioGen.leveled = true;

// Precios curiosos sin foto: récords, pesetas e historia (datos fijos)
const facts = bankGen('pre', [
  // ---- Fácil ----
  ['b', 'Pesetas', '¿A cuántas pesetas equivalía 1 euro?', '166,386 pesetas', ['100 pesetas', '200 pesetas', '1.000 pesetas'], 'El cambio quedó fijado para siempre. Las monedas y billetes de euro empezaron a circular en España el 1 de enero de 2002.'],
  ['b', 'Pesetas', 'Un «duro» era una moneda de…', '5 pesetas', ['1 peseta', '25 pesetas', '100 pesetas'], 'De ahí frases como «nadie da duros a cuatro pesetas» (nadie regala algo que vale más de lo que cobra).'],
  ['b', 'Pesetas', '¿Qué era una «perra gorda»?', 'Una moneda de 10 céntimos de peseta', ['Una moneda de 1 peseta', 'Un billete de 100 pesetas', 'Una moneda de oro'], 'La «perra chica» valía 5 céntimos y la «perra gorda», 10. Se llamaban así porque el león del dibujo parecía un perro.'],
  ['b', 'Pesetas', '¿Cuántos euros eran, más o menos, un billete de 1.000 pesetas?', 'Unos 6 €', ['Unos 1 €', 'Unos 60 €', 'Unos 166 €'], '1.000 ÷ 166,386 = 6,01 €. Era el billete con la cara de Hernán Cortés y Francisco Pizarro (el de 1992).'],
  ['b', 'Pesetas', '¿Cuántos céntimos tenía una peseta?', '100 céntimos', ['10 céntimos', '50 céntimos', '1.000 céntimos'], 'Igual que el euro. Al final apenas se usaban: la moneda más pequeña en circulación era la de 1 peseta.'],
  ['b', 'España', '¿Cuánto cuesta un décimo de la Lotería de Navidad?', '20 €', ['2 €', '10 €', '200 €'], '200 € es lo que cuesta el billete entero, que tiene 10 décimos. El décimo premiado con el Gordo cobra 400.000 €.'],
  ['b', 'Historia', 'En 2010 un programador pagó dos pizzas con bitcoins. ¿Cuántos?', '10.000 bitcoins', ['1 bitcoin', '100 bitcoins', '1 millón de bitcoins'], 'Fue el 22 de mayo de 2010, la primera compra conocida con bitcoins. Hoy esos bitcoins valdrían cientos de millones de euros; el 22 de mayo se celebra el «Bitcoin Pizza Day».'],
  ['b', 'Historia', 'Durante unos 70 años (de 1886 a 1959), una Coca-Cola en EE. UU. costó…', '5 centavos de dólar', ['1 centavo', '50 centavos', '1 dólar'], 'El precio no cambió en décadas, en parte por contratos con las embotelladoras y porque las máquinas expendedoras solo admitían monedas de 5 centavos.'],
  ['b', 'Tecnología', '¿Cuánto costaba el primer iPhone (2007, modelo de 4 GB) en Estados Unidos?', '499 dólares', ['99 dólares', '1.499 dólares', '4.999 dólares'], 'El de 8 GB costaba 599 dólares. Meses después Apple bajó el precio y tuvo que dar 100 dólares de crédito a quien lo había comprado caro.'],
  ['b', 'Fútbol', '¿Cuánto pagó el PSG al Barça por Neymar en 2017, el fichaje más caro de la historia?', '222 millones de euros', ['22 millones de euros', '100 millones de euros', '500 millones de euros'], 'Era la cláusula de rescisión de su contrato. Ese récord sigue sin superarse.'],
  ['b', 'Arte', 'Un plátano pegado a la pared con cinta adhesiva («Comedian», de Maurizio Cattelan) se subastó en 2024 por…', '6,2 millones de dólares', ['620 dólares', '62.000 dólares', '620 millones de dólares'], 'Lo compró un empresario de criptomonedas, que después se comió el plátano. Lo que se compra es el certificado de la obra: el plátano se cambia cuando se pudre.'],
  // ---- Avanzado ----
  ['a', 'Pesetas', '¿Hasta qué día se pudo pagar con pesetas en las tiendas?', 'Hasta el 28 de febrero de 2002', ['Hasta el 31 de diciembre de 2001', 'Hasta el 31 de diciembre de 2002', 'Hasta el 30 de junio de 2021'], 'Durante enero y febrero de 2002 convivieron pesetas y euros. Después ya solo se podían cambiar en el Banco de España.'],
  ['a', 'Pesetas', '¿Hasta cuándo se pudieron cambiar pesetas por euros en el Banco de España?', 'Hasta el 30 de junio de 2021', ['Hasta 2002', 'Hasta 2010', 'Se puede todavía, sin fecha límite'], 'El plazo acababa en 2020, pero se alargó seis meses por la pandemia. Quedaron sin cambiar pesetas por valor de unos 1.600 millones de euros.'],
  ['a', 'Arte', '¿Por cuánto se subastó en 2017 el «Salvator Mundi», atribuido a Leonardo da Vinci, el cuadro más caro de la historia?', '450 millones de dólares', ['4,5 millones de dólares', '45 millones de dólares', '4.500 millones de dólares'], 'Lo compró un príncipe de Arabia Saudí. Muchos expertos dudan de que lo pintara Leonardo entero, y desde la subasta casi nadie lo ha vuelto a ver.'],
  ['a', 'Arte', '¿Por cuánto se subastó en 2015 «Las mujeres de Argel (versión O)», de Picasso?', 'Unos 179 millones de dólares', ['Unos 1,8 millones de dólares', 'Unos 18 millones de dólares', 'Unos 1.800 millones de dólares'], 'Fue en Nueva York y en su momento era el cuadro más caro jamás subastado. Picasso pintó 15 versiones de esta obra, inspiradas en Delacroix.'],
  ['a', 'Motor', '¿Cuánto se pagó en 2022 por un Mercedes-Benz 300 SLR «Uhlenhaut» de 1955, el coche más caro jamás vendido?', '135 millones de euros', ['1,35 millones de euros', '13,5 millones de euros', '1.350 millones de euros'], 'Solo se fabricaron dos. Mercedes lo vendió en una subasta privada y destinó el dinero a becas para jóvenes.'],
  ['a', 'Gastronomía', 'En 2007 un magnate de Macao pagó un récord por una trufa blanca de 1,5 kg. ¿Cuánto?', '330.000 dólares', ['3.300 dólares', '33.000 dólares', '3,3 millones de dólares'], 'Fue en una subasta benéfica. La trufa blanca de Alba (Italia) no se puede cultivar y solo se encuentra con perros adiestrados.'],
  ['a', 'Gastronomía', 'Un jamón ibérico de bellota de Manuel Maldonado (Extremadura) entró en el Libro Guinness como el más caro del mundo. ¿Cuánto costaba?', 'Unos 4.100 €', ['Unos 410 €', 'Unos 41.000 €', 'Unos 410.000 €'], 'Se vendía en una caja de madera con un certificado. La pieza era de un cerdo ibérico criado en libertad y curada durante años.'],
  ['a', 'Coleccionismo', 'El sello más caro del mundo, el «un centavo magenta» de la Guayana Británica, se vendió en 2014 por 9,5 millones de dólares. ¿Cuál era su valor original?', '1 centavo', ['1 dólar', '10 dólares', '100 dólares'], 'Se imprimió en 1856 y solo se conoce un ejemplar. Por su tamaño y su valor, se dice que es el objeto más caro del mundo por gramo.'],
  ['a', 'Coleccionismo', '¿Cuánto pagó el youtuber Logan Paul en 2022 por la carta de Pokémon «Pikachu Illustrator», la más cara del mundo?', 'Unos 5,3 millones de dólares', ['Unos 5.300 dólares', 'Unos 53.000 dólares', 'Unos 530 millones de dólares'], 'Solo se repartieron unas 40 en un concurso de ilustración de 1998. Entró en el Libro Guinness y la llevó colgada del cuello en un combate de lucha libre.'],
  ['a', 'Récords', '¿Por cuánto se subastó en 2024 «Apex», un esqueleto casi completo de estegosaurio?', '44,6 millones de dólares', ['446.000 dólares', '4,46 millones de dólares', '446 millones de dólares'], 'Es el fósil más caro jamás vendido. Mide unos 8 metros y se encontró en Colorado (EE. UU.) en 2022.'],
  ['a', 'Récords', '¿Cuánto cuesta un anuncio de 30 segundos en la Super Bowl de fútbol americano?', 'Unos 7 millones de dólares', ['Unos 70.000 dólares', 'Unos 700.000 dólares', 'Unos 70 millones de dólares'], 'Es el programa más visto de EE. UU. cada año (más de 100 millones de espectadores), así que las marcas estrenan allí sus anuncios más caros.'],
]);

module.exports = { precioGen, facts, PRODUCTS, nice, euros };
