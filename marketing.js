// Bloque "Comunicación y Marketing".
const { bankGen, classifyGen } = require('./bank-utils');

// ---------------------------------------------------------------------
// Teoría: comunicación, documentos y marketing
// ---------------------------------------------------------------------
const theory = bankGen('mk', [
  // ---- Comunicación (fácil) ----
  ['b', 'Comunicación', '¿Cómo se llama quien elabora y envía el mensaje?', 'Emisor', ['Receptor', 'Canal', 'Código'], 'Los elementos de la comunicación son emisor, receptor, mensaje, canal, código, contexto, ruido y retroalimentación.'],
  ['b', 'Comunicación', '¿Qué es el canal en un proceso de comunicación?', 'El medio por el que se transmite el mensaje', ['La persona que recibe el mensaje', 'El sistema de signos que se utiliza', 'La respuesta del receptor'], 'Por ejemplo: el aire en una conversación, el teléfono o el correo electrónico.'],
  ['b', 'Comunicación', '¿Qué es el código?', 'El sistema de signos y reglas que comparten emisor y receptor', ['El medio físico por el que viaja el mensaje', 'La respuesta del receptor', 'Las interferencias que dificultan la comunicación'], 'Por ejemplo, el idioma: si emisor y receptor no comparten el código, no hay comunicación.'],
  ['b', 'Comunicación', '¿Cómo se llama la respuesta del receptor que permite al emisor saber si el mensaje se ha entendido?', 'Retroalimentación (feedback)', ['Ruido', 'Contexto', 'Canal'], 'La retroalimentación convierte la comunicación en bidireccional.'],
  ['b', 'Comunicación', '¿Qué es el ruido en la comunicación?', 'Cualquier interferencia que dificulta que el mensaje llegue correctamente', ['Solo el sonido ambiente', 'El tono de voz del emisor', 'El mensaje escrito'], 'Puede ser físico (un sonido), técnico (mala cobertura) o semántico (palabras que el receptor no entiende).'],
  ['b', 'Comunicación', '¿Qué tipo de comunicación interna va de la dirección hacia los empleados?', 'Descendente', ['Ascendente', 'Horizontal', 'Informal'], 'La ascendente va de los empleados a la dirección y la horizontal se da entre personas del mismo nivel.'],
  ['b', 'Comunicación', '¿Qué tipo de comunicación interna se da entre trabajadores del mismo nivel jerárquico?', 'Horizontal', ['Descendente', 'Ascendente', 'Externa'], 'Sirve para coordinar el trabajo entre departamentos o compañeros.'],
  ['b', 'Comunicación', '¿Qué es la escucha activa?', 'Escuchar con atención y mostrar al otro que se le entiende (asentir, no interrumpir, resumir lo que dice)', ['Hablar más que el interlocutor', 'Escuchar mientras se hace otra tarea', 'Interrumpir para corregir los errores'], 'Es una de las habilidades más importantes en la atención al cliente.'],
  ['b', 'Comunicación', '¿Qué tipo de comunicación transmitimos con los gestos, la postura y la mirada?', 'Comunicación no verbal', ['Comunicación verbal oral', 'Comunicación verbal escrita', 'Comunicación descendente'], 'La comunicación no verbal acompaña, refuerza o contradice lo que decimos con palabras.'],
  // ---- Comunicación (avanzado) ----
  ['a', 'Comunicación', '¿Qué estudia la proxémica?', 'El uso del espacio y las distancias entre las personas al comunicarse', ['Los gestos y movimientos del cuerpo', 'El tono y el volumen de la voz', 'El uso del tiempo'], 'La kinésica estudia los gestos y la paralingüística, los aspectos de la voz.'],
  ['a', 'Comunicación', '¿Qué estudia la kinésica?', 'Los gestos, las posturas y los movimientos del cuerpo', ['Las distancias entre las personas', 'El tono, el ritmo y el volumen de la voz', 'La ortografía de los escritos'], 'Por ejemplo: cruzar los brazos, asentir o la expresión de la cara.'],
  ['a', 'Comunicación', '¿Qué estudia la paralingüística?', 'Los aspectos de la voz que acompañan a las palabras: tono, volumen, ritmo, silencios', ['Los gestos de las manos', 'La distancia entre los interlocutores', 'El significado de las palabras'], 'Una misma frase puede transmitir cosas distintas según el tono con que se diga.'],
  ['a', 'Comunicación', 'Según E. T. Hall, ¿qué distancia es la habitual en las relaciones profesionales con clientes o desconocidos (distancia social)?', 'Entre 1,2 y 3,6 metros aproximadamente', ['Menos de 45 centímetros', 'Entre 45 y 120 centímetros', 'Más de 7 metros'], 'Íntima: hasta 45 cm · personal: 45-120 cm · social: 1,2-3,6 m · pública: más de 3,6 m.'],
  ['a', 'Comunicación', 'Los rumores que circulan entre los empleados son un ejemplo de…', 'Comunicación informal', ['Comunicación formal descendente', 'Comunicación externa', 'Comunicación escrita oficial'], 'La comunicación informal surge espontáneamente al margen de los canales establecidos por la empresa.'],
  ['a', 'Comunicación', 'Un cliente dice «muy bien» pero cruza los brazos y frunce el ceño. ¿Qué suele ser más fiable?', 'El mensaje no verbal', ['El mensaje verbal', 'Ambos por igual', 'Ninguno de los dos'], 'Cuando lo verbal y lo no verbal se contradicen, solemos dar más credibilidad a lo no verbal.'],
  ['a', 'Comunicación', 'En un correo electrónico, ¿para qué sirve el campo CCO?', 'Para enviar copia a destinatarios que el resto no puede ver', ['Para enviar copia visible a todos', 'Para indicar el asunto', 'Para adjuntar archivos'], 'CC envía copia visible; CCO (copia oculta) protege las direcciones de los destinatarios.'],
  // ---- Documentos (fácil) ----
  ['b', 'Documentos', '¿Qué documento se usa para enviar el mismo mensaje a muchos destinatarios a la vez?', 'Circular', ['Acta', 'Certificado', 'Instancia'], 'La circular comunica la misma información a varias personas (clientes, empleados, proveedores…).'],
  ['b', 'Documentos', '¿Qué documento recoge lo tratado y los acuerdos adoptados en una reunión?', 'Acta', ['Convocatoria', 'Circular', 'Saluda'], 'El acta la redacta el secretario de la reunión y suele firmarla también el presidente.'],
  ['b', 'Documentos', '¿Qué documento cita a los participantes de una reunión indicando lugar, fecha, hora y orden del día?', 'Convocatoria', ['Acta', 'Informe', 'Certificado'], 'El orden del día es la lista de asuntos que se tratarán.'],
  ['b', 'Documentos', '¿Qué documento acredita oficialmente un hecho (por ejemplo, que alguien trabaja en la empresa)?', 'Certificado', ['Circular', 'Saluda', 'Nota interior'], 'Lo firma una persona autorizada que da fe de lo que se certifica.'],
  ['b', 'Documentos', '¿Qué documento interno, breve, se usa para comunicarse entre departamentos de una misma empresa?', 'Nota interior (memorando)', ['Carta comercial', 'Oficio', 'Instancia'], 'Es un escrito sencillo y directo para la comunicación interna.'],
  ['b', 'Documentos', '¿Qué escrito dirige un ciudadano a la Administración pública para pedir algo?', 'Instancia o solicitud', ['Oficio', 'Circular', 'Saluda'], 'Tiene una estructura fija: datos del solicitante, exposición (expone), petición (solicita), lugar, fecha, firma y destinatario.'],
  // ---- Documentos (avanzado) ----
  ['a', 'Documentos', '¿Qué documento protocolario y breve se redacta en tercera persona y no lleva saludo ni despedida, por ejemplo para felicitar o agradecer?', 'Saluda', ['Circular', 'Oficio', 'Memorando'], 'Comienza con el cargo de quien lo envía y la palabra SALUDA.'],
  ['a', 'Documentos', '¿Qué documento usan las Administraciones públicas para comunicarse entre sí o con particulares sobre asuntos oficiales?', 'Oficio', ['Instancia', 'Saluda', 'Circular'], 'La instancia, en cambio, la dirige el ciudadano a la Administración.'],
  ['a', 'Documentos', '¿Qué servicio postal permite probar ante un juez el contenido de una comunicación y la fecha en que se entregó?', 'Burofax con certificación de contenido y acuse de recibo', ['Carta ordinaria', 'Correo electrónico sin acuse', 'Nota interior'], 'Por eso se usa para reclamaciones, requerimientos de pago o comunicaciones de despido.'],
  ['a', 'Documentos', 'En una carta comercial, ¿qué significa «S/Ref.»?', 'Su referencia (la referencia del destinatario)', ['Sin referencia', 'Según referencia', 'Señor referente'], '«N/Ref.» es nuestra referencia, la del remitente.'],
  ['a', 'Documentos', 'En una carta comercial, ¿qué es la antefirma?', 'El nombre y el cargo de quien firma, que se escriben junto a la firma', ['La despedida de la carta', 'El saludo inicial', 'Los documentos que se adjuntan'], 'Después de la firma pueden ir los anexos o la indicación de copias.'],
  ['a', 'Documentos', '¿Qué documento expone hechos o datos sobre un asunto y suele terminar con conclusiones o propuestas?', 'Informe', ['Acta', 'Saluda', 'Convocatoria'], 'Puede ser expositivo, interpretativo o con recomendaciones.'],
  // ---- Marketing (fácil) ----
  ['b', 'Marketing', '¿Cuáles son las cuatro variables del marketing mix (las 4 P)?', 'Producto, precio, distribución y promoción (comunicación)', ['Producto, publicidad, personal y precio', 'Plan, presupuesto, plazo y personal', 'Proveedores, precio, plantilla y producción'], 'En inglés: Product, Price, Place y Promotion.'],
  ['b', 'Marketing', 'En un análisis DAFO, ¿qué factores son internos de la empresa?', 'Debilidades y fortalezas', ['Amenazas y oportunidades', 'Debilidades y amenazas', 'Fortalezas y oportunidades'], 'Las amenazas y oportunidades vienen del entorno (análisis externo).'],
  ['b', 'Marketing', '¿Qué es segmentar el mercado?', 'Dividirlo en grupos de consumidores con características y necesidades parecidas', ['Bajar los precios por zonas', 'Vender en varios países', 'Repartir el producto entre distribuidores'], 'Después se elige a qué segmento o segmentos dirigirse (público objetivo o target).'],
  ['b', 'Marketing', '¿En qué fase del ciclo de vida del producto las ventas alcanzan su máximo y se estabilizan?', 'Madurez', ['Introducción', 'Crecimiento', 'Declive'], 'Las fases son: introducción, crecimiento, madurez y declive.'],
  ['b', 'Marketing', '¿Cómo se llama el grupo de consumidores al que una empresa dirige su producto?', 'Público objetivo (target)', ['Competencia', 'Canal de distribución', 'Proveedores'], 'Conocer bien al público objetivo permite adaptar el producto, el precio y la comunicación.'],
  // ---- Marketing (avanzado) ----
  ['a', 'Marketing', 'En la matriz BCG, ¿cómo se llama un producto con alta cuota de mercado en un mercado de bajo crecimiento?', 'Vaca (vaca lechera)', ['Estrella', 'Interrogante', 'Perro'], 'Genera mucho dinero con poca inversión. Estrella: alta cuota y alto crecimiento; interrogante: baja cuota y alto crecimiento; perro: baja cuota y bajo crecimiento.'],
  ['a', 'Marketing', 'En la matriz BCG, ¿cómo se llama un producto con baja cuota de mercado en un mercado de alto crecimiento?', 'Interrogante (incógnita)', ['Vaca', 'Estrella', 'Perro'], 'Necesita inversión y no se sabe si llegará a ser estrella o acabará como perro.'],
  ['a', 'Marketing', '¿En qué consiste una estrategia de precios de penetración?', 'En lanzar el producto a un precio bajo para conseguir cuota de mercado rápidamente', ['En lanzar el producto a un precio alto para un público dispuesto a pagarlo', 'En fijar el mismo precio que la competencia', 'En subir el precio cada año'], 'La estrategia contraria es el descremado: precio alto al principio que luego se va reduciendo.'],
  ['a', 'Marketing', '¿Qué es un precio psicológico como 9,99 €?', 'Un precio que se percibe como más bajo de lo que es, porque no llega a la cifra redonda', ['Un precio fijado por ley', 'Un precio que incluye el IVA', 'Un precio solo para clientes fidelizados'], 'Se apoya en cómo percibe el consumidor las cifras.'],
  ['a', 'Marketing', '¿Qué es el posicionamiento de un producto?', 'El lugar que ocupa en la mente de los consumidores en comparación con la competencia', ['Su colocación en la estantería de la tienda', 'Su cuota de mercado', 'El puesto que ocupa en una lista de ventas'], 'Se trabaja con la comunicación y con el resto de variables del marketing mix.'],
  ['a', 'Marketing', '¿Qué es el merchandising?', 'El conjunto de técnicas para estimular la compra en el punto de venta', ['La venta por catálogo', 'La publicidad en televisión', 'El estudio de mercado'], 'Incluye la colocación del producto, la decoración, la iluminación, los expositores…'],
  ['a', 'Marketing', 'Un canal de distribución con un único intermediario (fabricante → minorista → consumidor) es un canal…', 'Corto', ['Directo', 'Largo', 'Exclusivo'], 'Directo: sin intermediarios. Largo: con mayorista y minorista.'],
  ['a', 'Marketing', 'Una empresa usa datos del INE y estudios sectoriales ya publicados. ¿Qué tipo de fuentes de información utiliza?', 'Fuentes secundarias', ['Fuentes primarias', 'Fuentes internas confidenciales', 'Fuentes experimentales'], 'Las fuentes primarias son los datos que obtiene la propia empresa para su estudio (encuestas, entrevistas, observación).'],
  ['a', 'Marketing', '¿Qué significa CAME, el análisis que se hace tras un DAFO?', 'Corregir debilidades, Afrontar amenazas, Mantener fortalezas y Explotar oportunidades', ['Calcular, Analizar, Medir y Evaluar', 'Comprar, Almacenar, Mover y Entregar', 'Captar, Atender, Mantener y Escuchar'], 'Convierte el diagnóstico del DAFO en estrategias.'],
  ['a', 'Marketing', '¿Qué herramienta de comunicación busca crear una imagen favorable de la empresa mediante patrocinios, eventos o notas de prensa, sin pagar por un espacio publicitario?', 'Relaciones públicas', ['Publicidad', 'Promoción de ventas', 'Marketing directo'], 'La publicidad sí paga por aparecer en un medio; la promoción de ventas ofrece incentivos a corto plazo (descuentos, 2x1…).'],
]);

