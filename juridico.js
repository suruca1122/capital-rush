// Bloque "Gestión de la documentación jurídica y empresarial": fuentes del derecho, organización del Estado y de la UE, procedimiento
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
      r2(v), [r2(ben * 0.1), r2(limit), r2(ben * 0.2), r2(cap * 0.1), r2(ben * 0.05), r2(cap * 0.2), r2(ben * 0.15)],
      'Reserva legal: 10 % del beneficio hasta que la reserva alcance el 20 % del capital',
      `10 % de ${eur(ben)} = ${eur(ben * 0.1)} · Falta para el 20 % del capital: ${eur(cap * 0.2)} − ${eur(res)} = ${eur(limit)} · Se dota el menor: <b>${eur(v)}</b>`);
  },
];
// En nivel fácil, la mitad de las veces sale teoría en lugar de un cálculo
// ---------------------------------------------------------------------
// Temario de Gestión de la documentación jurídica y empresarial (unidades 1 a 12)
// ---------------------------------------------------------------------
const units = bankGen('gdje', [
  // ---- U1 · Derecho e información jurídica ----
  ['b', 'Derecho', '¿Qué distingue al derecho público del derecho privado?', 'En el derecho público interviene el Estado o una Administración con su poder público; el privado regula las relaciones entre particulares', ['El público es gratuito y el privado de pago', 'El público solo se aplica en España y el privado en la UE', 'No hay diferencia'], 'Son derecho público el constitucional, el administrativo, el penal o el tributario; son privados el civil y el mercantil.'],
  ['b', 'Derecho', '¿Qué es una norma imperativa?', 'La que se debe cumplir obligatoriamente aunque las partes quieran pactar otra cosa', ['La que solo se aplica si las partes no acuerdan otra cosa', 'La que dicta el Rey', 'La que solo afecta a las empresas'], 'Las normas dispositivas, en cambio, se aplican solo si las partes no han pactado otra cosa.'],
  ['b', 'Derecho', '¿Qué código regula las relaciones entre empresarios y los actos de comercio?', 'El Código de Comercio', ['El Código Civil', 'El Código Penal', 'La Constitución'], 'El Código Civil se aplica de forma supletoria en lo que no regule la normativa mercantil.'],
  ['b', 'Derecho', '¿Quién sanciona y promulga las leyes aprobadas por las Cortes Generales?', 'El Rey', ['El presidente del Gobierno', 'El presidente del Congreso', 'El Tribunal Constitucional'], 'El Rey las sanciona en 15 días, las promulga y ordena su inmediata publicación.'],
  ['b', 'Derecho', '¿En qué web pública se puede consultar gratis la legislación española consolidada?', 'En la del Boletín Oficial del Estado (BOE)', ['En la del Registro Mercantil', 'En la de la Agencia Tributaria', 'En la del Instituto Nacional de Estadística'], 'El BOE ofrece también los "Códigos electrónicos", recopilaciones de normas por materias.'],
  ['b', 'Derecho', '¿Dónde se publica la normativa de la Unión Europea?', 'En el Diario Oficial de la Unión Europea (DOUE), consultable en EUR-Lex', ['En el BOE', 'En el BORME', 'En los boletines provinciales'], 'EUR-Lex es la base de datos gratuita del derecho de la UE.'],
  ['a', 'Derecho', '¿Cómo se llaman los textos que el Gobierno envía al Congreso para que se aprueben como ley?', 'Proyectos de ley', ['Proposiciones de ley', 'Decretos legislativos', 'Mociones'], 'Si la iniciativa es del Congreso, del Senado, de una comunidad autónoma o popular, se llaman proposiciones de ley.'],
  ['a', 'Derecho', '¿Cuántas firmas exige la iniciativa legislativa popular?', 'Al menos 500.000', ['Al menos 100.000', 'Al menos 1 millón', 'Al menos 50.000'], 'No cabe en materias propias de ley orgánica, tributarias, internacionales ni en la prerrogativa de gracia.'],
  ['a', 'Derecho', '¿Qué puede hacer el Senado con un proyecto de ley aprobado por el Congreso?', 'Aprobarlo, introducir enmiendas o vetarlo por mayoría absoluta en un plazo de 2 meses', ['Aprobarlo definitivamente sin que vuelva al Congreso en ningún caso', 'Derogarlo directamente', 'Enviarlo al Tribunal Constitucional'], 'El Congreso puede levantar el veto por mayoría absoluta, o por mayoría simple pasados dos meses.'],
  ['a', 'Derecho', '¿Qué base de datos ofrece la jurisprudencia de los tribunales españoles?', 'CENDOJ, del Consejo General del Poder Judicial', ['EUR-Lex', 'El BORME', 'La sede electrónica de la Seguridad Social'], 'El Centro de Documentación Judicial publica las sentencias de los tribunales.'],
  ['a', 'Derecho', '¿Qué es una norma dispositiva?', 'La que se aplica solo si las partes no han pactado otra cosa', ['La que no se puede modificar nunca', 'La que dicta una comunidad autónoma', 'La que solo regula sanciones'], 'Muchas normas de los contratos civiles y mercantiles son dispositivas.'],
  // ---- U2 · Constitución de entidades ----
  ['b', 'Constitución de empresas', '¿Cuál es el primer trámite para constituir una sociedad mercantil?', 'Pedir la certificación negativa de denominación al Registro Mercantil Central', ['Inscribirla en el Registro Mercantil provincial', 'Darse de alta en el IAE', 'Contratar a la plantilla'], 'Acredita que el nombre elegido no lo usa otra sociedad.'],
  ['b', 'Constitución de empresas', '¿Ante quién se otorga la escritura pública de constitución de una sociedad?', 'Ante notario', ['Ante el alcalde', 'Ante la Agencia Tributaria', 'Ante un juez'], 'Después se inscribe en el Registro Mercantil, y desde entonces la sociedad tiene personalidad jurídica.'],
  ['b', 'Constitución de empresas', '¿Qué se inscribe en el Registro de la Propiedad?', 'La titularidad y los derechos sobre bienes inmuebles', ['Las sociedades mercantiles', 'Los nacimientos y matrimonios', 'Las marcas comerciales'], 'Las sociedades y los empresarios se inscriben en el Registro Mercantil.'],
  ['b', 'Constitución de empresas', '¿Qué es un documento privado?', 'El redactado y firmado por particulares sin intervención de un fedatario público', ['El que solo puede leer su autor', 'El que autoriza un notario', 'El que publica el BOE'], 'Los documentos públicos los autoriza un notario o un empleado público competente y tienen más fuerza probatoria.'],
  ['b', 'Constitución de empresas', '¿Qué es una comunidad de bienes?', 'Una situación en la que la propiedad de un bien o derecho pertenece a varias personas, sin crear una sociedad mercantil', ['Una sociedad anónima de vecinos', 'Una cooperativa de viviendas', 'Una asociación sin ánimo de lucro'], 'Necesita al menos dos comuneros y su responsabilidad es ilimitada.'],
  ['b', 'Constitución de empresas', '¿Qué es el CIRCE?', 'El sistema para crear empresas por vía telemática con un único documento electrónico (DUE)', ['Un impuesto sobre sociedades', 'Un registro de marcas', 'Un tipo de contrato'], 'Centro de Información y Red de Creación de Empresas; los Puntos de Atención al Emprendedor (PAE) ayudan a usarlo.'],
  ['a', 'Constitución de empresas', '¿Qué puede proteger el emprendedor de responsabilidad limitada?', 'Su vivienda habitual, si su valor no supera 300.000 € y lo inscribe en el Registro Mercantil', ['Todo su patrimonio personal', 'Solo su coche', 'Nada, responde igual que cualquier autónomo'], 'Responde de las deudas del negocio con el resto de sus bienes.'],
  ['a', 'Constitución de empresas', '¿Durante cuánto tiempo reserva la certificación negativa el nombre de la sociedad?', '6 meses (y tiene 3 meses de vigencia para otorgar la escritura)', ['1 año', '15 días', 'Para siempre'], 'Si caduca, hay que pedir una nueva certificación.'],
  ['a', 'Constitución de empresas', '¿Qué plazo hay para presentar a inscripción en el Registro Mercantil la escritura de constitución de una sociedad de capital?', '2 meses desde su otorgamiento', ['15 días', '1 año', 'No hay plazo'], 'Los administradores responden de los daños que cause el retraso.'],
  ['a', 'Constitución de empresas', '¿Paga hoy el ITPAJD la constitución de una sociedad (operaciones societarias)?', 'No, está exenta, aunque hay que presentar la autoliquidación', ['Sí, el 1 % del capital', 'Sí, el 21 % del capital', 'Solo las sociedades anónimas'], 'La constitución de sociedades está exenta desde 2010.'],
  ['a', 'Constitución de empresas', '¿Qué diferencia hay entre una escritura y un acta notarial?', 'La escritura recoge declaraciones de voluntad y negocios jurídicos; el acta deja constancia de hechos', ['Son lo mismo', 'El acta la firma un juez', 'La escritura solo sirve para los testamentos'], 'Las pólizas recogen actos y contratos mercantiles intervenidos por notario.'],
  ['a', 'Constitución de empresas', '¿Qué ventaja tiene constituir una SL con estatutos tipo por vía telemática?', 'Es más rápida y los aranceles de notaría y registro son reducidos', ['Permite no pagar nunca impuestos', 'Permite tener capital negativo', 'Evita tener administrador'], 'Los estatutos tipo son un modelo oficial aprobado por el Ministerio de Justicia.'],
  // ---- U3 · Funcionamiento de las entidades ----
  ['b', 'Documentos societarios', '¿Qué libros contables son obligatorios para todo empresario según el Código de Comercio?', 'El libro Diario y el libro de Inventarios y Cuentas anuales', ['El libro Mayor y el de caja', 'Solo el libro de actas', 'El libro de visitas'], 'Las sociedades tienen además el libro de actas y el de registro de socios o de acciones nominativas.'],
  ['b', 'Documentos societarios', '¿Durante cuánto tiempo hay que conservar los libros, la correspondencia y los justificantes contables?', '6 años desde el último asiento', ['1 año', '4 años', '10 años'], 'Lo establece el artículo 30 del Código de Comercio.'],
  ['b', 'Documentos societarios', '¿Qué documento recoge lo tratado y los acuerdos adoptados en una junta de socios?', 'El acta', ['La convocatoria', 'La escritura de constitución', 'El balance'], 'Las actas se transcriben en el libro de actas.'],
  ['b', 'Documentos societarios', '¿Con cuánta antelación mínima hay que convocar la junta general de una sociedad limitada?', '15 días', ['1 mes', '3 días', '2 meses'], 'En la sociedad anónima la antelación mínima es de 1 mes.'],
  ['b', 'Documentos societarios', '¿Qué principio ambiental obliga a quien causa un daño al medio ambiente a repararlo?', 'Quien contamina paga', ['Quien llega primero gana', 'Prevenir es curar', 'El que calla otorga'], 'Es la base de la responsabilidad medioambiental de las empresas.'],
  ['a', 'Documentos societarios', '¿En qué plazo deben legalizarse telemáticamente los libros obligatorios en el Registro Mercantil?', 'En los 4 meses siguientes al cierre del ejercicio', ['Antes de empezar el ejercicio', 'En los 15 días siguientes al cierre', 'En el plazo de un año'], 'Con un ejercicio que cierra el 31 de diciembre, el plazo termina el 30 de abril.'],
  ['a', 'Documentos societarios', '¿En qué plazo debe celebrarse la junta general ordinaria que aprueba las cuentas?', 'En los 6 primeros meses de cada ejercicio', ['En el primer mes', 'En cualquier momento del año', 'Antes de que acabe el ejercicio'], 'Los administradores deben formular las cuentas en los 3 meses siguientes al cierre.'],
  ['a', 'Documentos societarios', '¿En qué plazo hay que depositar las cuentas anuales en el Registro Mercantil?', 'En el mes siguiente a su aprobación', ['En 6 meses', 'En 15 días desde el cierre', 'No hay que depositarlas'], 'Si no se depositan, el Registro cierra la hoja registral de la sociedad.'],
  ['a', 'Documentos societarios', '¿Qué libro debe llevar una sociedad limitada para anotar quiénes son sus socios y sus participaciones?', 'El libro registro de socios', ['El libro registro de acciones nominativas', 'El libro Diario', 'El libro de facturas emitidas'], 'La sociedad anónima con acciones nominativas lleva el libro registro de acciones nominativas.'],
  ['a', 'Documentos societarios', '¿Qué norma internacional certifica el sistema de gestión ambiental de una empresa?', 'ISO 14001', ['ISO 9001', 'ISO 27001', 'ISO 45001'], 'La ISO 9001 es de calidad; la 45001, de seguridad y salud en el trabajo.'],
  // ---- U4 · Contratación privada ----
  ['b', 'Contratación privada', '¿Qué parte de un contrato recoge los pactos concretos entre las partes?', 'Las cláusulas o estipulaciones', ['El encabezamiento', 'La comparecencia', 'El pie de firma'], 'Antes aparecen el lugar y la fecha, la identificación de las partes y la exposición de antecedentes.'],
  ['b', 'Contratación privada', '¿Es válido un contrato celebrado por internet?', 'Sí, produce los mismos efectos que uno en papel cuando hay consentimiento y se cumplen los requisitos', ['No, siempre debe firmarse en papel', 'Solo si lo autoriza un juez', 'Solo entre empresas'], 'La contratación electrónica se regula en la Ley 34/2002 de servicios de la sociedad de la información.'],
  ['b', 'Contratación privada', '¿Qué organismo público emite certificados digitales gratuitos para personas físicas?', 'La Fábrica Nacional de Moneda y Timbre (FNMT)', ['El Banco de España', 'La Dirección General de Tráfico', 'El Registro Civil'], 'El DNI electrónico también incorpora certificados de firma.'],
  ['b', 'Contratación privada', '¿Cómo deben presentar sus facturas las empresas proveedoras de las Administraciones públicas?', 'En formato electrónico, a través de FACe u otro punto general de entrada', ['En papel, por correo certificado', 'Por WhatsApp', 'Como quieran'], 'Lo exige la Ley 25/2013 de impulso de la factura electrónica.'],
  ['a', 'Contratación privada', '¿Qué puede hacer una persona menor emancipada?', 'Regir su persona y sus bienes como si fuera mayor, salvo, entre otras cosas, vender o gravar inmuebles sin el consentimiento de sus progenitores', ['Nada sin permiso de sus progenitores', 'Lo mismo que una persona mayor de edad, sin ninguna limitación', 'Solo firmar contratos de trabajo'], 'La emancipación es posible desde los 16 años.'],
  ['a', 'Contratación privada', '¿Qué es un contrato anulable?', 'Un contrato válido mientras no se impugne, que tiene un vicio del consentimiento o lo firma alguien con capacidad limitada', ['Un contrato que nunca ha existido', 'Un contrato que todavía no se ha firmado', 'Un contrato que no tiene precio'], 'El contrato nulo, en cambio, no produce efectos desde el principio.'],
  ['a', 'Contratación privada', '¿Qué es un contrato de franquicia?', 'Aquel en que una empresa cede a otra el uso de su marca y su forma de negocio a cambio de una contraprestación', ['El alquiler de un local con opción a compra', 'La venta de una empresa completa', 'Un préstamo sin intereses'], 'Es un contrato mercantil atípico muy extendido en el comercio.'],
  ['a', 'Contratación privada', '¿Qué es el contrato de leasing?', 'Un arrendamiento financiero de un bien con opción de compra al final', ['La cesión de facturas a una entidad financiera', 'Un alquiler sin opción de compra que incluye mantenimiento', 'Un seguro de crédito'], 'El renting es un alquiler sin opción de compra; el factoring es la cesión de facturas.'],
  // ---- U5 · Gobierno y Administración General del Estado ----
  ['b', 'Administración del Estado', '¿Quiénes forman el Gobierno?', 'El presidente, los vicepresidentes, en su caso, y los ministros', ['Los diputados y senadores', 'Los presidentes de las comunidades autónomas', 'Los jueces del Tribunal Supremo'], 'Se reúnen en el Consejo de Ministros.'],
  ['b', 'Administración del Estado', '¿Quién representa al Gobierno en cada comunidad autónoma?', 'El delegado o delegada del Gobierno', ['El presidente de la comunidad', 'El subdelegado del Gobierno', 'El alcalde de la capital'], 'En cada provincia hay además un subdelegado del Gobierno, salvo en las comunidades uniprovinciales.'],
  ['b', 'Administración del Estado', '¿Qué órgano es el supremo órgano consultivo del Gobierno?', 'El Consejo de Estado', ['El Consejo de Ministros', 'El Consejo General del Poder Judicial', 'El Tribunal Constitucional'], 'Emite dictámenes, por ejemplo, sobre reglamentos o revisión de oficio de actos nulos.'],
  ['b', 'Administración del Estado', '¿Qué órganos representan a España en otros países?', 'Las embajadas y los consulados', ['Las delegaciones del Gobierno', 'Las cámaras de comercio', 'Los ayuntamientos'], 'Las representaciones permanentes actúan ante organizaciones internacionales, como la UE.'],
  ['a', 'Administración del Estado', '¿Qué órganos de un ministerio son órganos superiores?', 'El ministro y los secretarios de Estado', ['Los subsecretarios y los directores generales', 'Los subdirectores generales', 'Los jefes de servicio'], 'Subsecretarios, secretarios generales, secretarios generales técnicos, directores generales y subdirectores generales son órganos directivos.'],
  ['a', 'Administración del Estado', '¿Qué órgano dirige los servicios comunes de un ministerio?', 'La Subsecretaría', ['La Secretaría de Estado', 'La Delegación del Gobierno', 'El Consejo de Estado'], 'De la Subsecretaría depende la Secretaría General Técnica.'],
  ['a', 'Administración del Estado', '¿Qué órgano hace el control interno de la gestión económica de la Administración del Estado?', 'La Intervención General de la Administración del Estado (IGAE)', ['El Tribunal de Cuentas', 'El Banco de España', 'El Defensor del Pueblo'], 'El Tribunal de Cuentas hace el control externo y depende de las Cortes Generales.'],
  ['a', 'Administración del Estado', '¿Qué tipo de entidad es el Servicio Público de Empleo Estatal (SEPE)?', 'Un organismo autónomo', ['Una sociedad mercantil estatal', 'Una entidad pública empresarial', 'Una fundación privada'], 'Los organismos autónomos forman parte del sector público institucional estatal.'],
  // ---- U6 · Comunidades autónomas y entidades locales ----
  ['b', 'Comunidades y entidades locales', '¿Cuál es la norma institucional básica de cada comunidad autónoma?', 'Su Estatuto de Autonomía', ['La Constitución', 'El reglamento de su Parlamento', 'Una orden ministerial'], 'Los Estatutos se aprueban por ley orgánica.'],
  ['b', 'Comunidades y entidades locales', '¿Cuántas comunidades autónomas hay en España?', '17, además de las ciudades autónomas de Ceuta y Melilla', ['19, contando Ceuta y Melilla como comunidades', '15', '50'], 'Hay 50 provincias.'],
  ['b', 'Comunidades y entidades locales', '¿Quién gobierna y administra un municipio?', 'El ayuntamiento, formado por el alcalde o alcaldesa y los concejales', ['La diputación provincial', 'El delegado del Gobierno', 'El Parlamento autonómico'], 'Los concejales se eligen por sufragio universal y ellos eligen a la alcaldía.'],
  ['b', 'Comunidades y entidades locales', '¿Qué es una mancomunidad?', 'Una asociación voluntaria de municipios para prestar juntos algunos servicios', ['Una comunidad de propietarios', 'Un barrio de una ciudad', 'Un tipo de cooperativa'], 'Por ejemplo, para la recogida de residuos o el abastecimiento de agua.'],
  ['b', 'Comunidades y entidades locales', '¿Qué órgano gobierna y administra la provincia?', 'La diputación provincial', ['La subdelegación del Gobierno', 'El ayuntamiento de la capital', 'El Senado'], 'En Canarias existen además los cabildos insulares, y en Baleares los consejos insulares.'],
  ['a', 'Comunidades y entidades locales', '¿Qué municipios funcionan en régimen de concejo abierto?', 'Los de menos de 100 habitantes y los que lo tengan por tradición', ['Los de más de 50.000 habitantes', 'Las capitales de provincia', 'Ninguno, desapareció en 1978'], 'En el concejo abierto el gobierno corresponde a la alcaldía y a una asamblea vecinal.'],
  ['a', 'Comunidades y entidades locales', '¿En qué municipios es obligatoria la Junta de Gobierno Local?', 'En los de más de 5.000 habitantes', ['En todos', 'Solo en los de más de 100.000 habitantes', 'Solo en las capitales de provincia'], 'En los demás existe si lo decide el Pleno o el reglamento orgánico.'],
  ['a', 'Comunidades y entidades locales', '¿Cómo se eligen los diputados provinciales?', 'De forma indirecta, entre los concejales de los municipios de la provincia', ['Por sufragio universal directo', 'Los nombra el Gobierno', 'Los elige el Parlamento autonómico'], 'Ellos eligen al presidente o presidenta de la diputación.'],
  ['a', 'Comunidades y entidades locales', '¿Qué servicio deben prestar todos los municipios, sea cual sea su población?', 'Alumbrado público, cementerio, recogida de residuos y abastecimiento de agua, entre otros', ['Transporte colectivo urbano', 'Biblioteca pública', 'Protección civil'], 'La biblioteca es obligatoria desde 5.000 habitantes, la protección civil desde 20.000 y el transporte urbano desde 50.000.'],
  ['a', 'Comunidades y entidades locales', '¿Qué órgano culmina la organización judicial en el territorio de una comunidad autónoma?', 'El Tribunal Superior de Justicia', ['El Tribunal Supremo', 'La Audiencia Nacional', 'El Consejo de Gobierno'], 'Sin perjuicio de la jurisdicción del Tribunal Supremo.'],
  // ---- La Rioja ----
  ['b', 'La Rioja', '¿Cuál es la norma institucional básica de La Rioja?', 'El Estatuto de Autonomía de La Rioja', ['La Constitución de La Rioja', 'El Fuero de Nájera', 'La Ley de Bases de Régimen Local'], 'Se aprobó por la Ley Orgánica 3/1982.'],
  ['b', 'La Rioja', '¿Dónde se publican las leyes y disposiciones de la Comunidad Autónoma de La Rioja?', 'En el Boletín Oficial de La Rioja (BOR)', ['Solo en el BOE', 'En el Diario Oficial de la UE', 'En el tablón del Ayuntamiento de Logroño'], 'Las leyes autonómicas se publican también en el BOE.'],
  ['b', 'La Rioja', '¿Qué órgano aprueba las leyes de La Rioja?', 'El Parlamento de La Rioja', ['El Gobierno de La Rioja', 'El Ayuntamiento de Logroño', 'La Diputación de La Rioja'], 'El Gobierno de La Rioja ejerce el poder ejecutivo.'],
  ['b', 'La Rioja', 'Muchos pueblos de La Rioja tienen menos de 100 habitantes. ¿Cómo se gobiernan?', 'En concejo abierto, con la alcaldía y la asamblea vecinal', ['Con un pleno de 21 concejales', 'Los gobierna directamente el Parlamento de La Rioja', 'Con una Junta de Gobierno Local obligatoria'], 'Es un régimen municipal especial para municipios muy pequeños.'],
  ['a', 'La Rioja', '¿Por qué La Rioja no tiene diputación provincial?', 'Porque es una comunidad uniprovincial y la Comunidad Autónoma asume las competencias de la diputación', ['Porque se suprimió por sentencia', 'Porque la sustituye el Ayuntamiento de Logroño', 'Sí la tiene, en Nájera'], 'Lo mismo ocurre en otras comunidades uniprovinciales, como Cantabria o Murcia.'],
  ['a', 'La Rioja', '¿Por qué no hay subdelegado del Gobierno en La Rioja?', 'Porque es uniprovincial: el delegado del Gobierno en La Rioja asume esas funciones', ['Porque lo sustituye el alcalde de Logroño', 'Sí lo hay, en cada comarca', 'Porque La Rioja no forma parte de la Administración del Estado'], 'En las comunidades con varias provincias hay un subdelegado en cada una.'],
  ['a', 'La Rioja', 'Nájera tiene más de 5.000 habitantes. ¿Qué órgano municipal es obligatorio en su ayuntamiento, además de la alcaldía y el pleno?', 'La Junta de Gobierno Local', ['La diputación', 'El concejo abierto', 'El consejo insular'], 'También debe prestar el servicio de biblioteca pública, obligatorio desde 5.000 habitantes.'],
  ['a', 'La Rioja', '¿Dónde tiene su sede el Tribunal Superior de Justicia de La Rioja?', 'En Logroño', ['En Nájera', 'En Calahorra', 'En Madrid'], 'Culmina la organización judicial en el territorio de la comunidad.'],
  // ---- U7 · Unión Europea ----
  ['b', 'Unión Europea', '¿Qué día se celebra el Día de Europa?', 'El 9 de mayo', ['El 12 de octubre', 'El 1 de enero', 'El 6 de diciembre'], 'Recuerda la Declaración Schuman de 1950, origen de la integración europea.'],
  ['b', 'Unión Europea', '¿Cuál es el lema de la Unión Europea?', '"Unida en la diversidad"', ['"Libertad, igualdad, fraternidad"', '"Plus ultra"', '"Todos para uno"'], 'Otros símbolos son la bandera azul con 12 estrellas, el himno (la Oda a la Alegría) y el euro.'],
  ['b', 'Unión Europea', '¿En qué año entró España en las Comunidades Europeas?', '1986', ['1978', '1992', '2002'], 'Ese mismo año entró también Portugal.'],
  ['b', 'Unión Europea', '¿Qué tratado creó la Unión Europea?', 'El Tratado de Maastricht (1992)', ['El Tratado de París (1951)', 'El Tratado de Roma (1957)', 'El Tratado de Lisboa (2007)'], 'El de París creó la CECA; los de Roma, la CEE y el Euratom; el de Lisboa reformó la UE.'],
  ['a', 'Unión Europea', '¿Qué forma el derecho originario de la UE?', 'Los tratados constitutivos y sus modificaciones', ['Los reglamentos y las directivas', 'Las sentencias de los tribunales nacionales', 'Las recomendaciones de la Comisión'], 'El derecho derivado lo forman los actos que aprueban las instituciones: reglamentos, directivas, decisiones, recomendaciones y dictámenes.'],
  ['a', 'Unión Europea', '¿Qué institución controla la correcta recaudación y gasto de los fondos de la UE?', 'El Tribunal de Cuentas Europeo', ['El Tribunal de Justicia de la UE', 'El Banco Central Europeo', 'El Comité de las Regiones'], 'Tiene su sede en Luxemburgo.'],
  ['a', 'Unión Europea', '¿Cada cuánto tiempo cambia la presidencia del Consejo de la UE entre los Estados miembros?', 'Cada 6 meses', ['Cada año', 'Cada 5 años', 'Cada 2 años y medio'], 'El presidente del Consejo Europeo, en cambio, tiene un mandato de dos años y medio renovable una vez.'],
  ['a', 'Unión Europea', '¿Qué órganos consultivos representan a los agentes económicos y sociales y a los entes regionales y locales?', 'El Comité Económico y Social Europeo y el Comité Europeo de las Regiones', ['El Consejo Europeo y la Comisión', 'El BCE y el BEI', 'El Parlamento Europeo y el Defensor del Pueblo Europeo'], 'Emiten dictámenes antes de que se aprueben muchas normas.'],
  // ---- U8 · Acto administrativo ----
  ['b', 'Acto administrativo', 'Por regla general, ¿desde cuándo producen efectos los actos administrativos?', 'Desde la fecha en que se dictan, salvo que se disponga otra cosa', ['Desde que los aprueba un juez', 'Un año después de dictarse', 'Solo cuando la persona interesada los acepta'], 'Se presumen válidos; algunos solo son eficaces cuando se notifican o publican.'],
  ['b', 'Acto administrativo', '¿Qué es un acto presunto?', 'El que se entiende producido por silencio administrativo, sin resolución expresa', ['El que se dicta por escrito', 'El que firma el ministro', 'El que no se puede recurrir'], 'El acto expreso es el que la Administración dicta de forma explícita.'],
  ['b', 'Acto administrativo', '¿Cuál es el plazo máximo para cursar la notificación de un acto desde que se dicta?', '10 días', ['1 mes', '3 días', '6 meses'], 'La notificación debe incluir el texto íntegro y los recursos que proceden.'],
  ['b', 'Acto administrativo', '¿Qué es un acto firme?', 'El que ya no se puede recurrir en vía ordinaria porque ha pasado el plazo', ['El que tiene la firma del funcionario', 'El que se publica en el BOE', 'El que favorece al interesado'], 'Contra los actos firmes solo cabe, en casos tasados, el recurso extraordinario de revisión.'],
  ['b', 'Acto administrativo', '¿Qué debe hacer la Administración del Estado antes de que empiece cada año en relación con los plazos?', 'Publicar en el BOE el calendario de días inhábiles', ['Publicar la lista de funcionarios', 'Suspender todos los plazos en enero', 'Pedir permiso a las Cortes'], 'Las comunidades autónomas publican el suyo en su boletín oficial.'],
  ['a', 'Acto administrativo', '¿Cuánto se puede ampliar como máximo un plazo administrativo?', 'Hasta la mitad del plazo inicial', ['Hasta el doble', 'Un mes más', 'No se puede ampliar'], 'La ampliación debe acordarse antes de que venza el plazo y no se puede recurrir.'],
  ['a', 'Acto administrativo', '¿Qué efecto tiene la tramitación de urgencia de un procedimiento?', 'Reduce a la mitad los plazos, salvo los de presentación de solicitudes y recursos', ['Duplica los plazos', 'Suprime el trámite de audiencia', 'Obliga a resolver en 24 horas'], 'Puede acordarse de oficio o a petición de la persona interesada por razones de interés público.'],
  ['a', 'Acto administrativo', '¿Qué diferencia hay entre un acto reglado y uno discrecional?', 'En el reglado la ley fija qué debe decidirse; en el discrecional la Administración puede elegir entre varias soluciones válidas', ['El reglado es oral y el discrecional escrito', 'El discrecional no se puede motivar', 'No hay diferencia'], 'Los actos discrecionales deben estar motivados.'],
  ['a', 'Acto administrativo', '¿Qué ocurre si no se puede practicar una notificación en papel tras dos intentos?', 'Se publica un anuncio en el Boletín Oficial del Estado (Tablón Edictal Único)', ['Se archiva el procedimiento', 'Se considera que el interesado ha aceptado', 'Se envía por WhatsApp'], 'Los dos intentos deben hacerse en horas distintas dentro de los tres días siguientes.'],
  ['a', 'Acto administrativo', 'Si un plazo se fija en horas, ¿cuál es su duración máxima?', '24 horas; si es mayor, se expresa en días', ['48 horas', '72 horas', 'No tiene límite'], 'Las horas se cuentan de hora en hora y minuto a minuto, y son hábiles las de los días hábiles.'],
  // ---- U9 · Procedimiento administrativo ----
  ['b', 'Procedimiento', '¿Cuál es el orden de las fases del procedimiento administrativo?', 'Iniciación, ordenación, instrucción y finalización', ['Instrucción, iniciación, finalización y ordenación', 'Iniciación, finalización, instrucción y ordenación', 'Ordenación, iniciación, finalización e instrucción'], 'Después puede venir la ejecución del acto.'],
  ['b', 'Procedimiento', '¿Cómo puede iniciarse un procedimiento administrativo?', 'De oficio o a solicitud de la persona interesada', ['Solo de oficio', 'Solo por orden de un juez', 'Solo por denuncia'], 'De oficio puede iniciarse por propia iniciativa, orden superior, petición razonada de otro órgano o denuncia.'],
  ['b', 'Procedimiento', '¿Quién es interesado en un procedimiento administrativo?', 'Quien lo promueve o quien tiene derechos o intereses legítimos que pueden resultar afectados', ['Solo el funcionario que lo tramita', 'Cualquier persona que lo pida, sin más', 'Solo las empresas'], 'Puede actuar por sí mismo o por medio de representante.'],
  ['a', 'Procedimiento', 'En un procedimiento iniciado a solicitud, ¿en qué casos el silencio es desestimatorio (negativo)?', 'En el derecho de petición, el dominio público, las actividades que dañan el medio ambiente, la responsabilidad patrimonial y los recursos, entre otros', ['Nunca, siempre es positivo', 'Siempre, salvo que lo diga un juez', 'Solo cuando se trata de empresas'], 'Fuera de esas excepciones, la regla general es el silencio positivo.'],
  ['a', 'Procedimiento', 'En un procedimiento sancionador iniciado de oficio, ¿qué ocurre si vence el plazo sin resolución?', 'El procedimiento caduca', ['La sanción se considera impuesta', 'Se duplica el plazo', 'La persona interesada debe pagar igualmente'], 'Si el procedimiento de oficio podía dar algo favorable al interesado, el silencio es desestimatorio.'],
  ['a', 'Procedimiento', '¿Cuáles son formas de terminar un procedimiento además de la resolución?', 'El desistimiento, la renuncia, la caducidad, la imposibilidad material de continuar y la terminación convencional', ['El aplazamiento y la prórroga', 'La notificación y la publicación', 'La subsanación y la mejora'], 'El desistimiento afecta a la solicitud; la renuncia, al derecho.'],
  ['a', 'Procedimiento', '¿Qué efecto tiene el silencio positivo?', 'Equivale a una resolución que pone fin al procedimiento; la Administración solo puede confirmarla después', ['Ninguno, hay que esperar siempre la resolución', 'Permite solo recurrir', 'Obliga a empezar de nuevo'], 'El silencio negativo, en cambio, solo permite interponer los recursos que procedan.'],
  // ---- U10 · Recursos ----
  ['b', 'Recursos', '¿Contra qué actos se presenta el recurso de alzada?', 'Contra los que no ponen fin a la vía administrativa, ante el órgano superior jerárquico', ['Contra las sentencias', 'Contra las leyes', 'Contra los actos que ponen fin a la vía administrativa'], 'El plazo es de 1 mes si el acto es expreso.'],
  ['b', 'Recursos', '¿Qué tribunales controlan la actuación de las Administraciones públicas?', 'Los del orden contencioso-administrativo', ['Los del orden penal', 'Los del orden social', 'El Tribunal de Cuentas'], 'Se regula en la Ley 29/1998 de la jurisdicción contencioso-administrativa.'],
  ['b', 'Recursos', '¿Qué es la revisión de oficio?', 'Que la propia Administración anule sus actos nulos sin necesidad de recurso', ['Que un juez revise un acto', 'Que la persona interesada recurra', 'Que el BOE corrija una errata'], 'Para declarar la nulidad hace falta dictamen favorable del Consejo de Estado u órgano consultivo autonómico.'],
  ['a', 'Recursos', '¿Qué plazo tiene la Administración para resolver un recurso de alzada?', '3 meses; si no resuelve, se entiende desestimado', ['1 mes', '6 meses', '10 días'], 'Si el recurso es contra una desestimación por silencio, el nuevo silencio es estimatorio.'],
  ['a', 'Recursos', '¿Qué plazo tiene la Administración para resolver un recurso de reposición?', '1 mes', ['3 meses', '15 días', '6 meses'], 'El plazo para interponerlo también es de 1 mes si el acto es expreso.'],
  ['a', 'Recursos', '¿Contra qué actos cabe el recurso extraordinario de revisión?', 'Contra actos firmes en vía administrativa, solo por causas tasadas como error de hecho o documentos nuevos', ['Contra cualquier acto, en cualquier momento', 'Contra las leyes', 'Contra los actos de trámite'], 'Plazo: 4 años si es por error de hecho; 3 meses en los demás casos.'],
  ['a', 'Recursos', '¿Qué Sala del Tribunal Supremo conoce de lo contencioso-administrativo?', 'La Sala Tercera', ['La Sala Primera', 'La Sala Segunda', 'La Sala Cuarta'], 'La Primera es de lo civil, la Segunda de lo penal y la Cuarta de lo social.'],
  ['a', 'Recursos', '¿Qué es la declaración de lesividad?', 'El acto por el que la Administración declara que un acto suyo anulable y favorable perjudica el interés público, para poder impugnarlo ante los tribunales', ['La anulación directa de un acto nulo', 'Una sanción', 'Una forma de notificar'], 'Debe hacerse en los 4 años siguientes a que se dictó el acto.'],
  // ---- U11 · Documentos ante la Administración ----
  ['b', 'Documentos administrativos', '¿Tienes que volver a aportar a la Administración documentos que ya tiene en su poder?', 'No, es un derecho no tener que presentarlos', ['Sí, siempre en original', 'Sí, compulsados ante notario', 'Solo si son electrónicos'], 'La Administración debe consultarlos por sus propios medios.'],
  ['b', 'Documentos administrativos', '¿Cuándo funciona el registro electrónico de una Administración?', 'Todos los días del año, las 24 horas', ['De lunes a viernes de 9:00 a 14:00', 'Solo los días hábiles', 'Solo en horario de oficina'], 'Lo presentado en día inhábil se entiende presentado a primera hora del primer día hábil siguiente.'],
  ['b', 'Documentos administrativos', '¿Dónde se puede presentar un documento dirigido a la Administración?', 'En su registro electrónico, en las oficinas de asistencia en materia de registros, en Correos o en las oficinas consulares', ['Solo en la ventanilla del órgano que lo tramita', 'Solo en el BOE', 'En cualquier comercio'], 'En Correos se presenta en sobre abierto para que se selle.'],
  ['b', 'Documentos administrativos', '¿Qué es la sede electrónica?', 'La dirección web desde la que una Administración ofrece sus trámites y servicios de forma segura', ['El edificio principal de un ministerio', 'El correo personal del funcionario', 'Una red social oficial'], 'El Punto de Acceso General permite llegar a todas ellas.'],
  ['a', 'Documentos administrativos', '¿Qué es una declaración responsable?', 'Un documento en el que la persona interesada manifiesta que cumple los requisitos para ejercer una actividad, lo que le permite empezar desde su presentación', ['Una multa', 'Un certificado que expide la Administración', 'Un recurso extraordinario'], 'La Administración puede comprobar después que es cierto lo declarado.'],
  ['a', 'Documentos administrativos', '¿Cómo se acredita una resolución producida por silencio administrativo?', 'Con cualquier medio de prueba, incluido el certificado acreditativo del silencio, que se expide de oficio en 15 días', ['No se puede acreditar', 'Con una sentencia', 'Con un acta notarial obligatoria'], 'Antes se llamaba certificado de acto presunto.'],
  ['a', 'Documentos administrativos', '¿Qué es la Carpeta Ciudadana?', 'Un espacio personal electrónico para consultar tus expedientes, notificaciones y datos ante la Administración', ['Un archivador en papel del ayuntamiento', 'Una asociación vecinal', 'El buzón de sugerencias del BOE'], 'Se accede con Cl@ve, certificado digital o DNI electrónico.'],
  ['a', 'Documentos administrativos', '¿Qué tipo de documento administrativo es un informe?', 'Un documento de juicio, que expresa una opinión técnica o jurídica para ayudar a decidir', ['Un documento de decisión', 'Un documento de transmisión', 'Un documento de la ciudadanía'], 'Las resoluciones son de decisión; las notificaciones, de transmisión; los certificados y actas, de constancia.'],
  // ---- U12 · Contratación administrativa ----
  ['b', 'Contratación pública', '¿Qué ley regula los contratos del sector público?', 'La Ley 9/2017 de Contratos del Sector Público', ['La Ley 39/2015', 'El Código Civil', 'La Ley 31/1995'], 'Transpone las directivas europeas de contratación pública.'],
  ['b', 'Contratación pública', '¿En qué procedimiento de adjudicación puede presentar oferta cualquier empresa interesada?', 'En el procedimiento abierto', ['En el restringido', 'En el negociado sin publicidad', 'En el diálogo competitivo'], 'En el restringido solo pueden presentar oferta las empresas seleccionadas tras pedirlo.'],
  ['b', 'Contratación pública', '¿Dónde publican las Administraciones sus licitaciones?', 'En su perfil del contratante, en la Plataforma de Contratación del Sector Público', ['Solo en los periódicos', 'En el tablón de la empresa adjudicataria', 'No se publican'], 'Así cualquier empresa puede conocerlas y presentarse.'],
  ['b', 'Contratación pública', '¿Qué criterio general se usa para adjudicar un contrato público?', 'La mejor relación calidad-precio', ['El orden de llegada de las ofertas', 'El sorteo', 'La antigüedad de la empresa'], 'Puede valorarse solo el precio, pero lo habitual es combinar varios criterios.'],
  ['a', 'Contratación pública', '¿Qué importe máximo tiene un contrato menor de obras?', 'Menos de 40.000 € (sin IVA)', ['Menos de 15.000 € (sin IVA)', 'Menos de 100.000 €', 'Menos de 5.000 €'], 'Para suministros y servicios el límite es de 15.000 € sin IVA; su duración máxima es de 1 año sin prórroga.'],
  ['a', 'Contratación pública', '¿Qué porcentaje es, como regla general, la garantía definitiva?', 'El 5 % del precio de adjudicación, sin IVA', ['El 3 % del presupuesto base', 'El 10 % del precio con IVA', 'El 21 % del precio'], 'La garantía provisional no es obligatoria y no puede superar el 3 % del presupuesto base de licitación.'],
  ['a', 'Contratación pública', '¿Qué documentos fijan las condiciones jurídicas y técnicas de un contrato público?', 'El pliego de cláusulas administrativas particulares y el de prescripciones técnicas', ['El contrato de trabajo y la nómina', 'La escritura y los estatutos', 'La factura y el albarán'], 'Forman parte del expediente de contratación.'],
  ['a', 'Contratación pública', '¿Cómo se extinguen los contratos del sector público?', 'Por cumplimiento o por resolución', ['Solo por sentencia judicial', 'Por silencio administrativo', 'Al cambiar el Gobierno'], 'La resolución procede por causas como el incumplimiento o la demora del contratista.'],
]);

