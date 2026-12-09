// Bloque "Temas jurídicos": fuentes del derecho, organización del Estado y de la UE, procedimiento
// administrativo, formas jurídicas de empresa, contratos, consumo y protección de datos.
const { pick, makeOptions, bankGen, classifyGen } = require('./bank-utils');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const r2 = (x) => Math.round(x * 100) / 100;
const num = (x, d = 2) => {
  const [e, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : '');
};
const eur = (x) => num(x) + ' €';

// ---------------------------------------------------------------------
// Fechas
// ---------------------------------------------------------------------
const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const D = (y, m, d) => new Date(Date.UTC(y, m, d));
const addDays = (dt, n) => new Date(dt.getTime() + n * 86400000);
const fmt = (dt) => `${DAYS[dt.getUTCDay()]} ${dt.getUTCDate()} de ${MONTHS[dt.getUTCMonth()]}`;
const fmtY = (dt) => `${fmt(dt)} de ${dt.getUTCFullYear()}`;
const isWeekend = (dt) => dt.getUTCDay() === 0 || dt.getUTCDay() === 6;
const nextWorking = (dt) => { let x = dt; while (isWeekend(x)) x = addDays(x, 1); return x; };
const addWorking = (dt, n) => { let x = dt, c = 0; while (c < n) { x = addDays(x, 1); if (!isWeekend(x)) c++; } return x; };
// Plazos en meses: de fecha a fecha; si ese día no existe en el mes de vencimiento, el último día del mes
const addMonths = (dt, n) => {
  const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + n, d = dt.getUTCDate();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return D(y, m, Math.min(d, last));
};
// Fecha laborable al azar (de lunes a viernes) en un año sin cruzar a otro
const randomDate = (year = 2027) => { let dt; do { dt = D(year, rnd(0, 10), rnd(1, 28)); } while (isWeekend(dt)); return dt; };

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('jur', [
  // ---- Fuentes del derecho (fácil) ----
  ['b', 'Fuentes del derecho', '¿Cuál es la norma de mayor rango del ordenamiento jurídico español?', 'La Constitución', ['El Código Civil', 'Una ley orgánica', 'Un real decreto'], 'Todas las demás normas deben respetar la Constitución de 1978.'],
  ['b', 'Fuentes del derecho', 'Según el Código Civil, ¿cuáles son las fuentes del ordenamiento jurídico español?', 'La ley, la costumbre y los principios generales del derecho', ['La ley, la jurisprudencia y la doctrina', 'Solo la ley', 'La Constitución, los contratos y las sentencias'], 'La jurisprudencia del Tribunal Supremo complementa el ordenamiento, pero no es fuente en sentido estricto.'],
  ['b', 'Fuentes del derecho', '¿Dónde se publican las leyes estatales para que entren en vigor?', 'En el Boletín Oficial del Estado (BOE)', ['En la web del Congreso', 'En los periódicos nacionales', 'En el Diario de Sesiones del Senado'], 'Las normas autonómicas se publican además en el boletín oficial de cada comunidad.'],
  ['b', 'Fuentes del derecho', 'Si una ley no dice otra cosa, ¿cuándo entra en vigor?', 'A los 20 días de su publicación completa en el BOE', ['El mismo día de su publicación', 'Al mes de aprobarse', 'Al año siguiente'], 'Ese periodo entre la publicación y la entrada en vigor se llama vacatio legis.'],
  ['b', 'Fuentes del derecho', '¿Quién aprueba los reales decretos-leyes?', 'El Gobierno, en casos de extraordinaria y urgente necesidad', ['Las Cortes Generales', 'El Rey, por iniciativa propia', 'El Tribunal Constitucional'], 'El Congreso debe convalidarlos o derogarlos en un plazo de 30 días.'],
  ['b', 'Fuentes del derecho', '¿Qué norma europea es obligatoria y directamente aplicable en todos los Estados sin necesidad de trasladarla a una ley nacional?', 'El reglamento', ['La directiva', 'La recomendación', 'El dictamen'], 'La directiva obliga en cuanto al resultado, pero cada Estado debe transponerla.'],
  // ---- Fuentes del derecho (avanzado) ----
  ['a', 'Fuentes del derecho', '¿Qué mayoría exige la aprobación de una ley orgánica?', 'Mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto', ['Mayoría simple del Congreso', 'Tres quintos de cada cámara', 'Mayoría absoluta del Senado'], 'Las leyes ordinarias se aprueban por mayoría simple.'],
  ['a', 'Fuentes del derecho', '¿Qué materias deben regularse por ley orgánica?', 'Los derechos fundamentales y libertades públicas, los estatutos de autonomía y el régimen electoral general, entre otras', ['Los presupuestos generales del Estado', 'Los tipos de IVA', 'Cualquier materia que el Gobierno considere urgente'], 'Lo establece el artículo 81 de la Constitución.'],
  ['a', 'Fuentes del derecho', '¿Qué es un real decreto legislativo?', 'Una norma con rango de ley que dicta el Gobierno por delegación de las Cortes (texto articulado o texto refundido)', ['Un reglamento que desarrolla una ley', 'Una ley aprobada por el Senado', 'Una sentencia del Tribunal Supremo'], 'Por ejemplo, el Estatuto de los Trabajadores es un real decreto legislativo (texto refundido).'],
  ['a', 'Fuentes del derecho', '¿Qué ocurre si un reglamento contradice una ley?', 'El reglamento es nulo, porque tiene menor rango (principio de jerarquía normativa)', ['Prevalece el reglamento, por ser posterior', 'Se aplican los dos a la vez', 'Decide la empresa afectada cuál aplica'], 'Una norma de rango inferior nunca puede contradecir a otra de rango superior.'],
  ['a', 'Fuentes del derecho', '¿Cuándo se aplica la costumbre como fuente del derecho?', 'Solo cuando no hay ley aplicable, siempre que no sea contraria a la moral o al orden público y resulte probada', ['Siempre, por encima de la ley', 'Nunca, desde la Constitución de 1978', 'Solo en el derecho penal'], 'Los principios generales del derecho se aplican en defecto de ley y de costumbre.'],
  ['a', 'Fuentes del derecho', '¿Qué órgano puede declarar inconstitucional una ley?', 'El Tribunal Constitucional', ['El Tribunal Supremo', 'El Consejo General del Poder Judicial', 'El Defensor del Pueblo'], 'Lo hace al resolver un recurso o una cuestión de inconstitucionalidad.'],
  // ---- Organización del Estado y de la UE (fácil) ----
  ['b', 'Estado y UE', '¿Qué órgano ejerce el poder legislativo del Estado?', 'Las Cortes Generales (Congreso de los Diputados y Senado)', ['El Gobierno', 'El Tribunal Supremo', 'El Rey'], 'El Gobierno ejerce el poder ejecutivo y los jueces y tribunales, el judicial.'],
  ['b', 'Estado y UE', '¿Cuántos diputados tiene el Congreso?', '350', ['300', '400', '266'], 'Se eligen cada cuatro años por sufragio universal.'],
  ['b', 'Estado y UE', '¿Qué recurso protege los derechos fundamentales ante el Tribunal Constitucional?', 'El recurso de amparo', ['El recurso de alzada', 'El recurso de reposición', 'El recurso de casación'], 'Antes hay que agotar la vía judicial ordinaria.'],
  ['b', 'Estado y UE', '¿Qué institución de la UE está formada por representantes elegidos directamente por la ciudadanía europea?', 'El Parlamento Europeo', ['La Comisión Europea', 'El Consejo Europeo', 'El Tribunal de Justicia de la UE'], 'Las elecciones al Parlamento Europeo se celebran cada cinco años.'],
  ['b', 'Estado y UE', '¿Qué institución gestiona la política monetaria del euro?', 'El Banco Central Europeo', ['La Comisión Europea', 'El Banco de España, por sí solo', 'El Parlamento Europeo'], 'Su objetivo principal es mantener la estabilidad de precios.'],
  // ---- Organización del Estado y de la UE (avanzado) ----
  ['a', 'Estado y UE', '¿Qué institución de la UE tiene la iniciativa legislativa y vela por el cumplimiento de los tratados?', 'La Comisión Europea', ['El Consejo Europeo', 'El Parlamento Europeo', 'El Banco Central Europeo'], 'Por eso se la llama "guardiana de los tratados".'],
  ['a', 'Estado y UE', '¿Qué diferencia hay entre el Consejo Europeo y el Consejo de la UE?', 'El Consejo Europeo reúne a jefes de Estado o de Gobierno y fija las orientaciones políticas; el Consejo de la UE reúne a ministros y legisla con el Parlamento', ['Son la misma institución', 'El Consejo de la UE elige al Papa', 'El Consejo Europeo es un tribunal'], 'Ninguno de los dos debe confundirse con el Consejo de Europa, que no es una institución de la UE.'],
  ['a', 'Estado y UE', '¿Qué órgano es el gobierno del Poder Judicial?', 'El Consejo General del Poder Judicial', ['El Ministerio de Justicia', 'El Tribunal Constitucional', 'La Fiscalía General del Estado'], 'Se ocupa de nombramientos, ascensos e inspección de jueces y magistrados.'],
  ['a', 'Estado y UE', '¿Qué institución supervisa las cuentas y la gestión económica del sector público?', 'El Tribunal de Cuentas', ['El Defensor del Pueblo', 'El Banco de España', 'La Agencia Tributaria'], 'Depende directamente de las Cortes Generales.'],
  // ---- Procedimiento administrativo (fácil) ----
  ['b', 'Procedimiento administrativo', '¿Qué ley regula el procedimiento administrativo común?', 'La Ley 39/2015', ['La Ley 31/1995', 'La Ley 58/2003', 'La Ley Orgánica 3/2018'], 'La Ley 40/2015 regula el régimen jurídico del sector público.'],
  ['b', 'Procedimiento administrativo', 'Para la Administración, ¿qué días son inhábiles al contar plazos en días?', 'Los sábados, los domingos y los festivos', ['Solo los domingos', 'Solo los festivos', 'Ninguno, se cuentan todos'], 'Desde 2016 los sábados también son inhábiles.'],
  ['b', 'Procedimiento administrativo', '¿Desde qué día se empieza a contar un plazo administrativo?', 'Desde el día siguiente a la notificación o publicación', ['Desde el mismo día de la notificación', 'Desde el lunes siguiente', 'Desde que la persona lo decide'], 'Si el último día es inhábil, el plazo termina el primer día hábil siguiente.'],
  ['b', 'Procedimiento administrativo', '¿Qué plazo da la Administración para corregir una solicitud incompleta?', '10 días hábiles', ['3 días hábiles', '1 mes', '20 días naturales'], 'Si no se corrige, se considera que la persona desiste de su solicitud.'],
  ['b', 'Procedimiento administrativo', '¿Están obligadas las empresas (personas jurídicas) a relacionarse electrónicamente con la Administración?', 'Sí', ['No, pueden elegir', 'Solo las grandes empresas', 'Solo para pagar impuestos'], 'Las personas físicas pueden elegir, salvo algunos colectivos.'],
  ['b', 'Procedimiento administrativo', '¿Qué es el silencio administrativo?', 'La falta de respuesta de la Administración en el plazo máximo para resolver, a la que la ley da un efecto', ['La obligación de guardar secreto de los funcionarios', 'Un tipo de recurso', 'Una multa por no contestar'], 'En los procedimientos iniciados a solicitud, como regla general es positivo (estimatorio).'],
  // ---- Procedimiento administrativo (avanzado) ----
  ['a', 'Procedimiento administrativo', '¿Qué plazo hay para interponer un recurso de alzada contra un acto expreso?', '1 mes', ['10 días', '2 meses', '3 meses'], 'Se presenta contra actos que no ponen fin a la vía administrativa, ante el órgano superior jerárquico.'],
  ['a', 'Procedimiento administrativo', '¿Contra qué actos se interpone el recurso potestativo de reposición?', 'Contra los que ponen fin a la vía administrativa, ante el mismo órgano que los dictó', ['Contra cualquier ley', 'Contra las sentencias de los jueces', 'Contra los actos que no ponen fin a la vía administrativa'], 'Es potestativo: se puede ir directamente al recurso contencioso-administrativo.'],
  ['a', 'Procedimiento administrativo', '¿Qué plazo general hay para interponer un recurso contencioso-administrativo contra un acto expreso?', '2 meses', ['1 mes', '20 días hábiles', '1 año'], 'Se presenta ante los juzgados y tribunales de lo contencioso-administrativo.'],
  ['a', 'Procedimiento administrativo', 'Si la norma no fija otro, ¿cuál es el plazo máximo para resolver y notificar un procedimiento?', '3 meses', ['6 meses', '1 mes', '10 días'], 'Pasado ese plazo se produce el silencio administrativo.'],
  ['a', 'Procedimiento administrativo', '¿Cuándo se entiende rechazada una notificación electrónica?', 'Cuando pasan 10 días naturales desde que se pone a disposición sin que se acceda a su contenido', ['Al día siguiente de enviarla', 'Nunca, hay que entregarla en papel', 'A los 3 meses'], 'Se da por efectuada la notificación y el procedimiento sigue adelante.'],
  ['a', 'Procedimiento administrativo', '¿Qué diferencia hay entre un acto nulo de pleno derecho y uno anulable?', 'El nulo tiene vicios gravísimos (por ejemplo, lesiona derechos fundamentales) y no produce efectos; el anulable tiene otros defectos y puede corregirse', ['No hay diferencia', 'El anulable es más grave', 'El nulo solo afecta a las multas'], 'La nulidad puede declararse en cualquier momento; la anulabilidad debe alegarse en los plazos de recurso.'],
  ['a', 'Procedimiento administrativo', '¿En qué fase del procedimiento se da a las personas interesadas la oportunidad de ver el expediente y alegar antes de la resolución?', 'En el trámite de audiencia, dentro de la instrucción', ['En la iniciación', 'En la ejecución', 'Después de la resolución'], 'El plazo de audiencia es de 10 a 15 días.'],
  // ---- Formas jurídicas (fácil) ----
  ['b', 'Formas jurídicas', '¿Con qué responde una persona empresaria individual (autónoma) de las deudas de su negocio?', 'Con todo su patrimonio, presente y futuro (responsabilidad ilimitada)', ['Solo con lo que aportó al negocio', 'Con nada, responde la Seguridad Social', 'Solo con sus ahorros bancarios'], 'Por eso muchas personas emprendedoras eligen una sociedad de responsabilidad limitada.'],
  ['b', 'Formas jurídicas', '¿Cuál es el capital mínimo para constituir una sociedad limitada?', '1 €', ['3.000 €', '60.000 €', '10.000 €'], 'Desde la Ley 18/2022 el mínimo es 1 €; mientras no llegue a 3.000 € debe dotar más reservas y hay garantías adicionales para los acreedores.'],
  ['b', 'Formas jurídicas', '¿Cuál es el capital mínimo de una sociedad anónima?', '60.000 €', ['3.000 €', '1 €', '120.000 €'], 'En la constitución hay que desembolsar al menos el 25 % de cada acción.'],
  ['b', 'Formas jurídicas', '¿Cómo se llaman las partes en que se divide el capital de una sociedad limitada?', 'Participaciones sociales', ['Acciones', 'Obligaciones', 'Bonos'], 'El capital de la sociedad anónima se divide en acciones.'],
  ['b', 'Formas jurídicas', '¿En qué registro debe inscribirse una sociedad mercantil para adquirir personalidad jurídica?', 'En el Registro Mercantil', ['En el Registro Civil', 'En el Registro de la Propiedad', 'En el padrón municipal'], 'Antes hay que otorgar escritura pública ante notario.'],
  // ---- Formas jurídicas (avanzado) ----
  ['a', 'Formas jurídicas', '¿Cómo responden los socios de una sociedad colectiva de las deudas sociales?', 'De forma personal, ilimitada y solidaria, después de la sociedad (subsidiaria)', ['Solo con su aportación', 'No responden', 'Solo responde el administrador'], 'Si la sociedad no puede pagar, los acreedores pueden dirigirse contra cualquiera de los socios por el total.'],
  ['a', 'Formas jurídicas', '¿Qué dos tipos de socios hay en una sociedad comanditaria?', 'Colectivos, con responsabilidad ilimitada, y comanditarios, que responden solo con su aportación', ['Fundadores y herederos', 'Trabajadores y capitalistas, ambos con responsabilidad limitada', 'Accionistas y obligacionistas'], 'Los socios comanditarios no pueden participar en la gestión.'],
  ['a', 'Formas jurídicas', '¿Cuántos socios necesita como mínimo una cooperativa de primer grado según la ley estatal?', '3', ['1', '2', '5'], 'Algunas leyes autonómicas permiten constituirlas con menos socios.'],
  ['a', 'Formas jurídicas', '¿Qué caracteriza a una sociedad laboral?', 'La mayoría del capital pertenece a socios que trabajan en ella con contrato indefinido', ['No tiene capital', 'Solo pueden ser socias las empresas', 'Sus socios responden de forma ilimitada'], 'Puede ser sociedad anónima laboral o sociedad limitada laboral.'],
  ['a', 'Formas jurídicas', '¿Qué parte del beneficio deben destinar la SA y la SL a la reserva legal?', 'El 10 %, hasta que la reserva alcance el 20 % del capital social', ['El 5 %, sin límite', 'El 20 %, hasta que alcance el 10 % del capital', 'Nada, es voluntario'], 'La reserva legal solo puede usarse para compensar pérdidas o, en parte, para ampliar capital.'],
  ['a', 'Formas jurídicas', '¿Qué documento previo hay que pedir al Registro Mercantil Central para constituir una sociedad?', 'La certificación negativa de denominación social', ['El informe de vida laboral', 'El certificado de empadronamiento', 'La licencia de actividad'], 'Acredita que no existe otra sociedad con el mismo nombre.'],
  // ---- Contratos (fácil) ----
  ['b', 'Contratos', '¿Cuáles son los elementos esenciales de un contrato según el Código Civil?', 'Consentimiento, objeto y causa', ['Firma, sello y fecha', 'Precio, plazo y garantía', 'Notario, testigos y registro'], 'Sin alguno de ellos no hay contrato (artículo 1261 del Código Civil).'],
  ['b', 'Contratos', '¿Tienen que hacerse siempre por escrito los contratos?', 'No; como regla general rige la libertad de forma y obligan cualquiera que sea la forma en que se celebren', ['Sí, siempre ante notario', 'Sí, siempre por escrito', 'Solo valen los contratos electrónicos'], 'Algunos contratos sí exigen una forma concreta, como la escritura pública para constituir una sociedad.'],
  ['b', 'Contratos', '¿A qué edad se alcanza la mayoría de edad y la plena capacidad para contratar?', '18 años', ['16 años', '21 años', '14 años'], 'Las personas menores no emancipadas necesitan, en general, la intervención de sus representantes legales.'],
  ['b', 'Contratos', '¿Qué contrato existe cuando una parte cede a otra el uso de una cosa durante un tiempo a cambio de un precio?', 'Arrendamiento', ['Compraventa', 'Préstamo', 'Depósito'], 'En la compraventa, en cambio, se transmite la propiedad.'],
  // ---- Contratos (avanzado) ----
  ['a', 'Contratos', '¿Cuáles son los vicios del consentimiento que hacen anulable un contrato?', 'Error, violencia, intimidación y dolo', ['Retraso, olvido y descuido', 'Precio bajo y prisa', 'Falta de firma y de sello'], 'La acción para anular el contrato dura 4 años.'],
  ['a', 'Contratos', '¿Cuándo es mercantil una compraventa según el Código de Comercio?', 'Cuando se compran cosas muebles para revenderlas con ánimo de lucro', ['Siempre que intervenga una empresa', 'Cuando el precio supera los 3.000 €', 'Cuando se firma ante notario'], 'Lo establece el artículo 325 del Código de Comercio.'],
  ['a', 'Contratos', '¿Qué plazo general de prescripción tienen las acciones personales que no tienen un plazo especial?', '5 años', ['15 años', '1 año', '20 años'], 'Se redujo de 15 a 5 años en 2015.'],
  ['a', 'Contratos', '¿Qué forma de extinción de las obligaciones se produce cuando dos personas son deudoras y acreedoras recíprocamente?', 'La compensación', ['La condonación', 'La confusión', 'La novación'], 'La confusión se da cuando acreedor y deudor pasan a ser la misma persona.'],
  // ---- Consumo (fácil) ----
  ['b', 'Consumo', '¿Cuántos días tiene una persona consumidora para desistir de una compra por internet sin dar explicaciones?', '14 días naturales', ['7 días', '30 días', '3 días hábiles'], 'Se cuentan desde que recibe el producto.'],
  ['b', 'Consumo', '¿Qué garantía legal tienen los productos nuevos que compra una persona consumidora?', '3 años', ['1 año', '2 años', '6 meses'], 'Desde 2022 son 3 años; para los contenidos y servicios digitales, 2 años.'],
  ['b', 'Consumo', '¿Qué deben tener a disposición de la clientela los establecimientos?', 'Hojas de reclamaciones', ['Un libro de visitas', 'Un buzón de sugerencias anónimas', 'Un abogado de guardia'], 'Si se niegan a entregarlas, se puede avisar a la policía local o a consumo.'],
  // ---- Consumo (avanzado) ----
  ['a', 'Consumo', 'Si la empresa no informa del derecho de desistimiento, ¿cuánto se amplía el plazo para ejercerlo?', '12 meses más', ['1 mes más', 'No se amplía', '14 días más'], 'Si informa durante esos 12 meses, el plazo de 14 días empieza a contar desde entonces.'],
  ['a', 'Consumo', '¿Qué características tiene el arbitraje de consumo?', 'Es voluntario, gratuito y su laudo es vinculante para las dos partes', ['Es obligatorio y caro', 'Lo resuelve un juez penal', 'Su decisión es solo una recomendación'], 'Las empresas adheridas lo indican con un distintivo oficial.'],
  ['a', 'Consumo', '¿Durante cuántos años deben garantizar los fabricantes la existencia de repuestos tras dejar de fabricar un producto?', '10 años', ['3 años', '5 años', '2 años'], 'Es una de las novedades de la reforma de 2022.'],
  // ---- Protección de datos (fácil) ----
  ['b', 'Protección de datos', '¿Qué organismo vela en España por la protección de datos personales?', 'La Agencia Española de Protección de Datos (AEPD)', ['La Agencia Tributaria', 'La Guardia Civil', 'El Instituto Nacional de Estadística'], 'Se puede presentar una reclamación ante ella si no se respetan tus derechos.'],
  ['b', 'Protección de datos', '¿A partir de qué edad puede una persona menor dar por sí misma su consentimiento para el tratamiento de sus datos en España?', '14 años', ['12 años', '16 años', '18 años'], 'Por debajo de esa edad se necesita el consentimiento de quien tenga la patria potestad o tutela.'],
  ['b', 'Protección de datos', '¿Qué derecho permite pedir que se borren tus datos personales cuando ya no son necesarios?', 'El derecho de supresión ("derecho al olvido")', ['El derecho de acceso', 'El derecho de rectificación', 'El derecho de portabilidad'], 'El derecho de acceso permite saber qué datos tuyos se tratan.'],
  // ---- Protección de datos (avanzado) ----
  ['a', 'Protección de datos', '¿En qué plazo debe la empresa responder cuando ejerces un derecho de protección de datos?', '1 mes, ampliable 2 meses más si es complejo', ['10 días hábiles', '3 meses', '1 año'], 'La respuesta es gratuita.'],
  ['a', 'Protección de datos', '¿En cuánto tiempo hay que notificar a la AEPD una brecha de seguridad que afecte a datos personales?', 'En 72 horas desde que se conoce', ['En 30 días', 'En 24 horas desde que se produce', 'No hay que notificarla'], 'Si supone un alto riesgo, también hay que comunicarla a las personas afectadas.'],
  ['a', 'Protección de datos', '¿Qué firma electrónica equivale legalmente a la firma manuscrita?', 'La firma electrónica cualificada', ['Cualquier firma escaneada', 'Un correo electrónico con el nombre al final', 'Un mensaje de WhatsApp'], 'Se basa en un certificado cualificado, como el de la FNMT o el DNI electrónico, y está regulada en el Reglamento europeo eIDAS.'],
  ['a', 'Protección de datos', '¿Qué datos son "categorías especiales" con una protección reforzada?', 'Los de salud, origen étnico, ideología, religión, orientación sexual o biométricos, entre otros', ['El nombre y los apellidos', 'La dirección de correo de la empresa', 'El número de factura'], 'Como regla general está prohibido tratarlos salvo excepciones, como el consentimiento explícito.'],
]);

