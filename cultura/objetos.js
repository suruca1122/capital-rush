// Cultura general · ¿Qué objeto es?
// Se muestra un trozo ampliado de una foto real y hay que adivinar qué objeto es.
// Fotos: Open Images Dataset (Google), de Flickr con licencia CC BY 2.0; guardadas en public/fotos
// (autoría, título y enlace de cada foto en public/fotos/CREDITOS.txt).
// Para cada foto hay orígenes de zoom precalculados (en %) donde el recorte cae dentro del objeto y tiene detalle:
// fácil = ampliada ×2,5 · avanzado = ampliada ×4.
const { makeOptions, pickUnused, shuffle, pick } = require('../bank-utils');

// [archivo, nombre, categoría, orígenes ×2,5, orígenes ×4, autoría]
const OBJECTS = [
  ["fresa","Una fresa","fruta",[[80,90],[40,90],[90,80],[60,90],[70,80]],[[80,85],[55,90],[65,80],[25,85],[70,50]],"IvanWalsh.com"],
  ["pina","Una piña","fruta",[[40,90],[35,75],[70,15],[25,85],[10,70]],[[70,30],[45,75],[50,90],[10,70],[40,60]],"Camera Eye Photography"],
  ["sandia","Una sandía","fruta",[[20,10],[10,20],[35,15],[10,40],[25,25]],[[25,10],[15,25],[10,85],[10,40],[10,60]],"OakleyOriginals"],
  ["platano","Un plátano","fruta",[[20,90],[15,70],[25,60],[10,55],[10,10]],[[35,90],[40,75],[10,55],[35,60],[10,90]],"Yvette  Tan"],
  ["uvas","Unas uvas","fruta",[[70,90],[65,65],[80,80],[60,80],[80,55]],[[70,85],[65,70],[85,35],[25,25],[25,45]],"agerpoint"],
  ["manzana","Una manzana","fruta",[[90,10],[90,90],[70,10],[90,30],[80,20]],[[90,10],[90,90],[70,10],[10,10],[80,20]],"Black Zero"],
  ["melocoton","Un melocotón","fruta",[[90,15],[75,10],[90,35],[80,25],[65,20]],[[90,10],[75,15],[90,90],[60,10],[90,55]],"Bob Doran"],
  ["pera","Una pera","fruta",[[25,35],[35,25],[50,10],[25,55],[35,45]],[[20,45],[30,35],[40,25],[20,65],[60,10]],"Avia Venefica"],
  ["granada","Una granada","fruta",[[90,10],[65,15],[10,75],[70,30],[90,30]],[[90,10],[90,30],[70,10],[80,20],[65,30]],"Victor"],
  ["zanahoria","Una zanahoria","verdura",[[90,20],[40,90],[25,85],[80,10],[10,80]],[[40,85],[55,90],[90,25],[25,80],[80,15]],"David Santaolalla"],
  ["calabaza","Una calabaza","verdura",[[20,85],[40,85],[30,75],[60,85],[10,75]],[[25,85],[40,80],[30,70],[55,85],[75,80]],"Sarah Sammis"],
  ["pimiento","Un pimiento","verdura",[[90,40],[75,35],[55,35],[80,50],[65,45]],[[65,30],[75,45],[90,50],[45,30],[25,30]],"Alan Cleaver"],
  ["seta","Una seta","verdura",[[10,90],[80,25],[90,90],[65,20],[50,25]],[[85,90],[10,80],[70,30],[80,75],[10,55]],"Keith McDuffee"],
  ["pepino","Un pepino","verdura",[[55,30],[45,40],[65,20],[35,50],[15,70]],[[20,30],[10,40],[45,10],[30,20],[70,20]],"A Thomas McPunk"],
  ["alcachofa","Una alcachofa","verdura",[[70,15],[35,10],[10,20],[50,15],[80,25]],[[75,20],[25,15],[45,10],[15,25],[65,10]],"csouza_79"],
  ["patata","Una patata","verdura",[[90,85],[90,10],[25,50],[10,45],[90,30]],[[85,10],[90,25],[90,90],[90,65],[10,60]],"David Santaolalla"],
  ["pizza","Una pizza","comida",[[80,85],[75,70],[65,90],[65,60],[80,55]],[[25,25],[35,35],[70,70],[55,75],[60,60]],"kaythaney"],
  ["hamburguesa","Una hamburguesa","comida",[[35,10],[60,10],[80,10],[90,20],[80,35]],[[85,35],[30,10],[35,75],[65,10],[75,45]],"Dale Cruse"],
  ["donut","Un dónut","comida",[[30,35],[75,70],[65,80],[30,55],[75,50]],[[65,65],[50,70],[40,45],[55,55],[65,45]],"Piutus"],
  ["cruasan","Un cruasán","comida",[[90,70],[80,80],[65,90],[90,50],[80,60]],[[90,55],[55,90],[80,65],[70,80],[90,30]],"Wenjie, Zhang  | A Certain Slant of Light"],
  ["pretzel","Un pretzel","comida",[[85,45],[65,50],[40,10],[90,90],[55,70]],[[65,60],[70,45],[75,70],[80,55],[20,70]],"Melinda"],
  ["gofre","Un gofre","comida",[[10,90],[25,85],[15,75],[90,15],[40,90]],[[10,80],[25,85],[35,75],[90,85],[60,65]],"alamosbasement"],
  ["palomitas","Palomitas","comida",[[10,75],[15,90],[45,90],[25,80],[65,90]],[[10,80],[20,90],[75,90],[55,90],[10,60]],"David Flores"],
  ["queso","Un queso","comida",[[30,10],[15,15],[50,10],[25,25],[40,20]],[[45,10],[30,15],[20,25],[40,25],[55,20]],"Kim"],
  ["huevo","Un huevo","comida",[[70,55],[60,65],[45,60],[80,45],[55,50]],[[60,60],[45,65],[70,50],[35,55],[80,40]],"yoppy"],
  ["magdalena","Una magdalena","comida",[[45,30],[25,30],[60,25],[35,20],[40,55]],[[35,20],[40,50],[45,10],[50,25],[55,45]],"Hope Wilbanks"],
  ["despertador","Un despertador","casa",[[25,90],[20,20],[15,80],[30,10],[15,35]],[[20,20],[30,90],[20,80],[15,65],[15,35]],"John Christian Fjellestad"],
  ["paraguas","Un paraguas","casa",[[70,50],[85,45],[55,55],[25,60],[45,65]],[[85,45],[70,50],[40,60],[55,55],[20,60]],"Zach Flanders"],
  ["vela","Una vela","casa",[[15,10],[65,10],[35,10],[10,25],[50,15]],[[30,15],[55,10],[45,20],[15,25],[75,20]],"firemedic58"],
  ["cepillo-de-dientes","Un cepillo de dientes","casa",[[10,90],[30,90],[20,80],[75,30],[50,90]],[[25,75],[75,25],[10,80],[60,30],[90,90]],"sunshinecity"],
  ["bombilla","Una bombilla","casa",[[90,75],[90,10],[90,55],[75,70],[80,45]],[[90,80],[90,10],[90,55],[75,75],[85,40]],"Ramunas Geciauskas"],
  ["tetera","Una tetera","casa",[[10,90],[20,10],[10,70],[10,25],[40,10]],[[35,10],[10,75],[15,90],[10,30],[25,20]],"cosmicsmudge"],
  ["hervidor-de-agua","Un hervidor de agua","casa",[[90,55],[80,45],[90,75],[80,65],[85,90]],[[90,65],[90,85],[85,50],[75,60],[80,75]],"summonedbyfells"],
  ["sarten","Una sartén","casa",[[35,15],[75,15],[55,15],[45,25],[60,70]],[[45,15],[70,15],[65,75],[50,30],[85,90]],"Arnold Gatilao"],
  ["cuchara","Una cuchara","casa",[[10,15],[30,55],[35,75],[45,90],[15,30]],[[60,90],[10,20],[20,30],[50,80],[70,80]],"prozacblues"],
  ["tenedor","Un tenedor","casa",[[80,45],[70,35],[90,35],[65,50],[90,55]],[[60,45],[75,50],[70,35],[85,40],[70,65]],"dimercaprol1"],
  ["rollo-de-papel-higienico","Un rollo de papel higiénico","casa",[[90,10],[10,90],[90,90],[10,70],[90,70]],[[60,10],[90,90],[10,90],[90,70],[10,70]],"J. Ott"],
  ["maquina-de-coser","Una máquina de coser","casa",[[75,55],[60,50],[90,60],[85,45],[70,40]],[[70,50],[85,55],[55,45],[60,60],[40,50]],"Lisa Yarost"],
  ["farol","Un farol","casa",[[50,15],[50,35],[50,55],[65,10],[50,75]],[[45,55],[45,30],[50,15],[90,25],[80,10]],"aimee.craze"],
  ["jarron","Un jarrón","casa",[[25,90],[10,10],[80,90],[90,10],[20,75]],[[35,85],[10,10],[90,15],[70,85],[15,25]],"Grupo Galatea"],
  ["llave-inglesa","Una llave inglesa","herramienta",[[55,90],[10,90],[35,90],[75,90],[45,80]],[[50,90],[35,85],[10,90],[85,45],[75,65]],"Mark"],
  ["escalera","Una escalera","herramienta",[[45,10],[45,30],[65,10],[15,10],[60,25]],[[55,30],[55,10],[70,25],[75,10],[60,50]],"Joel Penner"],
  ["regla","Una regla","oficina",[[10,75],[20,65],[30,55],[30,75],[15,90]],[[10,75],[35,55],[25,65],[45,45],[55,35]],"Mad House Photography"],
  ["calculadora","Una calculadora","oficina",[[10,55],[60,85],[60,35],[60,65],[90,55]],[[70,65],[65,85],[35,45],[65,30],[45,85]],"Michael Pedersen"],
  ["boligrafo","Un bolígrafo","oficina",[[70,25],[80,35],[55,20],[90,45],[35,10]],[[60,30],[20,10],[80,40],[40,20],[90,50]],"sonictk"],
  ["sobre","Un sobre","oficina",[[30,25],[75,80],[15,30],[75,25],[50,25]],[[45,45],[55,55],[10,90],[60,40],[40,60]],"Sinchen.Lin"],
  ["libro","Un libro","oficina",[[50,90],[65,80],[80,70],[30,90],[90,60]],[[35,90],[50,80],[70,70],[85,60],[30,60]],"Rafael Nepô"],
  ["telefono-movil","Un teléfono móvil","tecnologia",[[65,90],[45,90],[85,90],[55,80],[75,80]],[[80,90],[60,90],[35,90],[70,80],[50,80]],"@Daman"],
  ["camara-de-fotos","Una cámara de fotos","tecnologia",[[80,90],[70,80],[80,70],[60,90],[90,80]],[[85,80],[65,90],[75,70],[55,80],[85,60]],"Marc Lacoste"],
  ["auriculares","Unos auriculares","tecnologia",[[10,50],[55,80],[15,65],[45,90],[65,90]],[[50,80],[10,40],[60,70],[90,90],[20,50]],"Max"],
  ["raton-de-ordenador","Un ratón de ordenador","tecnologia",[[10,90],[90,10],[90,30],[70,10],[80,20]],[[90,25],[80,15],[10,90],[65,10],[10,70]],"Kate Haskell"],
  ["teclado-de-ordenador","Un teclado de ordenador","tecnologia",[[40,90],[10,90],[85,90],[30,80],[40,70]],[[25,90],[75,85],[55,85],[10,80],[90,80]],"Amir Yalon"],
  ["reloj","Un reloj","tecnologia",[[45,20],[60,25],[90,25],[55,10],[75,20]],[[40,35],[30,45],[50,20],[90,25],[20,55]],"MIKI Yoshihito"],
  ["microfono","Un micrófono","tecnologia",[[45,15],[55,25],[40,30],[60,10],[30,10]],[[50,30],[40,20],[55,15],[40,40],[65,25]],"Jeena Paradies"],
  ["portatil","Un portátil","tecnologia",[[50,20],[90,90],[15,70],[35,25],[65,15]],[[15,60],[30,55],[50,55],[75,90],[90,85]],"wizardjournal"],
  ["guitarra","Una guitarra","musica",[[10,10],[90,10],[10,30],[90,30],[20,20]],[[10,10],[90,20],[15,25],[70,10],[10,40]],"Larry Jacobsen"],
  ["violin","Un violín","musica",[[20,55],[25,40],[50,15],[35,50],[35,30]],[[25,85],[40,30],[25,45],[35,75],[50,20]],"Daniel Timm"],
  ["saxofon","Un saxofón","musica",[[10,20],[50,10],[80,10],[65,15],[75,25]],[[55,20],[65,30],[65,10],[80,25],[10,20]],"christina rutz"],
  ["piano","Un piano","musica",[[15,75],[30,80],[90,75],[45,75],[65,75]],[[85,80],[60,80],[35,85],[10,85],[15,65]],"adegie"],
  ["tambor","Un tambor","musica",[[50,10],[70,10],[30,10],[90,10],[10,10]],[[55,10],[35,10],[75,10],[15,10],[85,55]],"zeevveez"],
  ["acordeon","Un acordeón","musica",[[10,25],[15,40],[15,10],[10,55],[10,85]],[[10,90],[20,20],[15,35],[10,10],[65,90]],"Jitze Couperus"],
  ["flauta","Una flauta","musica",[[40,30],[90,55],[55,35],[30,40],[45,45]],[[30,35],[45,30],[55,40],[25,50],[40,45]],"Donald Judge"],
  ["arpa","Un arpa","musica",[[90,90],[90,70],[70,90],[80,80],[85,55]],[[80,90],[90,65],[85,50],[90,10],[60,90]],"Samuel Mann"],
  ["trombon","Un trombón","musica",[[85,85],[85,45],[70,90],[80,70],[50,70]],[[85,80],[40,80],[70,75],[25,75],[65,90]],"Andy Newcombe"],
  ["balon-de-futbol","Un balón de fútbol","ocio",[[55,35],[90,10],[45,25],[40,40],[55,60]],[[90,10],[60,20],[50,50],[45,15],[55,35]],"Joe Bar"],
  ["osito-de-peluche","Un osito de peluche","ocio",[[10,10],[65,10],[90,20],[30,10],[50,15]],[[90,30],[10,15],[80,20],[25,10],[45,10]],"Crystal"],
  ["bicicleta","Una bicicleta","ocio",[[70,10],[85,15],[75,25],[90,30],[60,20]],[[55,10],[75,15],[65,25],[80,30],[55,35]],"salamancaenbici.com"],
  ["gafas-de-sol","Unas gafas de sol","ocio",[[60,70],[35,60],[45,75],[20,55],[25,70]],[[50,65],[35,60],[45,50],[60,55],[60,75]],"Anil Chudasama"],
  ["dado","Un dado","ocio",[[80,20],[65,10],[90,30],[70,30],[90,10]],[[65,30],[75,20],[55,20],[75,40],[60,45]],"Jeff Turner"],
  ["globo-aerostatico","Un globo aerostático","ocio",[[10,90],[30,90],[10,70],[20,80],[70,90]],[[25,90],[15,80],[75,90],[10,65],[55,90]],"Martin Pettitt"],
  ["monopatin","Un monopatín","ocio",[[20,45],[30,55],[10,55],[35,40],[10,35]],[[30,50],[45,45],[70,70],[25,65],[20,40]],"Luiz Oliveiraa"],
  ["patines","Unos patines","ocio",[[40,25],[20,25],[60,25],[30,15],[30,35]],[[30,35],[50,20],[35,65],[45,40],[20,25]],"Samantha Marx"],
  ["balon-de-rugby","Un balón de rugby","ocio",[[90,10],[70,10],[80,20],[90,30],[50,10]],[[85,10],[90,25],[35,10],[65,10],[15,10]],"Niko Pettersen"],
  ["caracol","Un caracol","animal",[[10,35],[70,90],[55,60],[85,85],[25,40]],[[70,85],[55,90],[80,75],[15,35],[55,50]],"Randy Robertson"],
  ["mariposa","Una mariposa","animal",[[65,75],[10,40],[75,65],[50,80],[90,60]],[[75,65],[35,70],[10,30],[10,50],[20,60]],"JefferyRayCoffman"],
  ["mariquita","Una mariquita","animal",[[90,20],[70,30],[60,40],[85,35],[60,20]],[[90,20],[75,25],[85,35],[40,40],[30,60]],"Hamed Saber"],
  ["cebra","Una cebra","animal",[[55,90],[45,80],[30,85],[75,90],[65,80]],[[55,85],[40,75],[70,90],[10,85],[25,70]],"Spencer Wright"],
  ["buho","Un búho","animal",[[45,85],[55,70],[60,25],[60,45],[10,10]],[[55,70],[65,60],[45,90],[10,20],[65,25]],"Cesar Hugo STORERO"],
  ["erizo","Un erizo","animal",[[15,10],[35,10],[55,10],[75,10],[25,20]],[[10,25],[45,10],[25,20],[65,10],[90,10]],"Ben Tullis"],
  ["estrella-de-mar","Una estrella de mar","animal",[[75,40],[65,30],[85,50],[70,55],[85,30]],[[80,50],[85,65],[65,40],[65,20],[70,60]],"Alex Onkelix"],
  ["medusa","Una medusa","animal",[[15,10],[10,25],[35,10],[25,20],[70,10]],[[15,20],[30,10],[10,35],[50,10],[70,90]],"Goldie"],
  ["cangrejo","Un cangrejo","animal",[[10,80],[10,55],[20,90],[20,45],[20,65]],[[10,65],[15,80],[10,45],[55,75],[35,80]],"Cambodia4kids.org Beth Kanter"],
  ["pinguino","Un pingüino","animal",[[35,90],[15,90],[25,80],[40,75],[50,85]],[[35,90],[30,75],[15,80],[45,80],[65,65]],"Stefan W"],
  ["loro","Un loro","animal",[[15,10],[50,10],[10,25],[30,15],[45,25]],[[50,30],[25,10],[55,15],[25,30],[45,45]],"Mike LaChance"],
  ["rana","Una rana","animal",[[40,35],[10,40],[30,45],[45,50],[15,55]],[[20,35],[35,30],[10,45],[75,40],[45,40]],"mistagrrr"],
  ["lagarto","Un lagarto","animal",[[90,70],[90,50],[90,90],[85,35],[80,80]],[[90,50],[90,90],[75,85],[80,40],[90,70]],"&#x27;villian"],
  ["arana","Una araña","animal",[[60,90],[45,85],[45,45],[70,45],[30,90]],[[50,15],[50,80],[55,45],[65,90],[65,20]],"Jason Scragz"],
  ["oruga","Una oruga","animal",[[35,70],[20,75],[50,65],[60,55],[40,55]],[[30,75],[65,55],[40,65],[75,45],[55,70]],"Sam Bald"],
  ["rosa","Una rosa","planta",[[65,50],[60,35],[70,65],[50,45],[75,40]],[[65,45],[55,35],[70,60],[55,55],[70,30]],"Scott Wylie"],
  ["arbol-de-navidad","Un árbol de Navidad","planta",[[35,10],[25,20],[45,20],[35,30],[15,10]],[[45,10],[20,30],[35,20],[25,10],[40,35]],"amanderson2"],
  ["lirio","Un lirio","planta",[[90,90],[90,70],[70,90],[90,25],[80,80]],[[80,90],[90,80],[90,20],[85,50],[50,90]],"lady_lbrty"],
].map(([file, name, cat, easy, hard, author]) => ({ file, name, cat, easy, hard, author }));