const BRANCHES = {
  CON: { label: 'Derecho constitucional', why: 'Organización del Estado y derechos fundamentales (derecho público).' },
  ADM: { label: 'Derecho administrativo', why: 'Organización y actuación de las Administraciones públicas (derecho público).' },
  PEN: { label: 'Derecho penal', why: 'Delitos y penas (derecho público).' },
  TRI: { label: 'Derecho tributario', why: 'Impuestos y obligaciones con Hacienda (derecho público).' },
  CIV: { label: 'Derecho civil', why: 'Relaciones entre particulares: personas, familia, bienes, contratos, herencias (derecho privado).' },
  MER: { label: 'Derecho mercantil', why: 'Empresarios, sociedades y actos de comercio (derecho privado).' },
};
const branchCase = classifyGen('gdje-rm', {
  tag: 'Derecho', question: '¿A qué rama del derecho pertenece?', cats: BRANCHES, order: ['CON', 'ADM', 'PEN', 'TRI', 'CIV', 'MER'],
  rows: [
    ['b', 'CIV', 'Dos hermanos firman el reparto de la herencia de sus padres.'],
    ['b', 'PEN', 'Una persona es juzgada por robar en una tienda.'],
    ['b', 'TRI', 'Una empresa presenta la declaración trimestral del IVA.'],
    ['b', 'MER', 'Tres socios constituyen una sociedad limitada.'],
    ['b', 'ADM', 'Un ayuntamiento concede una licencia de apertura a una cafetería.'],
    ['b', 'CON', 'Se discute si una ley respeta el derecho a la libertad de expresión.'],
    ['a', 'CIV', 'Una pareja firma un contrato de alquiler de su vivienda habitual.'],
    ['a', 'MER', 'Una empresa endosa una letra de cambio a su banco.'],
    ['a', 'ADM', 'Una persona recurre en alzada la denegación de una beca.'],
    ['a', 'TRI', 'Hacienda inicia una inspección del impuesto sobre sociedades de una empresa.'],
    ['a', 'CON', 'El Congreso debate la investidura del presidente del Gobierno.'],
    ['a', 'PEN', 'Un administrador es acusado de apropiarse del dinero de la sociedad.'],
  ],
});