// ---------------------------------------------------------------------
// Casos para clasificar
// ---------------------------------------------------------------------
const COURTS = {
  CIV: { label: 'Orden civil', why: 'Conflictos entre particulares: contratos, alquileres, herencias, familia, deudas…' },
  PEN: { label: 'Orden penal', why: 'Delitos: robos, estafas, lesiones…' },
  CA: { label: 'Orden contencioso-administrativo', why: 'Conflictos con las administraciones públicas: multas, licencias, subvenciones, impuestos…' },
  SOC: { label: 'Orden social', why: 'Conflictos laborales y de Seguridad Social: despidos, salarios, prestaciones…' },
};
const courtCase = classifyGen('jur-or', {
  tag: 'Jurisdicción', question: '¿Qué orden jurisdiccional resuelve el conflicto?', cats: COURTS, order: ['CIV', 'PEN', 'CA', 'SOC'],
  rows: [
    ['b', 'SOC', 'Una trabajadora quiere reclamar porque la han despedido sin motivo.'],
    ['b', 'CIV', 'Un inquilino no paga el alquiler y el propietario quiere reclamarle la deuda.'],
    ['b', 'PEN', 'Alguien entra en una tienda por la noche y se lleva la caja registradora.'],
    ['b', 'CA', 'Una empresa no está de acuerdo con una multa del ayuntamiento y quiere recurrirla ante los tribunales.'],
    ['b', 'SOC', 'Un trabajador reclama a la empresa tres meses de salario que no le ha pagado.'],
    ['b', 'CIV', 'Dos hermanos no se ponen de acuerdo en el reparto de una herencia.'],
    ['a', 'SOC', 'Una persona no está de acuerdo con la denegación de su pensión de incapacidad permanente por la Seguridad Social.', 'Las prestaciones de Seguridad Social se reclaman en el orden social, aunque intervenga una administración.'],
    ['a', 'CA', 'Una empresa recurre la denegación de una subvención autonómica después de agotar la vía administrativa.'],
    ['a', 'PEN', 'Una persona engaña a varios clientes con una web falsa y se queda con su dinero.', 'Es una estafa, un delito.'],
    ['a', 'CIV', 'Una empresa reclama a otra empresa el pago de unas facturas de un contrato de suministro.', 'Los conflictos mercantiles entre empresas se resuelven en el orden civil (juzgados de lo mercantil en algunos casos).'],
    ['a', 'CA', 'Una sociedad discute ante los tribunales una liquidación de la Agencia Tributaria.'],
  ],
});