// ---------------------------------------------------------------------
// DAFO
// ---------------------------------------------------------------------
const DAFO = {
  F: { label: 'Fortaleza', why: 'Es un factor interno y positivo de la empresa.' },
  D: { label: 'Debilidad', why: 'Es un factor interno y negativo de la empresa.' },
  O: { label: 'Oportunidad', why: 'Es un factor externo (del entorno) que puede favorecer a la empresa.' },
  A: { label: 'Amenaza', why: 'Es un factor externo (del entorno) que puede perjudicar a la empresa.' },
};
const dafoCase = classifyGen('mk-dafo', {
  tag: 'DAFO', question: '¿Qué es en el análisis DAFO de una academia de idiomas?', cats: DAFO, order: ['F', 'D', 'O', 'A'],
  rows: [
    ['b', 'F', 'Su profesorado es nativo y está muy bien valorado por los alumnos.'],
    ['b', 'F', 'Tiene una marca muy conocida en la ciudad.'],
    ['b', 'D', 'Sus instalaciones son antiguas y necesitan reformas.'],
    ['b', 'D', 'No tiene página web ni presencia en redes sociales.'],
    ['b', 'O', 'Aumenta la demanda de cursos de inglés para conseguir empleo.'],
    ['b', 'O', 'El ayuntamiento ofrece subvenciones para la formación en idiomas.'],
    ['b', 'A', 'Abre cerca una academia de una gran cadena con precios más bajos.'],
    ['b', 'A', 'Proliferan las aplicaciones gratuitas para aprender idiomas.'],
    ['a', 'F', 'Dispone de un sistema propio de reservas online que sus competidores no tienen.', 'Es un recurso propio que la diferencia de la competencia: fortaleza (interna y positiva).'],
    ['a', 'D', 'Depende de un único profesor para impartir los cursos de alemán.', 'Es una limitación propia de la empresa: debilidad (interna y negativa).'],
    ['a', 'D', 'Tiene una alta rotación de profesorado, que cambia cada curso.', 'Es un problema interno de la organización: debilidad.'],
    ['a', 'O', 'Se aprueba una ley que exige acreditar un nivel B2 de inglés para acceder a muchos empleos públicos.', 'Es un cambio del entorno que aumenta la demanda: oportunidad (externa y positiva).'],
    ['a', 'O', 'Llegan a la ciudad varias empresas internacionales que necesitan formar a sus empleados.', 'Es un cambio del entorno que favorece a la academia: oportunidad.'],
    ['a', 'A', 'Sube el precio de los alquileres de locales en el centro de la ciudad.', 'Es un factor externo que perjudica a la empresa: amenaza.'],
    ['a', 'A', 'Baja la natalidad y cada año hay menos niños en edad escolar en la zona.', 'Es un cambio demográfico del entorno que reduce su mercado: amenaza.'],
  ],
});