const PLACES = {
  RM: { label: 'Registro Mercantil', why: 'Inscripción de la sociedad, legalización de libros y depósito de cuentas.' },
  AEAT: { label: 'Agencia Tributaria', why: 'NIF, declaración censal (modelos 036 y 037) e impuestos.' },
  SS: { label: 'Seguridad Social', why: 'Inscripción de la empresa, código de cuenta de cotización y altas de trabajadores y autónomos.' },
  AYT: { label: 'Ayuntamiento', why: 'Licencia de actividad o de obras, o declaración responsable de apertura.' },
  NOT: { label: 'Notaría', why: 'Escrituras públicas, actas y pólizas.' },
};
const placeCase = classifyGen('gdje-tr', {
  tag: 'Constitución de empresas', question: '¿Dónde se hace este trámite?', cats: PLACES, order: ['RM', 'AEAT', 'SS', 'AYT', 'NOT'],
  rows: [
    ['b', 'NOT', 'Firmar la escritura pública de constitución de la sociedad.'],
    ['b', 'RM', 'Inscribir la sociedad para que adquiera personalidad jurídica.'],
    ['b', 'AEAT', 'Pedir el número de identificación fiscal (NIF) de la sociedad.'],
    ['b', 'SS', 'Dar de alta a la primera trabajadora contratada.'],
    ['b', 'AYT', 'Obtener la licencia para abrir el local al público.'],
    ['a', 'AEAT', 'Presentar la declaración censal de inicio de actividad (modelo 036).'],
    ['a', 'SS', 'Inscribir la empresa y obtener el código de cuenta de cotización.'],
    ['a', 'RM', 'Legalizar los libros obligatorios y depositar las cuentas anuales.'],
    ['a', 'AYT', 'Pedir la licencia de obras para reformar el local antes de abrir.'],
    ['a', 'NOT', 'Otorgar un poder para que una persona represente a la sociedad.'],
    ['a', 'SS', 'Darse de alta como trabajador autónomo en el RETA.'],
  ],
});