const NORMS = {
  LO: { label: 'Ley orgánica', why: 'La aprueban las Cortes por mayoría absoluta del Congreso para las materias del artículo 81 de la Constitución.' },
  LEY: { label: 'Ley ordinaria', why: 'La aprueban las Cortes por mayoría simple para el resto de materias.' },
  RDL: { label: 'Real decreto-ley', why: 'Lo dicta el Gobierno por extraordinaria y urgente necesidad; el Congreso debe convalidarlo en 30 días.' },
  RDLEG: { label: 'Real decreto legislativo', why: 'Lo dicta el Gobierno por delegación expresa de las Cortes: texto articulado o refundido.' },
  RD: { label: 'Real decreto (reglamento)', why: 'Norma reglamentaria del Gobierno que desarrolla una ley; tiene rango inferior a la ley.' },
  OM: { label: 'Orden ministerial', why: 'Norma reglamentaria de un ministerio; está por debajo de los reales decretos.' },
};
const normCase = classifyGen('jur-nr', {
  tag: 'Fuentes del derecho', question: '¿Qué tipo de norma es?', cats: NORMS, order: ['LO', 'LEY', 'RDL', 'RDLEG', 'RD', 'OM'],
  rows: [
    ['b', 'LO', 'Una norma que regula el derecho fundamental a la protección de datos personales, aprobada por mayoría absoluta del Congreso.'],
    ['b', 'RDL', 'Ante una catástrofe natural, el Gobierno aprueba con urgencia una norma con rango de ley sobre ayudas.'],
    ['b', 'LEY', 'Las Cortes aprueban por mayoría simple una norma sobre el comercio minorista.'],
    ['b', 'OM', 'Un ministerio aprueba los modelos oficiales de declaración de un impuesto.'],
    ['b', 'RD', 'El Consejo de Ministros aprueba el reglamento que desarrolla una ley de prevención de riesgos.'],
    ['a', 'RDLEG', 'El Gobierno, autorizado por las Cortes, reúne en un único texto varias leyes dispersas sobre la Seguridad Social.', 'Es un texto refundido: real decreto legislativo.'],
    ['a', 'LO', 'Una norma que aprueba el Estatuto de Autonomía de una comunidad.'],
    ['a', 'RD', 'El Gobierno fija el salario mínimo interprofesional para el año.', 'El salario mínimo se fija cada año por real decreto.'],
    ['a', 'RDLEG', 'El Gobierno aprueba el Estatuto de los Trabajadores como texto refundido por delegación de las Cortes.'],
    ['a', 'LEY', 'Las Cortes aprueban los Presupuestos Generales del Estado.', 'Los presupuestos se aprueban por ley ordinaria (de contenido especial).'],
    ['a', 'RDL', 'El Gobierno modifica de forma urgente las cotizaciones sociales y el Congreso lo convalida 20 días después.'],
  ],
});