// familias para las opciones fáciles: fruta, verdura y comida se mezclan entre sí; planta va con animal
const CAT = { fruta: 'comida', verdura: 'comida', comida: 'comida', planta: 'naturaleza', animal: 'naturaleza' };
const family = (o) => CAT[o.cat] || o.cat;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function objGen(used, level = 'basic') {
  const adv = level === 'advanced';
  const items = OBJECTS.map((o) => ({ ...o, id: 'obj:' + level + ':' + o.file }));
  const o = pickUnused(items, used);
  const z = adv ? 4 : 2.5;
  const [ox, oy] = pick(adv ? o.hard : o.easy);
  // avanzado: las tres opciones falsas son de la misma categoría (o familia si no hay bastantes); fácil: una parecida y dos de otras
  const sameCat = shuffle(OBJECTS.filter((x) => x.file !== o.file && x.cat === o.cat));
  const sameFam = shuffle(OBJECTS.filter((x) => x.file !== o.file && x.cat !== o.cat && family(x) === family(o)));
  const others = shuffle(OBJECTS.filter((x) => family(x) !== family(o)));
  const wrong = (adv ? [...sameCat, ...sameFam, ...others] : [...shuffle([...sameCat, ...sameFam]).slice(0, 1), ...others])
    .slice(0, 3).map((x) => x.name);
  const { options, correctIndex } = makeOptions(o.name, wrong);
  return {
    text: `<span class="xl-tag">Zoom ×${String(z).replace('.', ',')}</span> ¿Qué objeto es?`
      + `<span class="q-zoom"><img src="/fotos/${o.file}.jpg" alt="" style="transform:scale(${z});transform-origin:${ox}% ${oy}%"></span>`,
    options, correctIndex, formula: o.name,
    steps: `<img class="obj-full" src="/fotos/${o.file}.jpg" alt=""><span class="obj-credit">Foto: ${esc(o.author)} · CC BY 2.0</span>`,
  };
}
objGen.leveled = true;
module.exports = objGen;