const CONTRACT_KIND = {
  CIV: { label: 'Contrato civil', why: 'Lo celebran particulares fuera de la actividad empresarial; se rige por el Código Civil.' },
  MER: { label: 'Contrato mercantil', why: 'Se celebra en el ámbito de la actividad empresarial o es un acto de comercio; se rige por el Código de Comercio y leyes mercantiles.' },
  ADM: { label: 'Contrato administrativo', why: 'Una de las partes es una Administración pública; se rige por la Ley de Contratos del Sector Público.' },
  LAB: { label: 'Contrato de trabajo', why: 'Una persona presta servicios por cuenta ajena a cambio de un salario; se rige por el Estatuto de los Trabajadores.' },
};
const contractKindCase = classifyGen('gdje-cm', {
  tag: 'Contratación privada', question: '¿Qué tipo de contrato es?', cats: CONTRACT_KIND, order: ['CIV', 'MER', 'ADM', 'LAB'],
  rows: [
    ['b', 'CIV', 'Una persona alquila un piso para vivir.'],
    ['b', 'MER', 'Una tienda compra camisetas al fabricante para revenderlas.'],
    ['b', 'CIV', 'Una abuela dona un anillo a su nieta.'],
    ['b', 'MER', 'Una empresa contrata un seguro para su flota de furgonetas.'],
    ['a', 'MER', 'Una empresa contrata a una agencia de transportes para llevar su mercancía a Valencia.'],
    ['a', 'MER', 'Una empresa cede sus facturas pendientes de cobro a una entidad financiera (factoring).'],
    ['a', 'CIV', 'Un particular vende su coche usado a un vecino.'],
    ['a', 'MER', 'Una cadena de restaurantes cede su marca y su forma de trabajo a otro empresario a cambio de un canon (franquicia).'],
    ['a', 'CIV', 'Una amiga presta 300 € a otra sin intereses para pagar el alquiler.'],
  ],
});