const FORMS = {
  AUT: { label: 'Empresario individual (autónomo)', why: 'Una sola persona, sin capital mínimo y con responsabilidad ilimitada.' },
  SL: { label: 'Sociedad limitada', why: 'Capital en participaciones, mínimo 1 €, y responsabilidad limitada al capital aportado.' },
  SA: { label: 'Sociedad anónima', why: 'Capital en acciones, mínimo 60.000 € (25 % desembolsado), y responsabilidad limitada.' },
  COOP: { label: 'Cooperativa', why: 'Sociedad de personas con gestión democrática (una persona, un voto).' },
  CB: { label: 'Comunidad de bienes', why: 'Al menos dos personas comparten la propiedad de un bien o negocio, con responsabilidad ilimitada.' },
  SLL: { label: 'Sociedad laboral', why: 'La mayoría del capital está en manos de socios trabajadores con contrato indefinido.' },
};
const formCase = classifyGen('jur-fj', {
  tag: 'Formas jurídicas', question: '¿Qué forma jurídica encaja mejor?', cats: FORMS, order: ['AUT', 'SL', 'SA', 'COOP', 'CB', 'SLL'],
  rows: [
    ['b', 'AUT', 'Una diseñadora gráfica quiere empezar sola, sin aportar capital y con los mínimos trámites.'],
    ['b', 'SL', 'Tres amigos quieren montar una tienda y no arriesgar su patrimonio personal, aportando solo 3.000 € entre todos.'],
    ['b', 'SA', 'Un grupo de inversores quiere crear una empresa con 500.000 € de capital dividido en acciones que se puedan vender fácilmente.'],
    ['b', 'COOP', 'Veinte agricultores quieren comercializar juntos su vino y decidir cada asunto con un voto por persona.'],
    ['b', 'CB', 'Dos hermanos heredan un local y lo explotan juntos como bar, sin constituir una sociedad.'],
    ['a', 'SLL', 'Los cinco empleados indefinidos de una empresa que cierra la compran y pasan a tener el 80 % del capital.'],
    ['a', 'SA', 'Una empresa quiere en el futuro cotizar en bolsa para captar mucho capital.', 'Solo las sociedades anónimas pueden cotizar en bolsa.'],
    ['a', 'SL', 'Dos socias quieren limitar su responsabilidad y que nadie ajeno pueda entrar fácilmente en la sociedad comprando una parte.', 'La transmisión de participaciones de una SL está más restringida que la de acciones.'],
    ['a', 'AUT', 'Un fontanero trabaja por su cuenta y responde de sus deudas con todos sus bienes.'],
    ['a', 'COOP', 'Varias personas en paro se unen para crear un servicio de limpieza en el que todas trabajen y repartan los resultados según su actividad, no según su capital.'],
  ],
});

