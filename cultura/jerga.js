// Cultura general · Jerga de generaciones
// Palabras de padres y abuelos frente a las de ahora: qué significan y cómo se dicen en cada época.
const { bankGen } = require('../bank-utils');

const QUE = (w, epoca) => `¿Qué significa «${w}»?${epoca === 'Hoy' ? '' : ` <small>(${epoca.toLowerCase()})</small>`}`;
const HOY = (w) => `Tu abuelo o tu abuela dice «${w}». ¿Cómo lo diría alguien de tu edad?`;
const ANTES = (w) => `Alguien de tu edad dice «${w}». ¿Cómo lo decían tus padres en los 80 y 90?`;

module.exports = bankGen('jer', [
  // ---- Fácil ----
  ['b', 'De ahora', QUE('crush', 'Hoy'), 'La persona que te gusta', ['Un golpe fuerte', 'Un refresco', 'Una pelea en redes'], 'Viene del inglés «to have a crush on someone» (estar colado por alguien).'],
  ['b', 'De ahora', QUE('cringe', 'Hoy'), 'Vergüenza ajena', ['Miedo', 'Un baile', 'Mucho frío'], 'Viene del inglés «to cringe», encogerse de vergüenza.'],
  ['b', 'De ahora', QUE('stalkear', 'Hoy'), 'Cotillear a fondo el perfil de alguien en redes', ['Bloquear a alguien', 'Hacer una foto', 'Subir una historia'], 'Viene del inglés «to stalk», acechar.'],
  ['b', 'De ahora', QUE('ghosting', 'Hoy'), 'Dejar de contestar a alguien de repente y sin explicación', ['Disfrazarse de fantasma', 'Ver una película de miedo', 'Borrar todas las fotos'], 'De «ghost», fantasma: la persona «desaparece».'],
  ['b', 'De ahora', QUE('red flag', 'Hoy'), 'Señal de alarma en una persona o una relación', ['Una bandera de un equipo', 'Un semáforo en rojo', 'Una prenda de moda'], 'Por ejemplo: «que te mire el móvil es una red flag». Lo contrario es una «green flag».'],
  ['b', 'De ahora', QUE('salseo', 'Hoy'), 'Cotilleo, chismes', ['Bailar salsa', 'Echar mucha salsa a la comida', 'Una fiesta'], 'De «salsa»: lo que le da sabor a la conversación.'],
  ['b', 'De ahora', QUE('random', 'Hoy'), 'Al azar, sin venir a cuento', ['Muy rápido', 'Aburrido', 'De mucha calidad'], 'Por ejemplo: «me escribió un random» (un desconocido cualquiera).'],
  ['b', 'De ahora', QUE('me renta', 'Hoy'), 'Me compensa, vale la pena', ['Pago el alquiler', 'Me cansa', 'Me lo presta alguien'], 'Por ejemplo: «no me renta ir si llueve».'],
  ['b', 'De ahora', QUE('shippear', 'Hoy'), 'Desear que dos personas (o personajes) sean pareja', ['Enviar un paquete', 'Viajar en barco', 'Discutir'], 'Viene de «relationship» (relación).'],
  ['b', 'De ahora', QUE('boomer', 'Hoy'), 'Persona mayor con ideas anticuadas', ['Un altavoz potente', 'Un videojuego', 'Un deportista'], 'Viene de los «baby boomers», los nacidos tras la Segunda Guerra Mundial, entre 1946 y 1964.'],
  ['b', 'De antes', QUE('guateque', 'Años 60'), 'Una fiesta en casa con música y baile', ['Un tipo de sombrero', 'Un coche pequeño', 'Un plato típico'], 'En los 60 se organizaban en casa, con tocadiscos y refrescos.'],
  ['b', 'De antes', QUE('chachi', 'Años 70-80'), 'Estupendo, muy bueno', ['Un perro pequeño', 'Persona tacaña', 'Un tipo de té'], 'Por ejemplo: «¡qué chachi!». También se decía «chachi piruli».'],
  ['b', 'De antes', QUE('dabuten', 'Años 80'), 'Estupendo, genial', ['Muy aburrido', 'Persona torpe', 'Un tipo de música'], 'También se decía «dabuti»: «¡Lo pasamos dabuten!».'],
  ['b', 'De antes', QUE('carroza', 'Años 80'), 'Persona mayor o con ideas anticuadas', ['Un coche de caballos', 'Persona muy rica', 'Una fiesta de disfraces'], 'Es el «boomer» de los años 80.'],
  ['b', 'De antes', QUE('buga', 'Años 80-90'), 'Coche', ['Fiesta', 'Dinero', 'Amigo'], 'Por ejemplo: «vaya buga se ha comprado».'],
  ['b', 'De antes', QUE('pelas', 'Años 80-90'), 'Dinero (pesetas)', ['Peleas', 'Zapatillas', 'Patatas'], 'La peseta fue la moneda de España hasta 2002.'],
  ['b', 'De antes', QUE('estar sin blanca', 'Expresión antigua'), 'No tener dinero', ['Estar sin ropa limpia', 'Estar enfermo', 'No tener pareja'], 'La «blanca» era una moneda antigua de muy poco valor.'],
  ['b', 'De antes', QUE('hortera', 'Años 70-80'), 'De mal gusto, chabacano', ['Muy elegante', 'Que trabaja en una huerta', 'Muy listo'], 'Hoy se sigue usando mucho, por ejemplo para la ropa.'],
  ['b', 'De antes', QUE('flipar', 'Años 80'), 'Asombrarse muchísimo', ['Dar volteretas', 'Enfadarse', 'Dormirse'], 'Viene del inglés «to flip». Hoy se sigue diciendo: «¡flipo!».'],
  ['b', 'Traducción', HOY('fardar'), 'Flexear', ['Stalkear', 'Shippear', 'Funar'], '«Fardar» y «flexear» significan lo mismo: presumir.'],
  ['b', 'Traducción', HOY('carroza'), 'Boomer', ['Random', 'Crush', 'NPC'], 'Las dos se usan para hablar de alguien mayor o anticuado.'],
  ['b', 'Traducción', HOY('cotilleo'), 'Salseo', ['Living', 'Cringe', 'Red flag'], 'Cotilleo, chismorreo… y ahora salseo.'],
  ['b', 'Traducción', HOY('qué vergüenza ajena'), 'Qué cringe', ['Qué living', 'Qué basado', 'Qué random'], '«Cringe» viene del inglés y significa encogerse de vergüenza.'],
  ['b', 'Traducción', ANTES('bro'), 'Tronco', ['Pibón', 'Carroza', 'Buga'], '«¿Qué pasa, tronco?» era el «¿qué pasa, bro?» de los 80 y 90. También se decía «colega».'],
  ['b', 'Traducción', ANTES('mi crush'), 'Mi amor platónico', ['Mi carroza', 'Mi buga', 'Mi tronco'], 'También se decía «el chico o la chica que me mola».'],
  // ---- Avanzado ----
  ['a', 'De ahora', QUE('funar', 'Hoy'), 'Criticar o «cancelar» públicamente a alguien en redes', ['Fumar a escondidas', 'Hacer una broma', 'Ganar una partida'], 'Viene de Chile, donde «funa» era una protesta pública contra alguien.'],
  ['a', 'De ahora', QUE('basado', 'Hoy'), 'Que defiende su opinión sin importarle lo que piensen los demás', ['Que se basa en hechos reales', 'Que está muy cansado', 'Que es muy bajito'], 'Por ejemplo: «esa opinión es muy basada».'],
  ['a', 'De ahora', QUE('living', 'Hoy'), 'Disfrutando muchísimo de algo', ['El salón de casa', 'Viviendo solo', 'Muy aburrido'], 'Por ejemplo: «estoy living con este concierto».'],
  ['a', 'De ahora', QUE('NPC', 'Hoy'), 'Persona que actúa sin pensar, como un personaje secundario de videojuego', ['Una persona muy famosa', 'Un nivel secreto', 'Un tipo de móvil'], 'Viene de «non-player character», los personajes que no controla ningún jugador.'],
  ['a', 'De ahora', QUE('POV', 'Hoy'), 'Punto de vista: la escena se ve como si fueras tú', ['Por otro vídeo', 'Poco valor', 'Un programa de televisión'], 'Del inglés «point of view». Muy usado en TikTok.'],
  ['a', 'De ahora', QUE('mamadísimo', 'Hoy'), 'Muy musculoso', ['Muy cansado', 'Muy mimado', 'Muy borracho'], 'Se dice de alguien que va mucho al gimnasio.'],
  ['a', 'De ahora', QUE('ick', 'Hoy'), 'Algo que de repente te quita las ganas de estar con alguien', ['Un estornudo', 'Un insecto', 'Un error al escribir'], 'Por ejemplo: «me dio un ick cuando trató mal al camarero».'],
  ['a', 'De ahora', QUE('está god', 'Hoy'), 'Está buenísimo, es lo mejor', ['Es religioso', 'Es muy caro', 'Está roto'], 'De «God» (Dios) en inglés.'],
  ['a', 'De ahora', QUE('sus', 'Hoy'), 'Sospechoso', ['Suspenso', 'Sustituto', 'Susurro'], 'Abreviatura de «suspicious» (sospechoso). Se hizo famosa con el juego «Among Us».'],
  ['a', 'De antes', QUE('fetén', 'Años 50-60'), 'Estupendo, auténtico', ['Una fiesta', 'Un perfume', 'Un baile'], 'Por ejemplo: «una chica fetén».'],
  ['a', 'De antes', QUE('pollo pera', 'Principios del siglo XX'), 'Joven presumido y elegante', ['Un plato de cocina', 'Persona muy delgada', 'Un niño mimado'], 'Era el «pijo» de la época de los bisabuelos.'],
  ['a', 'De antes', QUE('keli', 'Años 80'), 'Casa', ['Coche', 'Bar', 'Novio'], 'Por ejemplo: «vente a mi keli».'],
  ['a', 'De antes', QUE('chupa', 'Años 80'), 'Cazadora, chaqueta', ['Un caramelo', 'Una bebida', 'Una gorra'], 'Sobre todo la «chupa de cuero».'],
  ['a', 'De antes', QUE('no comerse un rosco', 'Años 80-90'), 'No conseguir ligar', ['No tener hambre', 'No tener dinero', 'Suspender un examen'], 'El rosco tiene forma de cero.'],
  ['a', 'De antes', QUE('ser un pasota', 'Años 80'), 'Pasar de todo, no interesarse por nada', ['Ser muy deportista', 'Comer mucha pasta', 'Saltarse las normas de tráfico'], 'Fue muy usada en la Transición y la Movida.'],
  ['a', 'De antes', QUE('estar en la onda', 'Años 70-80'), 'Estar al día de lo que se lleva', ['Estar en la playa', 'Escuchar la radio', 'Estar mareado'], 'Lo contrario era «estar fuera de onda».'],
  ['a', 'De antes', QUE('dar el cante', 'Años 80-90'), 'Llamar la atención o hacer el ridículo', ['Cantar en público', 'Chivarse', 'Dar un concierto'], 'Por ejemplo: «con ese disfraz vas a dar el cante».'],
  ['a', 'De antes', QUE('talego', 'Años 80-90'), 'Billete de 1.000 pesetas', ['Una mochila', 'Un tipo de bocadillo', 'Un coche viejo'], 'También significaba «cárcel», en lenguaje de la calle.'],
  ['a', 'Traducción', ANTES('me renta'), 'Me compensa', ['Me raya', 'Me mola', 'Me flipa'], '«Rentar» significa en el diccionario producir beneficio. Los jóvenes lo usan como «merecer la pena».'],
  ['a', 'Traducción', ANTES('está god'), 'Es la leche', ['Es un muermo', 'Es un rollo', 'Es la ruina'], 'Las dos expresiones sirven para decir que algo es buenísimo.'],
  ['a', 'Traducción', ANTES('NPC'), 'Un borrego', ['Un tronco', 'Un pibón', 'Un carroza'], 'Las dos se usan para alguien que hace lo que hacen todos sin pensar.'],
  ['a', 'Traducción', HOY('estar tranquilo, sin agobios'), 'Estar chill', ['Estar sus', 'Estar cringe', 'Estar basado'], '«Chill» viene del inglés «to chill out», relajarse. En los 80 se decía «estar de buen rollo».'],
  ['a', 'Traducción', HOY('tener mala leche'), 'Ser tóxico', ['Ser basado', 'Ser random', 'Estar living'], 'Cada generación tiene su forma de decir que alguien tiene mal fondo.'],
  ['a', 'Traducción', HOY('un aguafiestas'), 'Un hater', ['Un crush', 'Un bro', 'Un NPC'], 'Los dos critican lo que a los demás les gusta. Un «hater» es quien critica todo, sobre todo en redes.'],
  ['a', 'Traducción', HOY('mola mazo'), 'Está god', ['Es cringe', 'Es sus', 'Es random'], '«Mola mazo» (gusta mucho) era de los 90. «Mazo» significa «mucho».'],
]);