const ORGANS = {
  SUP: { label: 'Órgano superior', why: 'En los ministerios son el ministro y los secretarios de Estado.' },
  DIR: { label: 'Órgano directivo', why: 'Subsecretarios, secretarios generales, secretarios generales técnicos, directores y subdirectores generales.' },
  TER: { label: 'Órgano territorial', why: 'Delegaciones y subdelegaciones del Gobierno, y direcciones insulares.' },
  CON: { label: 'Órgano consultivo', why: 'Asesora y emite dictámenes, como el Consejo de Estado.' },
  CTR: { label: 'Órgano de control económico', why: 'Controla la gestión económica y financiera, como el Tribunal de Cuentas o la IGAE.' },
};
const organCase = classifyGen('gdje-og', {
  tag: 'Administración del Estado', question: '¿Qué tipo de órgano es?', cats: ORGANS, order: ['SUP', 'DIR', 'TER', 'CON', 'CTR'],
  rows: [
    ['b', 'SUP', 'La ministra de Hacienda.'],
    ['b', 'TER', 'La Delegación del Gobierno en La Rioja.'],
    ['b', 'CON', 'El Consejo de Estado.'],
    ['b', 'CTR', 'El Tribunal de Cuentas.'],
    ['b', 'DIR', 'Un director general de un ministerio.'],
    ['a', 'SUP', 'Un secretario de Estado.'],
    ['a', 'DIR', 'La subsecretaria de un ministerio.'],
    ['a', 'DIR', 'El secretario general técnico de un ministerio.'],
    ['a', 'TER', 'La Subdelegación del Gobierno en Zaragoza.'],
    ['a', 'CTR', 'La Intervención General de la Administración del Estado.'],
    ['a', 'CON', 'El Consejo Económico y Social.'],
  ],
});