const RIGHTS = {
  ACC: { label: 'Derecho de acceso', why: 'Saber qué datos personales tuyos se tratan, para qué y de dónde salen.' },
  REC: { label: 'Derecho de rectificación', why: 'Corregir datos inexactos o incompletos.' },
  SUP: { label: 'Derecho de supresión', why: 'Pedir que se borren tus datos cuando ya no son necesarios o se tratan ilícitamente.' },
  OPO: { label: 'Derecho de oposición', why: 'Pedir que dejen de tratar tus datos para determinados fines, como la publicidad.' },
  POR: { label: 'Derecho de portabilidad', why: 'Recibir tus datos en un formato estructurado para llevarlos a otra empresa.' },
};
const rightsCase = classifyGen('jur-dd', {
  tag: 'Protección de datos', question: '¿Qué derecho ejerce?', cats: RIGHTS, order: ['ACC', 'REC', 'SUP', 'OPO', 'POR'],
  rows: [
    ['b', 'ACC', 'Un cliente pregunta a una tienda online qué datos personales suyos tiene guardados.'],
    ['b', 'REC', 'Una clienta avisa de que su dirección está mal escrita en la base de datos del gimnasio.'],
    ['b', 'SUP', 'Una persona se da de baja de una red social y pide que borren todas sus fotos y datos.'],
    ['b', 'OPO', 'Un usuario pide a su compañía telefónica que deje de usar sus datos para enviarle publicidad.'],
    ['b', 'POR', 'Una persona cambia de compañía eléctrica y pide sus datos de consumo en un archivo para dárselos a la nueva.'],
    ['a', 'SUP', 'Un antiguo alumno pide a una academia que elimine sus datos porque terminó el curso hace años y ya no son necesarios.'],
    ['a', 'ACC', 'Una trabajadora pide a su empresa una copia de los datos que tiene sobre ella y saber a quién se los ha comunicado.'],
    ['a', 'REC', 'Un paciente pide que se complete su ficha porque falta su alergia a un medicamento.'],
    ['a', 'POR', 'Una usuaria pide a su app de música la lista de sus canciones y reproducciones en un formato que pueda importar en otra app.'],
    ['a', 'OPO', 'Una persona pide a una empresa que deje de elaborar perfiles con sus datos para hacerle ofertas comerciales.'],
  ],
});

