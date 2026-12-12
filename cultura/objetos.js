// Cultura general · ¿Qué objeto es?
// Se muestra un trozo ampliado de un objeto y hay que adivinar cuál es.
// Dibujos: Fluent Emoji de Microsoft (licencia MIT), guardados en public/objetos.
// Para cada objeto hay orígenes de zoom precalculados (en %) donde el recorte tiene dibujo y detalle:
// fácil = ampliado ×2,5 · avanzado = ampliado ×4.
const { makeOptions, pickUnused, shuffle, pick } = require('../bank-utils');

// [archivo, nombre, categoría, orígenes ×2,5, orígenes ×4]
const OBJECTS = [
  ["strawberry", "Una fresa", "fruta", [[55,35],[35,40],[70,45],[45,20]], [[65,35],[35,35],[50,25],[50,55]]],
  ["pineapple", "Una piña", "fruta", [[35,25],[45,40],[20,35],[60,80]], [[35,25],[55,55],[50,35],[35,50]]],
  ["watermelon", "Una sandía", "fruta", [[20,80],[15,50],[50,85],[70,90]], [[15,65],[30,85],[50,90],[10,45]]],
  ["banana", "Un plátano", "fruta", [[60,70],[50,55],[70,85],[45,80]], [[60,70],[45,60],[60,25],[55,45]]],
  ["grapes", "Unas uvas", "fruta", [[40,45],[20,40],[55,35],[65,50]], [[35,40],[60,40],[70,55],[55,65]]],
  ["cherries", "Unas cerezas", "fruta", [[90,70],[10,75],[80,85],[100,90]], [[75,65],[20,65],[15,85]]],
  ["lemon", "Un limón", "fruta", [[45,20],[75,80],[30,10],[95,75]], [[35,15]]],
  ["peach", "Un melocotón", "fruta", [[40,15],[65,15],[20,20],[85,20]], [[30,15],[75,15],[55,20]]],
  ["avocado", "Un aguacate", "fruta", [[15,40],[30,30],[75,15],[45,40]], [[10,45],[80,10],[25,25],[55,10]]],
  ["kiwi-fruit", "Un kiwi", "fruta", [[55,85],[75,80],[35,80],[65,65]], [[45,65],[65,50],[40,20],[20,40]]],
  ["coconut", "Un coco", "fruta", [[40,85],[15,75],[70,75],[80,60]], [[20,80],[10,65],[40,85],[80,65]]],
  ["red-apple", "Una manzana", "fruta", [[25,15],[10,5],[40,5],[50,20]], [[30,15],[50,20],[15,25]]],
  ["carrot", "Una zanahoria", "verdura", [[70,25],[80,40],[55,35],[85,15]], [[65,25],[80,35],[30,40],[70,70]]],
  ["broccoli", "Un brócoli", "verdura", [[30,75],[75,40],[80,60],[65,25]], [[30,75]]],
  ["hot-pepper", "Una guindilla", "verdura", [[70,30],[60,45],[85,40],[55,20]], [[70,35],[55,25],[60,50],[80,20]]],
  ["mushroom", "Un champiñón", "verdura", [[70,35],[55,25],[80,50],[45,40]], [[80,45],[65,25],[40,35],[50,50]]],
  ["ear-of-corn", "Una mazorca de maíz", "verdura", [[50,65],[30,60],[65,55],[40,80]], [[55,60],[35,65],[25,50],[75,65]]],
  ["eggplant", "Una berenjena", "verdura", [[10,25],[25,35],[0,40],[40,45]], [[15,25],[30,35],[5,40]]],
  ["onion", "Una cebolla", "verdura", [[55,70],[40,60],[70,80],[65,55]], [[60,75],[50,60]]],
  ["garlic", "Un ajo", "verdura", [[60,75],[80,80],[45,65],[50,45]], [[75,80],[50,20],[55,75],[90,70]]],
  ["pizza", "Una pizza", "comida", [[75,60],[60,50],[65,75],[80,40]], [[80,55],[65,45],[60,65],[85,35]]],
  ["hamburger", "Una hamburguesa", "comida", [[55,60],[75,65],[60,80],[40,75]], [[65,50],[35,60],[50,70],[65,80]]],
  ["doughnut", "Un dónut", "comida", [[60,15],[35,15],[25,30],[25,55]], [[30,25],[50,20],[70,30],[20,55]]],
  ["croissant", "Un cruasán", "comida", [[20,35],[25,15],[15,55],[10,75]], [[25,55],[35,40],[30,15],[80,25]]],
  ["birthday-cake", "Una tarta de cumpleaños", "comida", [[85,75],[80,55],[75,35],[55,60]], [[85,65],[65,30],[35,30],[65,60]]],
  ["cookie", "Una galleta", "comida", [[40,30],[75,25],[55,20],[75,60]], [[60,40],[35,30],[45,50],[25,15]]],
  ["popcorn", "Palomitas", "comida", [[60,70],[45,80],[40,60],[65,50]], [[30,55],[60,55],[45,65],[70,70]]],
  ["pencil", "Un lápiz", "oficina", [[70,30],[80,15],[60,45],[45,35]], [[65,35],[80,20],[10,90]]],
  ["scissors", "Unas tijeras", "oficina", [[50,55],[35,45],[60,40],[65,65]], [[45,50]]],
  ["pushpin", "Una chincheta", "oficina", [[40,60],[50,45],[70,40],[25,50]], [[35,65],[45,45],[60,55]]],
  ["triangular-ruler", "Una escuadra", "oficina", [[90,90],[65,65],[80,75],[25,20]], [[85,85],[40,40],[60,60],[15,15]]],
  ["crayon", "Una cera de colores", "oficina", [[80,20],[65,35],[50,50],[35,65]], [[65,35],[45,55],[80,20],[25,75]]],
  ["fountain-pen", "Una pluma estilográfica", "oficina", [[80,20],[70,35]], [[85,20],[50,50],[20,80],[65,40]]],
  ["books", "Unos libros", "oficina", [[90,60],[80,75],[90,90],[70,55]], [[80,65],[70,80],[85,45],[50,70]]],
  ["magnifying-glass-tilted-left", "Una lupa", "oficina", [[55,55],[70,65],[50,75],[55,15]], [[60,65],[40,10],[65,30],[35,65]]],
  ["briefcase", "Un maletín", "oficina", [[35,80],[60,80],[45,65],[65,60]], [[45,60],[60,70],[55,45],[35,75]]],
  ["alarm-clock", "Un despertador", "casa", [[40,60],[45,40],[60,65],[65,45]], [[40,40],[65,45],[50,55],[55,30]]],
  ["light-bulb", "Una bombilla", "casa", [[45,20],[60,10],[40,0],[50,75]], [[50,10],[50,80],[65,20],[50,35]]],
  ["locked", "Un candado", "casa", [[30,65],[55,65],[40,80],[70,75]], [[40,65],[55,55],[60,75],[45,85]]],
  ["toothbrush", "Un cepillo de dientes", "casa", [[20,20]], [[25,20],[35,35]]],
  ["candle", "Una vela", "casa", [[50,40],[50,70],[40,55]], [[55,45]]],
  ["hourglass-done", "Un reloj de arena", "casa", [[50,10],[45,90],[60,25],[50,40]], [[50,20],[35,75],[65,30],[35,30]]],
  ["bucket", "Un cubo", "casa", [[50,65],[35,75],[65,55],[60,80]], [[55,55],[45,70],[65,40],[30,80]]],
  ["soap", "Una pastilla de jabón", "casa", [[85,70],[75,85],[95,55],[15,45]], [[80,70],[10,50],[20,35],[90,55]]],
  ["thermometer", "Un termómetro", "casa", [[85,85],[70,75],[60,60],[90,65]], [[65,65],[70,85],[90,80],[50,45]]],
  ["fire-extinguisher", "Un extintor", "casa", [[40,60],[40,35],[45,15],[55,50]], [[45,35],[35,50],[60,50],[30,80]]],
  ["hammer", "Un martillo", "herramienta", [[30,40],[20,25]], [[35,40],[20,30]]],
  ["screwdriver", "Un destornillador", "herramienta", [[60,55],[70,70]], [[50,50]]],
  ["axe", "Un hacha", "herramienta", [[30,15]], [[20,30],[45,30],[35,15]]],
  ["nut-and-bolt", "Una tuerca y un tornillo", "herramienta", [[75,75],[25,25],[60,65],[90,85]], [[35,35],[75,75],[45,50],[60,60]]],
  ["magnet", "Un imán", "herramienta", [[0,85],[15,75],[0,60]], [[90,80],[15,80],[5,65]]],
  ["compass", "Una brújula", "herramienta", [[55,90],[75,85],[80,65],[35,85]], [[75,80],[55,90],[60,70],[85,60]]],
  ["mobile-phone", "Un teléfono móvil", "tecnologia", [[50,45],[50,70],[55,25],[65,55]], [[60,35],[60,65],[40,60],[35,35]]],
  ["camera", "Una cámara de fotos", "tecnologia", [[40,65],[65,65],[15,65],[85,60]], [[50,55],[10,50],[90,50],[30,60]]],
  ["computer-mouse", "Un ratón de ordenador", "tecnologia", [[60,15],[50,30],[75,25],[40,10]], [[60,20],[50,35],[45,10],[35,25]]],
  ["joystick", "Un joystick", "tecnologia", [[45,35],[65,40],[25,60],[45,65]], [[45,50],[20,70],[65,55],[40,80]]],
  ["floppy-disk", "Un disquete", "tecnologia", [[65,10],[35,10],[50,20],[35,50]], [[70,10],[30,10],[60,25],[40,30]]],
  ["optical-disk", "Un CD", "tecnologia", [[10,90]], [[25,90],[45,95]]],
  ["videocassette", "Una cinta de vídeo", "tecnologia", [[65,85],[35,85],[85,80],[20,75]], [[50,85],[30,65],[80,65],[50,50]]],
  ["radio", "Una radio", "tecnologia", [[40,70],[15,70],[55,60],[30,55]], [[45,55],[30,80],[25,50],[15,65]]],
  ["television", "Un televisor", "tecnologia", [[20,50],[30,65],[30,35],[75,45]], [[20,65],[20,35],[65,30],[45,25]]],
  ["flashlight", "Una linterna", "tecnologia", [[45,45],[35,60],[30,35],[60,55]], [[40,50],[50,35],[55,60],[70,75]]],
  ["battery", "Una pila", "tecnologia", [[50,90],[45,20],[60,10],[45,45]], [[45,90],[45,20],[55,35],[65,95]]],
  ["microscope", "Un microscopio", "tecnologia", [[55,15],[65,30]], [[40,40],[60,15]]],
  ["watch", "Un reloj de pulsera", "tecnologia", [[25,45],[55,20],[70,30],[35,25]], [[60,20],[35,20],[25,70],[50,90]]],
  ["stopwatch", "Un cronómetro", "tecnologia", [[30,45],[30,85],[70,50],[70,85]], [[50,90],[25,40],[30,85],[20,65]]],
  ["guitar", "Una guitarra", "ocio", [[20,80],[30,65],[10,95],[35,90]], [[15,70],[25,90],[40,60],[45,80]]],
  ["violin", "Un violín", "ocio", [[45,60],[30,70],[35,45],[60,70]], [[45,55],[35,70],[60,45],[15,80]]],
  ["saxophone", "Un saxofón", "ocio", [[25,55]], [[45,45]]],
  ["trumpet", "Una trompeta", "ocio", [[20,80],[40,55],[60,50],[50,70]], [[35,60],[50,50]]],
  ["soccer-ball", "Un balón de fútbol", "ocio", [[45,20],[50,40],[65,50],[30,30]], [[40,30],[80,55],[35,50],[65,65]]],
  ["basketball", "Un balón de baloncesto", "ocio", [[45,25],[35,40],[55,45],[65,30]], [[55,45],[40,30],[60,25],[30,45]]],
  ["kite", "Una cometa", "ocio", [[20,30],[25,50],[15,10],[40,40]], [[25,35],[35,50],[15,20],[40,25]]],
  ["balloon", "Un globo", "ocio", [[65,30],[60,10],[80,20],[60,60]], [[70,25],[65,5],[50,60]]],
  ["teddy-bear", "Un osito de peluche", "ocio", [[35,80],[50,25],[45,50],[60,40]], [[55,35],[45,20],[25,85],[50,85]]],
  ["bicycle", "Una bicicleta", "ocio", [[90,90]], [[20,80],[90,90],[75,80],[5,90]]],
  ["running-shoe", "Una zapatilla de deporte", "ocio", [[30,35],[45,45],[15,25],[40,20]], [[25,35],[40,45],[15,20],[50,30]]],
  ["game-die", "Un dado", "ocio", [[60,75],[80,65],[85,45],[50,90]], [[85,50],[70,75],[50,80],[90,30]]],
  ["socks", "Unos calcetines", "ocio", [[60,40],[55,60],[40,70],[55,20]], [[35,75],[55,45],[60,25],[50,65]]],
  ["glasses", "Unas gafas", "ocio", [[85,45],[10,45]], [[90,40],[30,40],[80,55],[20,55]]],
  ["crown", "Una corona", "ocio", [[70,70],[50,75],[30,70],[65,90]], [[60,80],[45,70],[35,85],[70,65]]],
  ["lady-beetle", "Una mariquita", "animal", [[55,35],[60,55],[50,70],[75,65]], [[60,40],[65,60],[25,65],[40,35]]],
  ["honeybee", "Una abeja", "animal", [[50,40],[65,30],[35,50],[40,25]], [[50,35],[30,40],[65,25],[55,55]]],
  ["snail", "Un caracol", "animal", [[25,70],[20,50],[30,90],[10,80]], [[25,65],[25,40],[30,85],[45,95]]],
  ["butterfly", "Una mariposa", "animal", [[80,40],[90,25],[65,50],[85,60]], [[90,25],[75,45],[65,30],[55,50]]],
  ["zebra", "Una cebra", "animal", [[85,65],[35,35],[60,65],[45,50]], [[90,65],[25,15],[30,35],[75,55]]],
  ["peacock", "Un pavo real", "animal", [[55,55],[45,40],[75,60],[55,25]], [[50,45],[60,60],[35,55],[40,30]]],
  ["octopus", "Un pulpo", "animal", [[75,55],[25,60],[75,30],[25,35]], [[80,40],[20,50],[25,30],[75,60]]],
  ["hedgehog", "Un erizo", "animal", [[35,70],[50,80],[15,65],[25,85]], [[30,60],[45,70],[85,85],[15,70]]],
  ["turtle", "Una tortuga", "animal", [[15,90],[80,90],[55,90],[35,85]], [[15,90],[85,90],[20,70],[35,85]]],
  ["flamingo", "Un flamenco", "animal", [[60,45],[70,60],[30,15],[45,35]], [[65,50],[50,40]]],
  ["penguin", "Un pingüino", "animal", [[40,90],[50,35],[35,55],[65,90]], [[75,65],[35,90],[25,65],[65,90]]],
].map(([file, name, cat, easy, hard]) => ({ file, name, cat, easy, hard }));