const COMPETENCE = {
  EST: { label: 'Estado', why: 'Competencia exclusiva del Estado (artículo 149.1 de la Constitución).' },
  CA: { label: 'Comunidad autónoma', why: 'Competencia que pueden asumir las comunidades autónomas (artículo 148 de la Constitución y su Estatuto).' },
  MUN: { label: 'Municipio', why: 'Servicio o competencia propia de los municipios (Ley de Bases de Régimen Local).' },
  DIP: { label: 'Diputación provincial', why: 'Coordina y presta asistencia a los municipios de la provincia, sobre todo a los pequeños.' },
};
const competenceCase = classifyGen('gdje-cp', {
  tag: 'Comunidades y entidades locales', question: '¿Quién tiene la competencia?', cats: COMPETENCE, order: ['EST', 'CA', 'MUN', 'DIP'],
  rows: [
    ['b', 'EST', 'Defensa y Fuerzas Armadas.'],
    ['b', 'EST', 'Relaciones internacionales.'],
    ['b', 'CA', 'Promoción del turismo en su territorio.'],
    ['b', 'MUN', 'Alumbrado público y recogida de basuras.'],
    ['b', 'MUN', 'Limpieza de las calles.'],
    ['b', 'CA', 'Ferias interiores y artesanía.'],
    ['a', 'EST', 'Legislación mercantil, penal y laboral.'],
    ['a', 'EST', 'Hacienda general y deuda del Estado.'],
    ['a', 'DIP', 'Prestar asistencia técnica y económica a los municipios pequeños de la provincia.'],
    ['a', 'EST', 'Nacionalidad, inmigración y extranjería.'],
    ['a', 'CA', 'Agricultura y ganadería, de acuerdo con la ordenación general de la economía.'],
    ['a', 'CA', 'Asistencia social.'],
    ['a', 'MUN', 'Cementerio y servicios funerarios.'],
    ['a', 'MUN', 'Transporte colectivo urbano en una ciudad de más de 50.000 habitantes.'],
  ],
});