// ---------------------------------------------------------------------
// Cálculos con datos aleatorios (sobre todo en nivel avanzado)
// ---------------------------------------------------------------------
const NOFEST = '<span class="sub">Considera que en ese periodo no hay festivos.</span>';
function dateQ(tag, text, correct, wrong, formula, steps) {
  const c = fmtY(correct);
  const { options, correctIndex } = makeOptions(c, wrong.filter((w) => w.getTime() !== correct.getTime()).map(fmtY));
  return { text: `<span class="xl-tag">${tag}</span> ${text}`, options, correctIndex, formula, steps };
}
function moneyQ(tag, text, correct, wrong, formula, steps) {
  const { options, correctIndex } = makeOptions(eur(correct), wrong.filter((w) => w >= 0 && Math.abs(w - correct) > 0.004).map(eur));
  return { text: `<span class="xl-tag">${tag}</span> ${text}`, options, correctIndex, formula, steps };
}

const calcEasy = [
  // Desistimiento de una compra online (14 días naturales)
  () => {
    // Recepción en día laborable: así el día 14 también lo es y no hay que trasladar el vencimiento
    const rec = randomDate();
    const end = addDays(rec, 14);
    return dateQ('Consumo', `Lucas recibe en casa un pedido online el <b>${fmtY(rec)}</b>. ¿Cuál es el último día para desistir de la compra?`,
      end, [addDays(rec, 13), addWorking(rec, 14), addDays(rec, 30), addDays(rec, 7)],
      '14 días naturales desde la recepción del producto', `${fmt(rec)} + 14 días naturales = <b>${fmtY(end)}</b>`);
  },
  // Corregir una solicitud: 10 días hábiles
  () => {
    const n = randomDate();
    const end = addWorking(n, 10);
    return dateQ('Procedimiento administrativo', `La Administración notifica a una empresa el <b>${fmtY(n)}</b> que debe completar su solicitud en <b>10 días hábiles</b>. ¿Cuál es el último día del plazo?${NOFEST}`,
      end, [addDays(n, 10), addWorking(n, 9), addWorking(n, 11), addDays(n, 14)],
      'Días hábiles: se cuentan desde el día siguiente y se saltan sábados, domingos y festivos', `Desde el día siguiente al ${fmt(n)}, 10 días hábiles → <b>${fmtY(end)}</b>`);
  },
  // Desembolso mínimo de una SA
  () => {
    const cap = rnd(60, 400) * 1000;
    const v = cap * 0.25;
    return moneyQ('Formas jurídicas', `Se constituye una <b>sociedad anónima</b> con un capital social de <b>${eur(cap)}</b>. ¿Cuánto hay que desembolsar como mínimo en el momento de la constitución?`,
      v, [cap, 60000, cap * 0.5, cap * 0.1, 15000], 'Desembolso mínimo de la SA = 25 % del capital', `${eur(cap)} × 25 % = <b>${eur(v)}</b>`);
  },
];
const calcAdvanced = [
  // Recurso de alzada: 1 mes de fecha a fecha
  () => {
    let n, end;
    do { n = randomDate(); end = addMonths(n, 1); } while (!isWeekend(end) && Math.random() < 0.5);
    const real = nextWorking(end);
    return dateQ('Procedimiento administrativo', `A una persona le notifican el <b>${fmtY(n)}</b> una resolución contra la que cabe <b>recurso de alzada</b> (plazo de <b>1 mes</b>). ¿Cuál es el último día para presentarlo?${NOFEST}`,
      real, [addDays(n, 30), addMonths(n, 1).getTime() === real.getTime() ? addDays(real, 1) : end, addWorking(n, 20), addMonths(n, 2), addDays(addMonths(n, 1), -1)],
      'Plazos en meses: de fecha a fecha; si el último día es inhábil, se pasa al primer día hábil siguiente',
      `${fmt(n)} + 1 mes → ${real.getTime() !== end.getTime() ? fmt(end) + ' (inhábil) → <b>' + fmtY(real) + '</b>' : '<b>' + fmtY(real) + '</b>'}`);
  },
  // Recurso contencioso-administrativo: 2 meses
  () => {
    // Notificaciones de meses cuyo plazo no incluye agosto (inhábil en los juzgados)
    let n; do { n = D(2027, pick([0, 1, 2, 3, 4, 8, 9]), rnd(1, 28)); } while (isWeekend(n));
    const end = addMonths(n, 2), real = nextWorking(end);
    return dateQ('Procedimiento administrativo', `El <b>${fmtY(n)}</b> se notifica a una empresa una resolución que pone fin a la vía administrativa. Quiere presentar un <b>recurso contencioso-administrativo</b> (plazo de <b>2 meses</b>). ¿Cuál es el último día?${NOFEST}`,
      real, [addMonths(n, 1).getTime() === real.getTime() ? addDays(real, 7) : nextWorking(addMonths(n, 1)), addDays(n, 60), addWorking(n, 40), nextWorking(addMonths(n, 3))],
      'Plazos en meses: de fecha a fecha; si vence en día inhábil, se pasa al siguiente hábil', `${fmt(n)} + 2 meses → ${real.getTime() !== end.getTime() ? fmt(end) + ' (inhábil) → ' : ''}<b>${fmtY(real)}</b>`);
  },
  // Trámite de audiencia: 15 días hábiles cruzando fines de semana
  () => {
    const n = randomDate(), k = pick([10, 15]);
    const end = addWorking(n, k);
    return dateQ('Procedimiento administrativo', `En un procedimiento se abre el <b>trámite de audiencia</b> con un plazo de <b>${k} días hábiles</b>. La notificación se recibe el <b>${fmtY(n)}</b>. ¿Cuál es el último día para presentar alegaciones?${NOFEST}`,
      end, [addDays(n, k), addWorking(n, k - 1), addWorking(n, k + 1), addDays(n, k + 2)],
      'Días hábiles: desde el día siguiente a la notificación, sin sábados, domingos ni festivos', `${k} días hábiles desde el día siguiente al ${fmt(n)} → <b>${fmtY(end)}</b>`);
  },
  // Dotación a la reserva legal
  () => {
    const cap = rnd(6, 60) * 10000, res = Math.round(cap * pick([0, 0.05, 0.1, 0.15, 0.18]) / 100) * 100, ben = rnd(20, 150) * 1000;
    const limit = cap * 0.2 - res, v = Math.max(0, Math.min(ben * 0.1, limit));
    return moneyQ('Formas jurídicas', `Una sociedad limitada tiene un capital de <b>${eur(cap)}</b>, una reserva legal acumulada de <b>${eur(res)}</b> y este año ha ganado <b>${eur(ben)}</b>. ¿Cuánto debe destinar como mínimo a la <b>reserva legal</b>?`,
      r2(v), [r2(ben * 0.1), r2(limit), r2(ben * 0.2), r2(cap * 0.1), r2(ben * 0.05)],
      'Reserva legal: 10 % del beneficio hasta que la reserva alcance el 20 % del capital',
      `10 % de ${eur(ben)} = ${eur(ben * 0.1)} · Falta para el 20 % del capital: ${eur(cap * 0.2)} − ${eur(res)} = ${eur(limit)} · Se dota el menor: <b>${eur(v)}</b>`);
  },
  // Garantía de un producto
  () => {
    const buy = D(2027, rnd(0, 11), rnd(1, 28));
    const digital = Math.random() < 0.3;
    const end = addMonths(buy, digital ? 24 : 36);
    return dateQ('Consumo', `Una persona compra el <b>${fmtY(buy)}</b> ${digital ? 'un <b>videojuego en formato digital</b> (descarga con un único pago)' : 'un <b>portátil nuevo</b> en una tienda'}. ¿Hasta qué fecha dura la garantía legal?`,
      end, [addMonths(buy, digital ? 36 : 24), addMonths(buy, 12), addMonths(buy, 60)],
      digital ? 'Contenidos y servicios digitales: 2 años de garantía' : 'Bienes nuevos: 3 años de garantía (desde 2022)',
      `${fmt(buy)} + ${digital ? 2 : 3} años = <b>${fmtY(end)}</b>`);
  },
];
// En nivel fácil, la mitad de las veces sale teoría en lugar de un cálculo
const jurCalc = (used, level = 'basic') => {
  if (level !== 'advanced' && Math.random() < 0.5) return theory(used, level);
  return pick(level === 'advanced' ? calcAdvanced : calcEasy)();
};
jurCalc.leveled = true;

const juridicoGens = [theory, theory, theory, courtCase, normCase, formCase, rightsCase, jurCalc, jurCalc];
module.exports = { juridicoGens, theory, courtCase, normCase, formCase, rightsCase, calcEasy, calcAdvanced, addWorking, addMonths, nextWorking, D };