const CAT = { fruta: 'comida', verdura: 'comida', comida: 'comida' };   // fruta, verdura y comida se mezclan entre sí
const family = (o) => CAT[o.cat] || o.cat;

function objGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const items = OBJECTS.map((o) => ({ ...o, id: 'obj:' + level + ':' + o.file }));
  const o = pickUnused(items, used);
  const z = adv ? 4 : 2.5;
  const [ox, oy] = pick(adv ? o.hard : o.easy);
  const same = shuffle(OBJECTS.filter((x) => x.file !== o.file && (adv ? x.cat === o.cat : family(x) === family(o))));
  const others = shuffle(OBJECTS.filter((x) => x.file !== o.file && family(x) !== family(o)));
  // avanzado: las tres opciones falsas son de la misma categoría; fácil: una parecida y dos de otras
  const wrong = (adv ? [...same, ...others] : [...same.slice(0, 1), ...others]).slice(0, 3).map((x) => x.name);
  const { options, correctIndex } = makeOptions(o.name, wrong);
  return {
    text: `<span class="xl-tag">Zoom ×${String(z).replace('.', ',')}</span> ¿Qué objeto es?`
      + `<span class="q-zoom"><img src="/objetos/${o.file}.svg" alt="" style="transform:scale(${z});transform-origin:${ox}% ${oy}%"></span>`,
    options, correctIndex, formula: o.name,
    steps: `<img class="obj-full" src="/objetos/${o.file}.svg" alt="">`,
  };
}
objGen.leveled = true;
objGen.objects = OBJECTS;

module.exports = objGen;