// ---------------------------------------------------------------------
// Marketing mix
// ---------------------------------------------------------------------
const MIX = {
  PROD: { label: 'Producto', why: 'Afecta a lo que se vende: diseño, calidad, envase, marca, gama, servicios añadidos…' },
  PREC: { label: 'Precio', why: 'Afecta a lo que paga el cliente: precio, descuentos, formas de pago…' },
  DIST: { label: 'Distribución', why: 'Afecta a cómo y dónde llega el producto al cliente: canales, puntos de venta, logística…' },
  PROM: { label: 'Promoción (comunicación)', why: 'Afecta a cómo se da a conocer el producto: publicidad, redes sociales, promociones, relaciones públicas…' },
};
const mixCase = classifyGen('mk-mix', {
  tag: 'Marketing mix', question: '¿A qué variable del marketing mix corresponde esta decisión?', cats: MIX, order: ['PROD', 'PREC', 'DIST', 'PROM'],
  rows: [
    ['b', 'PROD', 'Una marca de zumos lanza un nuevo sabor de mango.'],
    ['b', 'PROD', 'Una empresa cambia el envase de su champú por uno reciclable.'],
    ['b', 'PREC', 'Una cafetería sube el precio del café de 1,40 € a 1,60 €.'],
    ['b', 'PREC', 'Una tienda permite pagar en tres plazos sin intereses.'],
    ['b', 'DIST', 'Una panadería empieza a vender también a través de su tienda online.'],
    ['b', 'DIST', 'Una marca de bebidas llega a un acuerdo para vender en una cadena de supermercados.'],
    ['b', 'PROM', 'Un gimnasio publica anuncios en Instagram.'],
    ['b', 'PROM', 'Una empresa patrocina al equipo de baloncesto de su ciudad.'],
    ['a', 'PROD', 'Un fabricante de móviles amplía la garantía de 2 a 3 años.', 'La garantía es un servicio añadido que forma parte del producto.'],
    ['a', 'PROD', 'Una empresa de yogures crea una segunda marca más económica.', 'La marca y la gama de productos son decisiones de producto.'],
    ['a', 'PREC', 'Una compañía de software lanza su aplicación con un precio bajo para conseguir clientes rápidamente.', 'Es una estrategia de precios de penetración.'],
    ['a', 'PREC', 'Un hotel cobra más en agosto que en noviembre.', 'Es una estrategia de precios diferenciados según la temporada.'],
    ['a', 'DIST', 'Una marca de lujo decide vender solo en sus propias tiendas, sin intermediarios.', 'Elegir un canal directo y exclusivo es una decisión de distribución.'],
    ['a', 'DIST', 'Una empresa abre un nuevo almacén para reducir los plazos de entrega.', 'La logística forma parte de la distribución.'],
    ['a', 'PROM', 'Una marca regala una muestra de su nueva crema con cada compra.', 'Es una acción de promoción de ventas, dentro de la comunicación.'],
    ['a', 'PROM', 'Una empresa envía una nota de prensa a los periódicos locales sobre su 25 aniversario.', 'Es una acción de relaciones públicas, dentro de la comunicación.'],
  ],
});