const DOCS = {
  SOL: { label: 'Solicitud', why: 'Escrito con el que la persona interesada inicia un procedimiento o pide algo a la Administración.' },
  ALE: { label: 'Alegaciones', why: 'Argumentos y pruebas que aporta la persona interesada durante el procedimiento, antes de la resolución.' },
  CER: { label: 'Certificado', why: 'Acredita hechos, actos o datos que constan en la Administración.' },
  RES: { label: 'Resolución', why: 'Decide las cuestiones planteadas y pone fin al procedimiento.' },
  OFI: { label: 'Oficio', why: 'Comunicación escrita entre órganos administrativos o con otras entidades y particulares.' },
  REC: { label: 'Recurso', why: 'Escrito con el que la persona interesada impugna un acto administrativo.' },
  INF: { label: 'Informe', why: 'Opinión técnica o jurídica que sirve para fundamentar una decisión.' },
};
const docCase = classifyGen('gdje-dc', {
  tag: 'Documentos administrativos', question: '¿Qué documento es?', cats: DOCS, order: ['SOL', 'ALE', 'CER', 'RES', 'OFI', 'REC', 'INF'],
  rows: [
    ['b', 'SOL', 'Escrito con el que una vecina pide al ayuntamiento una plaza en la escuela infantil.'],
    ['b', 'CER', 'Documento que acredita que una persona está empadronada en el municipio.'],
    ['b', 'RES', 'Documento con el que la consejería concede una ayuda y pone fin al procedimiento.'],
    ['b', 'REC', 'Escrito con el que una empresa impugna una sanción que le han impuesto.'],
    ['b', 'ALE', 'Escrito con el que un vecino aporta fotos y argumentos en un expediente sancionador antes de que se resuelva.'],
    ['a', 'OFI', 'Comunicación de la Dirección General de Empleo a la Tesorería de la Seguridad Social pidiendo un expediente.'],
    ['a', 'INF', 'Documento del arquitecto municipal que analiza si un proyecto cumple la normativa urbanística.'],
    ['a', 'CER', 'Documento firmado por el secretario del ayuntamiento que da fe del acuerdo adoptado por el pleno.'],
    ['a', 'ALE', 'Escrito presentado en el trámite de audiencia, tras ver el expediente.'],
    ['a', 'SOL', 'Instancia para participar en un proceso selectivo de auxiliares administrativos.'],
    ['a', 'RES', 'Documento en el que el órgano competente decide sobre un recurso de alzada.'],
  ],
});