// ---------------------------------------------------------------------
// Comunicación verbal y no verbal
// ---------------------------------------------------------------------
const NV = {
  VERB: { label: 'Comunicación verbal', why: 'Se transmite con palabras, de forma oral o escrita.' },
  KIN: { label: 'Kinésica', why: 'Comunicación no verbal a través de gestos, posturas, movimientos y expresiones del cuerpo y de la cara.' },
  PROX: { label: 'Proxémica', why: 'Comunicación no verbal a través del uso del espacio y la distancia entre las personas.' },
  PARA: { label: 'Paralingüística', why: 'Comunicación no verbal a través de la voz: tono, volumen, ritmo, pausas y silencios.' },
};
const nvCase = classifyGen('mk-nv', {
  tag: 'Comunicación', question: '¿Qué tipo de comunicación es?', cats: NV, order: ['VERB', 'KIN', 'PROX', 'PARA'],
  rows: [
    ['b', 'VERB', 'El dependiente explica al cliente las características del producto.'],
    ['b', 'VERB', 'La empresa envía un correo electrónico con la confirmación del pedido.'],
    ['b', 'KIN', 'El cliente cruza los brazos mientras escucha la oferta.'],
    ['b', 'KIN', 'La recepcionista sonríe y mira a los ojos al visitante.'],
    ['b', 'PROX', 'El comercial se mantiene a un metro y medio del cliente durante la conversación.'],
    ['b', 'PARA', 'La teleoperadora habla con un tono de voz suave y pausado.'],
    ['a', 'KIN', 'El candidato se toca constantemente el pelo durante la entrevista de trabajo.', 'Los gestos adaptadores (tocarse el pelo, la cara…) suelen indicar nerviosismo: kinésica.'],
    ['a', 'KIN', 'El jefe asiente con la cabeza mientras su empleado le explica un problema.', 'Asentir es un gesto (kinésica) que además indica escucha activa.'],
    ['a', 'PROX', 'El director recibe a las visitas sentado detrás de una mesa grande que marca distancia.', 'La disposición del espacio y la distancia que impone la mesa son proxémica.'],
    ['a', 'PROX', 'Un vendedor se acerca demasiado al cliente, que da un paso atrás.', 'Invadir el espacio personal del otro es una cuestión de proxémica.'],
    ['a', 'PARA', 'El ponente hace un silencio de unos segundos antes de dar el dato más importante.', 'Las pausas y los silencios forman parte de la paralingüística.'],
    ['a', 'PARA', 'Un cliente enfadado eleva el volumen de voz y habla muy deprisa.', 'El volumen y la velocidad del habla son elementos paralingüísticos.'],
    ['a', 'VERB', 'El responsable de ventas redacta un informe con las ventas del trimestre.', 'Es comunicación verbal escrita.'],
  ],
});

// La teoría aparece dos veces para que tenga más peso que cada tipo de caso práctico
const marketingGens = [theory, theory, dafoCase, mixCase, nvCase];
module.exports = { marketingGens, theory, dafoCase, mixCase, nvCase };