const PUBLIC_CONTRACTS = {
  OBR: { label: 'Contrato de obras', why: 'Construcción, reforma o reparación de bienes inmuebles.' },
  SUM: { label: 'Contrato de suministro', why: 'Compra, alquiler o leasing de productos o bienes muebles.' },
  SER: { label: 'Contrato de servicios', why: 'Prestaciones de hacer: una actividad o un resultado distinto de una obra o un suministro.' },
  COB: { label: 'Concesión de obras', why: 'La empresa construye la obra y cobra explotándola, asumiendo el riesgo operacional.' },
  CSE: { label: 'Concesión de servicios', why: 'La empresa gestiona un servicio y cobra explotándolo, asumiendo el riesgo operacional.' },
};
const publicContractCase = classifyGen('gdje-cs', {
  tag: 'Contratación pública', question: '¿Qué tipo de contrato es?', cats: PUBLIC_CONTRACTS, order: ['OBR', 'SUM', 'SER', 'COB', 'CSE'],
  rows: [
    ['b', 'OBR', 'Un ayuntamiento contrata la construcción de un polideportivo.'],
    ['b', 'SUM', 'Una consejería compra 200 ordenadores para los institutos.'],
    ['b', 'SER', 'Un ministerio contrata la limpieza de sus oficinas.'],
    ['b', 'OBR', 'La comunidad autónoma contrata la reforma del tejado de un colegio.'],
    ['b', 'SER', 'Un ayuntamiento contrata a una empresa para organizar cursos de formación.'],
    ['a', 'COB', 'Una empresa construye una autopista y la explota cobrando peajes durante 30 años.'],
    ['a', 'CSE', 'Una empresa gestiona el autobús urbano y cobra los billetes a las personas usuarias, asumiendo el riesgo de la explotación.'],
    ['a', 'SUM', 'Un hospital alquila una máquina de resonancia magnética durante cuatro años.'],
    ['a', 'SER', 'Una diputación contrata el mantenimiento de las aplicaciones informáticas.'],
    ['a', 'COB', 'Una empresa construye un aparcamiento subterráneo y lo explota cobrando por plaza.'],
  ],
});

// ---------------------------------------------------------------------
// Más cálculos del temario
// ---------------------------------------------------------------------
calcEasy.push(
  // Tramitación de urgencia
  () => {
    const p = pick([10, 15, 20, 30]);
    const v = p / 2;
    const fmtD = (x) => (Number.isInteger(x) ? x : num(x, 1)) + ' días';
    const { options, correctIndex } = makeOptions(fmtD(v), [p, p * 2, p + 5, p - 5, Math.floor(v) - 1].filter((x) => x > 0 && x !== v).map(fmtD));
    return { text: `<span class="xl-tag">Acto administrativo</span> Un trámite tiene un plazo ordinario de <b>${p} días</b> y se acuerda la <b>tramitación de urgencia</b> del procedimiento. ¿Qué plazo queda?`,
      options, correctIndex, formula: 'Urgencia: los plazos se reducen a la mitad (salvo solicitudes y recursos)', steps: `${p} / 2 = <b>${fmtD(v)}</b>` };
  },
  // Conservación de la documentación
  () => {
    const y = rnd(2020, 2027);
    const v = y + 6;
    const { options, correctIndex } = makeOptions(String(v), [y + 4, y + 5, y + 10, y + 1].map(String));
    return { text: `<span class="xl-tag">Documentos societarios</span> El último asiento del libro Diario de una empresa es de diciembre de <b>${y}</b>. ¿Hasta qué año, como mínimo, debe conservar sus libros y justificantes?`,
      options, correctIndex, formula: 'Conservación: 6 años desde el último asiento (art. 30 del Código de Comercio)', steps: `${y} + 6 = <b>${v}</b>` };
  },
);
calcAdvanced.push(
  // Ampliación máxima de un plazo en días hábiles
  () => {
    const n = randomDate(), p = pick([10, 15]);
    const tot = p + Math.floor(p / 2), end = addWorking(n, tot);
    return dateQ('Acto administrativo', `Se notifica un requerimiento el <b>${fmtY(n)}</b> con un plazo de <b>${p} días hábiles</b>, y la Administración concede la <b>ampliación máxima</b>. ¿Cuál es el último día?${NOFEST}`,
      end, [addWorking(n, p), addWorking(n, p * 2), addDays(n, tot), addWorking(n, tot + 1)],
      'La ampliación no puede superar la mitad del plazo inicial', `${p} + ${Math.floor(p / 2)} = ${tot} días hábiles desde el día siguiente al ${fmt(n)} → <b>${fmtY(end)}</b>`);
  },
  // Garantía definitiva
  () => {
    const base = rnd(30, 900) * 1000, withVat = Math.random() < 0.5;
    const v = r2(base * 0.05);
    return moneyQ('Contratación pública', `Un contrato público se adjudica por <b>${eur(withVat ? base * 1.21 : base)}</b> ${withVat ? '<b>IVA incluido</b> (21 %)' : 'sin IVA'}. ¿Qué garantía definitiva debe constituir la empresa adjudicataria?`,
      v, [r2(base * 1.21 * 0.05), r2(base * 0.03), r2(base * 0.1), r2(base * 0.21)],
      'Garantía definitiva = 5 % del precio de adjudicación, IVA excluido', `${withVat ? `${eur(base * 1.21)} / 1,21 = ${eur(base)} · ` : ''}${eur(base)} × 5 % = <b>${eur(v)}</b>`);
  },
  // ¿Puede ser contrato menor?
  () => {
    const obra = Math.random() < 0.4, lim = obra ? 40000 : 15000;
    const base = Math.round(lim * pick([0.6, 0.75, 0.9, 1.1, 1.3]) / 100) * 100;
    const ok = base < lim;
    const what = obra ? 'unas <b>obras</b> de reforma' : pick(['un <b>servicio</b> de mantenimiento', 'el <b>suministro</b> de mobiliario']);
    const correct = ok ? `Sí, porque no llega a ${eur(lim)} sin IVA` : `No, porque supera ${eur(lim)} sin IVA`;
    const wrong = [ok ? `No, porque con IVA supera ${eur(lim)}` : `Sí, porque no llega a ${eur(obra ? 100000 : 40000)}`, `${ok ? 'No' : 'Sí'}, porque el límite es ${eur(obra ? 15000 : 40000)} sin IVA`, 'No, los ayuntamientos no pueden hacer contratos menores'];
    const { options, correctIndex } = makeOptions(correct, wrong);
    return { text: `<span class="xl-tag">Contratación pública</span> Un ayuntamiento quiere contratar ${what} por <b>${eur(base)} + IVA</b>. ¿Puede tramitarlo como <b>contrato menor</b>?`,
      options, correctIndex, formula: 'Contrato menor: obras < 40.000 €; suministros y servicios < 15.000 € (valor estimado, sin IVA)', steps: `${eur(base)} ${ok ? '<' : '≥'} ${eur(lim)} → <b>${ok ? 'sí' : 'no'} puede ser contrato menor</b>` };
  },
);

const jurCalc = (used, level = 'basic') => {
  if (level !== 'advanced' && Math.random() < 0.5) return theory(used, level);
  return pick(level === 'advanced' ? calcAdvanced : calcEasy)();
};
jurCalc.leveled = true;

const juridicoGens = [theory, theory, units, units, units, courtCase, normCase, formCase, rightsCase,
  branchCase, placeCase, contractKindCase, organCase, competenceCase, docCase, publicContractCase, jurCalc, jurCalc];
module.exports = { juridicoGens, theory, units, branchCase, placeCase, contractKindCase, organCase, competenceCase, docCase, publicContractCase, courtCase, normCase, formCase, rightsCase, calcEasy, calcAdvanced, addWorking, addMonths, nextWorking, D };
