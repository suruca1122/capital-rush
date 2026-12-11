// Bloque "IPE I · Itinerario personal para la empleabilidad I": salud laboral y prevención de riesgos,
// primeros auxilios, relación laboral, contrato, jornada, nómina, cambios y extinción del contrato,
// representación, Seguridad Social, carrera profesional y sector.
const { pick, makeOptions, bankGen, classifyGen } = require('./bank-utils');
const rrhh = require('./rrhh');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const r2 = (x) => Math.round(x * 100) / 100;
const num = (x, d = 2) => {
  const [e, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : '');
};
const eur = (x) => num(x) + ' €';
const days = (x) => (Number.isInteger(x) ? num(x, 0) : num(x, 1)) + ' días';
const pct = (x) => num(x, 1).replace(',0', '') + ' %';

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('fol', [
  // ---- Prevención de riesgos (fácil) ----
  ['b', 'Prevención', '¿Qué ley regula en España la prevención de riesgos laborales?', 'La Ley 31/1995 de Prevención de Riesgos Laborales', ['El Estatuto de los Trabajadores', 'La Ley General de la Seguridad Social', 'La Ley Orgánica de Protección de Datos'], 'La Ley 31/1995 establece los derechos y obligaciones de empresas y personas trabajadoras en materia de seguridad y salud.'],
  ['b', 'Prevención', '¿Qué es un EPI?', 'Un equipo de protección individual, como un casco, unos guantes o unas gafas', ['Un plan de evacuación del edificio', 'Un informe de evaluación de riesgos', 'Un sistema de protección colectiva, como una barandilla'], 'El EPI protege a una sola persona; se usa cuando los riesgos no se pueden evitar o limitar con medidas de protección colectiva.'],
  ['b', 'Prevención', '¿Quién debe pagar los equipos de protección individual?', 'La empresa, que los entrega gratis', ['La persona trabajadora', 'La Seguridad Social', 'A medias entre empresa y trabajador'], 'La empresa debe proporcionar gratuitamente los EPI y velar por que se usen.'],
  ['b', 'Prevención', '¿Qué significa la secuencia PAS en primeros auxilios?', 'Proteger, Avisar, Socorrer', ['Parar, Atender, Salir', 'Prevenir, Actuar, Sanar', 'Pedir ayuda, Acompañar, Señalizar'], 'Primero se protege el lugar y a uno mismo, después se avisa al 112 y por último se socorre a la víctima.'],
  ['b', 'Prevención', '¿Cuál es el teléfono único de emergencias en toda la Unión Europea?', '112', ['091', '061', '012'], 'El 112 atiende cualquier emergencia y coordina sanitarios, bomberos y policía.'],
  ['b', 'Prevención', '¿Qué se considera accidente "in itinere"?', 'El que sufre la persona trabajadora al ir o volver del trabajo por el camino habitual', ['El que ocurre durante un viaje de vacaciones', 'El que se produce dentro de la oficina', 'El que causa una enfermedad profesional'], 'El accidente in itinere se considera accidente de trabajo.'],
  ['b', 'Prevención', '¿Qué obligación tiene la empresa antes de que alguien empiece a trabajar en un puesto?', 'Evaluar los riesgos del puesto e informar y formar a la persona trabajadora', ['Hacerle un examen de idiomas', 'Pedirle un certificado de penales', 'Contratar un seguro de vida a su nombre'], 'La evaluación de riesgos, la información y la formación son obligaciones básicas de la empresa.'],
  ['b', 'Prevención', '¿Qué puede hacer una persona trabajadora ante un riesgo grave e inminente para su vida o su salud?', 'Interrumpir su actividad y abandonar el lugar de trabajo', ['Seguir trabajando hasta acabar la jornada', 'Esperar a la próxima reunión del comité', 'Nada, solo la empresa puede decidirlo'], 'Es un derecho reconocido en el artículo 21 de la Ley de Prevención de Riesgos Laborales.'],
  ['b', 'Prevención', '¿Qué daño causa con más frecuencia el trabajo continuado con ordenador si no se adopta una buena postura?', 'Trastornos musculoesqueléticos y fatiga visual', ['Quemaduras', 'Intoxicaciones', 'Pérdida de audición'], 'Para el trabajo con pantallas conviene regular silla, mesa y pantalla y hacer pausas.'],
  // ---- Prevención de riesgos (avanzado) ----
  ['a', 'Prevención', '¿Quién designa a los delegados de prevención?', 'Los representantes del personal, de entre ellos mismos', ['La empresa, libremente', 'La Inspección de Trabajo', 'El servicio de prevención ajeno'], 'Los delegados de prevención son representantes con funciones específicas en seguridad y salud.'],
  ['a', 'Prevención', '¿A partir de cuántas personas trabajadoras debe constituirse un comité de seguridad y salud?', '50', ['25', '100', '10'], 'Es un órgano paritario (empresa y delegados de prevención) obligatorio en empresas o centros de 50 o más trabajadores.'],
  ['a', 'Prevención', '¿Cuándo es obligatorio que la empresa tenga un servicio de prevención propio?', 'Cuando tiene más de 500 trabajadores, o entre 250 y 500 si realiza actividades peligrosas', ['Siempre que tenga más de 50 trabajadores', 'Solo si lo pide el comité de empresa', 'Nunca, siempre puede contratar uno ajeno'], 'También puede exigirlo la autoridad laboral por la peligrosidad de la actividad.'],
  ['a', 'Prevención', '¿En qué empresas puede el propio empresario asumir personalmente la actividad preventiva?', 'En empresas de hasta 10 trabajadores, o hasta 25 si tienen un único centro de trabajo, que no hagan actividades peligrosas', ['En cualquier empresa de menos de 100 trabajadores', 'Solo en las empresas familiares', 'En ninguna, siempre debe contratar un servicio externo'], 'Además, el empresario debe trabajar habitualmente en el centro y tener la formación necesaria.'],
  ['a', 'Prevención', '¿Cuál es el orden de prioridad de las medidas preventivas?', 'Eliminar el riesgo, protegerse con medidas colectivas y, por último, usar EPI', ['Usar EPI, eliminar el riesgo y protegerse con medidas colectivas', 'Formar a la plantilla y después eliminar el riesgo', 'Asegurar a la plantilla y después usar EPI'], 'Los EPI son la última opción: solo cuando el riesgo no se puede evitar ni reducir de otra forma.'],
  ['a', 'Prevención', 'Por regla general, ¿es obligatoria para la persona trabajadora la vigilancia de su salud (reconocimientos médicos)?', 'No, es voluntaria, salvo excepciones como que su estado de salud pueda ser un peligro para ella o para otras personas', ['Sí, siempre', 'Solo si tiene más de 45 años', 'Solo en el periodo de prueba'], 'La empresa debe garantizarla, pero la persona trabajadora debe dar su consentimiento salvo en los casos que fija la ley.'],
  ['a', 'Prevención', '¿Qué es el plan de autoprotección o de emergencia?', 'El documento que organiza cómo actuar ante incendios, evacuaciones u otras emergencias', ['El seguro que cubre los accidentes de trabajo', 'La lista de EPI de cada puesto', 'El calendario de reconocimientos médicos'], 'Debe incluir equipos de emergencia, vías de evacuación y simulacros periódicos.'],
  // ---- Jornada y permisos (fácil) ----
  ['b', 'Jornada', '¿Cuál es la jornada máxima ordinaria según el Estatuto de los Trabajadores?', '40 horas semanales de trabajo efectivo de promedio anual', ['37,5 horas semanales', '35 horas semanales', '45 horas semanales'], 'La reducción a 37,5 horas no llegó a aprobarse; los convenios pueden fijar jornadas menores.'],
  ['b', 'Jornada', '¿Cuál es el descanso semanal mínimo de una persona adulta?', 'Día y medio ininterrumpido', ['Un día', 'Dos días', 'Medio día'], 'Para los menores de 18 años son dos días ininterrumpidos.'],
  ['b', 'Jornada', '¿Qué descanso corresponde durante una jornada continuada de más de 6 horas?', 'Al menos 15 minutos', ['Al menos 1 hora', 'Al menos 5 minutos', 'Ninguno'], 'Los menores de 18 años tienen 30 minutos si la jornada continuada supera las 4 horas y media.'],
  ['b', 'Jornada', '¿Cuántos días de permiso retribuido corresponden por matrimonio o registro de pareja de hecho?', '15 días naturales', ['10 días naturales', '5 días laborables', '20 días naturales'], 'Es un permiso retribuido del artículo 37 del Estatuto de los Trabajadores.'],
  ['b', 'Jornada', '¿Cuánto permiso retribuido corresponde por traslado del domicilio habitual (mudanza)?', '1 día', ['2 días', '3 días', 'Ninguno'], 'El convenio colectivo puede mejorar estos permisos.'],
  ['b', 'Jornada', '¿Qué horario se considera trabajo nocturno?', 'El realizado entre las 22:00 y las 6:00', ['El realizado entre las 20:00 y las 8:00', 'El realizado después de las 18:00', 'El realizado entre las 0:00 y las 4:00'], 'Las personas menores de 18 años no pueden hacer trabajo nocturno.'],
  ['b', 'Jornada', '¿Es obligatorio que la empresa registre la jornada diaria de cada persona trabajadora?', 'Sí, debe registrar la hora de inicio y de fin y conservar los registros 4 años', ['No, es voluntario', 'Solo en empresas de más de 50 trabajadores', 'Solo para el personal a tiempo parcial'], 'El registro de jornada es obligatorio desde 2019.'],
  // ---- Jornada y permisos (avanzado) ----
  ['a', 'Jornada', '¿Cuántos días de permiso retribuido corresponden por accidente, enfermedad grave u hospitalización de un familiar hasta el segundo grado?', '5 días', ['2 días', '3 días', '10 días'], 'Desde 2023 son 5 días e incluyen también a la pareja de hecho y a las personas convivientes.'],
  ['a', 'Jornada', '¿Cuántos días de permiso retribuido corresponden por fallecimiento de un familiar hasta el segundo grado?', '2 días, o 4 si hay que desplazarse', ['5 días en todos los casos', '1 día', '15 días'], 'Es uno de los permisos retribuidos del artículo 37.3 del Estatuto.'],
  ['a', 'Jornada', '¿Cuántas horas al año se pueden faltar retribuidas por causa de fuerza mayor (motivos familiares urgentes por enfermedad o accidente)?', 'El equivalente a 4 días al año', ['Ninguna, este permiso no es retribuido', 'El equivalente a 10 días al año', 'Sin límite'], 'Se puede usar por horas cuando es imprescindible la presencia inmediata de la persona trabajadora.'],
  ['a', 'Jornada', '¿Hasta qué edad del menor se puede reducir la jornada por guarda legal?', 'Hasta que cumpla 12 años', ['Hasta que cumpla 6 años', 'Hasta que cumpla 16 años', 'Hasta que cumpla 3 años'], 'La reducción va de un octavo a la mitad de la jornada, con reducción proporcional del salario.'],
  ['a', 'Jornada', '¿Qué requisitos tiene la excedencia voluntaria?', 'Al menos 1 año de antigüedad en la empresa y una duración de 4 meses a 5 años', ['Al menos 6 meses de antigüedad y una duración máxima de 1 año', 'No tiene requisitos', 'Al menos 3 años de antigüedad y una duración fija de 2 años'], 'En la excedencia voluntaria no hay reserva del puesto: solo un derecho preferente al reingreso.'],
  ['a', 'Jornada', '¿Cuánto puede durar la excedencia por cuidado de hijos y qué se conserva?', 'Hasta 3 años, con reserva del mismo puesto durante el primer año', ['Hasta 1 año, sin reserva del puesto', 'Hasta 5 años, con reserva del puesto todo el tiempo', 'Hasta 6 meses, con sueldo completo'], 'Después del primer año se reserva un puesto del mismo grupo profesional.'],
  ['a', 'Jornada', '¿Cuántas fiestas laborales retribuidas puede haber como máximo al año?', '14, de las que 2 son locales', ['12, todas nacionales', '10 nacionales y 4 locales', '16, de las que 4 son locales'], 'Las comunidades autónomas pueden sustituir algunas fiestas nacionales por otras propias.'],
  // ---- Seguridad Social (fácil) ----
  ['b', 'Seguridad Social', '¿Quién debe dar de alta en la Seguridad Social a una persona contratada?', 'La empresa, antes de que empiece a trabajar', ['La propia persona trabajadora, en su primer mes', 'El Servicio Público de Empleo', 'La gestoría, cuando cobre la primera nómina'], 'Trabajar sin estar de alta es una infracción grave de la empresa.'],
  ['b', 'Seguridad Social', '¿En qué régimen de la Seguridad Social cotizan las personas que trabajan por cuenta propia?', 'En el Régimen Especial de Trabajadores Autónomos (RETA)', ['En el Régimen General', 'En el Régimen del Mar', 'No cotizan'], 'Las personas asalariadas cotizan, en general, en el Régimen General.'],
  ['b', 'Seguridad Social', '¿Qué prestación cobra una persona que no puede trabajar temporalmente por una enfermedad y recibe asistencia sanitaria?', 'Incapacidad temporal', ['Incapacidad permanente', 'Jubilación', 'Desempleo'], 'Es lo que coloquialmente se llama "estar de baja".'],
  ['b', 'Seguridad Social', '¿Cuántas semanas del permiso por nacimiento son obligatorias e ininterrumpidas justo después del parto?', '6 semanas', ['2 semanas', '10 semanas', '16 semanas'], 'Corresponden a cada progenitor; el resto del permiso se puede distribuir de forma más flexible.'],
  ['b', 'Seguridad Social', '¿Cuántos días cotizados en los últimos 6 años hacen falta como mínimo para cobrar la prestación contributiva por desempleo?', '360 días', ['180 días', '90 días', '720 días'], 'Con 360 días cotizados se cobran 120 días de prestación.'],
  // ---- Seguridad Social (avanzado) ----
  ['a', 'Seguridad Social', '¿Qué periodo de cotización previo se exige para la incapacidad temporal por enfermedad común?', '180 días en los 5 años anteriores', ['360 días en los 6 años anteriores', 'Ninguno', '15 años'], 'Si la baja se debe a un accidente (laboral o no) o a una enfermedad profesional no se exige cotización previa.'],
  ['a', 'Seguridad Social', '¿Cuánto dura como máximo la incapacidad temporal?', '365 días, prorrogables 180 días más', ['6 meses, sin prórroga', '2 años', 'Sin límite'], 'Pasado ese plazo se valora si hay incapacidad permanente.'],
  ['a', 'Seguridad Social', '¿Quién paga la baja por enfermedad común entre los días 4 y 15?', 'La empresa', ['La Seguridad Social', 'La persona trabajadora no cobra nada esos días', 'La mutua, siempre'], 'Desde el día 16 la paga la Seguridad Social o la mutua; los tres primeros días no se cobra prestación salvo mejora del convenio.'],
  ['a', 'Seguridad Social', '¿Qué grado de incapacidad permanente impide hacer cualquier profesión u oficio?', 'Incapacidad permanente absoluta', ['Incapacidad permanente parcial', 'Incapacidad permanente total', 'Incapacidad temporal'], 'La total impide la profesión habitual; la gran invalidez requiere además la ayuda de otra persona.'],
  ['a', 'Seguridad Social', '¿Qué porcentaje de la base reguladora se cobra de prestación por desempleo durante los primeros 180 días?', '70 %', ['60 %', '50 %', '100 %'], 'Después el porcentaje baja; además hay un importe mínimo y otro máximo.'],
  ['a', 'Seguridad Social', '¿Qué diferencia hay entre prestaciones contributivas y no contributivas?', 'Las contributivas exigen haber cotizado; las no contributivas se dan a personas sin recursos suficientes aunque no hayan cotizado', ['Las contributivas son mayores de 1.000 €', 'Las no contributivas solo se cobran en efectivo', 'No hay diferencia'], 'Por ejemplo, hay pensiones de jubilación contributivas y no contributivas.'],
  // ---- Representación y conflictos (fácil) ----
  ['b', 'Representación', '¿Qué es un convenio colectivo?', 'Un acuerdo entre representantes de trabajadores y empresarios que regula las condiciones de trabajo', ['El contrato individual de cada persona', 'Una ley aprobada por las Cortes', 'Un reglamento interno que redacta la empresa sola'], 'El convenio puede mejorar lo que fija la ley, pero no empeorarlo.'],
  ['b', 'Representación', '¿Qué es la huelga?', 'Un derecho fundamental que consiste en dejar de trabajar colectivamente para defender intereses laborales', ['El cierre de la empresa decidido por el empresario', 'Una sanción a un trabajador', 'Un periodo de vacaciones colectivas'], 'Está reconocida en el artículo 28.2 de la Constitución.'],
  ['b', 'Representación', '¿Qué órgano representa a la plantilla en empresas con 50 o más trabajadores?', 'El comité de empresa', ['Los delegados de personal', 'El comité de seguridad y salud', 'El consejo de administración'], 'En empresas de menos de 50 trabajadores hay delegados de personal.'],
  ['b', 'Representación', '¿Cuánto dura el mandato de los representantes del personal?', '4 años', ['2 años', '5 años', '1 año'], 'Se eligen en elecciones sindicales cada cuatro años.'],
  // ---- Representación y conflictos (avanzado) ----
  ['a', 'Representación', '¿Con cuánta antelación hay que comunicar una huelga?', '5 días naturales, o 10 si afecta a servicios públicos', ['24 horas', '15 días hábiles', '1 mes'], 'Durante la huelga deben respetarse los servicios mínimos en servicios esenciales.'],
  ['a', 'Representación', '¿Qué es el cierre patronal?', 'El cierre temporal del centro de trabajo por el empresario en caso de huelga u otro conflicto, solo por causas tasadas como peligro para las personas o las instalaciones', ['El cierre definitivo de la empresa por quiebra', 'Una huelga convocada por los empresarios', 'Las vacaciones de agosto'], 'Debe comunicarse a la autoridad laboral en 12 horas.'],
  ['a', 'Representación', '¿Qué ocurre con un convenio colectivo cuando termina su vigencia y no hay acuerdo para uno nuevo?', 'Sigue aplicándose hasta que se firme otro (ultraactividad)', ['Deja de aplicarse al año', 'Se aplica solo el Estatuto de los Trabajadores', 'Lo sustituye un convenio de otra provincia'], 'La reforma laboral de 2021 recuperó la ultraactividad indefinida.'],
  ['a', 'Representación', '¿Qué plazo hay para presentar una demanda por despido?', '20 días hábiles desde el despido', ['1 mes natural', '1 año', '3 meses'], 'Antes de la demanda hay que presentar papeleta de conciliación, que suspende el plazo.'],
  ['a', 'Representación', '¿Qué plazo general hay para reclamar salarios no pagados?', '1 año', ['20 días hábiles', '5 años', '3 meses'], 'Es el plazo de prescripción de las acciones derivadas del contrato de trabajo sin plazo especial.'],
]);

// ---------------------------------------------------------------------
// Casos para clasificar
// ---------------------------------------------------------------------
const RISKS = {
  SEG: { label: 'Riesgo de seguridad', why: 'Puede causar un accidente: caídas, golpes, cortes, atrapamientos, contactos eléctricos, incendios…' },
  HIG: { label: 'Riesgo higiénico', why: 'Procede de contaminantes físicos (ruido, temperatura, iluminación, radiaciones), químicos o biológicos.' },
  ERG: { label: 'Riesgo ergonómico', why: 'Tiene que ver con posturas, movimientos repetitivos, manipulación de cargas o el diseño del puesto.' },
  PSI: { label: 'Riesgo psicosocial', why: 'Procede de la organización del trabajo: estrés, carga mental, turnos, acoso, falta de autonomía…' },
};
const riskCase = classifyGen('fol-rk', {
  tag: 'Prevención', question: '¿Qué tipo de riesgo es?', cats: RISKS, order: ['SEG', 'HIG', 'ERG', 'PSI'],
  rows: [
    ['b', 'SEG', 'Un cable suelto cruza el pasillo de la oficina y alguien puede tropezar.'],
    ['b', 'SEG', 'Un enchufe dañado puede dar una descarga eléctrica.'],
    ['b', 'HIG', 'En el taller hay un ruido muy alto durante toda la jornada.'],
    ['b', 'HIG', 'La iluminación del puesto es insuficiente y obliga a forzar la vista.'],
    ['b', 'ERG', 'Un administrativo trabaja ocho horas con la pantalla demasiado baja y la espalda encorvada.'],
    ['b', 'ERG', 'Un mozo de almacén levanta cajas de 25 kg sin ayuda varias veces cada hora.'],
    ['b', 'PSI', 'Una persona tiene tantas tareas y plazos tan cortos que sufre estrés continuo.'],
    ['b', 'PSI', 'Un compañero insulta y humilla a otro de forma repetida.', 'El acoso laboral es un riesgo psicosocial.'],
    ['a', 'SEG', 'Una estantería del archivo no está anclada a la pared y puede volcar.'],
    ['a', 'SEG', 'En el almacén se guardan productos inflamables junto a una fuente de calor.', 'El riesgo de incendio es un riesgo de seguridad.'],
    ['a', 'HIG', 'Un limpiador usa a diario productos químicos que desprenden vapores.', 'Es un contaminante químico: riesgo higiénico.'],
    ['a', 'HIG', 'Una auxiliar de un centro de salud puede contagiarse al manipular muestras.', 'Es un contaminante biológico: riesgo higiénico.'],
    ['a', 'HIG', 'La oficina está a 30 °C en verano porque el aire acondicionado no funciona.', 'La temperatura es un contaminante físico: riesgo higiénico.'],
    ['a', 'ERG', 'Una cajera hace el mismo movimiento de muñeca miles de veces al día.', 'Los movimientos repetitivos son un riesgo ergonómico.'],
    ['a', 'PSI', 'Un teleoperador trabaja en turnos rotativos de noche sin poder organizar su vida personal.', 'La turnicidad y el trabajo nocturno son factores psicosociales.'],
    ['a', 'PSI', 'Una trabajadora no tiene ninguna autonomía para decidir cómo hacer su trabajo y siente que no se valora su esfuerzo.'],
  ],
});

const CONTINGENCY = {
  AT: { label: 'Accidente de trabajo', why: 'Lesión que sufre la persona trabajadora con ocasión o por consecuencia del trabajo.' },
  EP: { label: 'Enfermedad profesional', why: 'Enfermedad contraída por el trabajo en actividades del cuadro oficial de enfermedades profesionales.' },
  ANL: { label: 'Accidente no laboral', why: 'Accidente que no tiene relación con el trabajo.' },
  EC: { label: 'Enfermedad común', why: 'Enfermedad que no tiene su origen en el trabajo.' },
};
const contingencyCase = classifyGen('fol-ct', {
  tag: 'Prevención', question: '¿Qué tipo de contingencia es?', cats: CONTINGENCY, order: ['AT', 'EP', 'ANL', 'EC'],
  rows: [
    ['b', 'AT', 'Una administrativa se cae por la escalera de la oficina y se rompe un tobillo.'],
    ['b', 'AT', 'Un trabajador sufre un accidente de tráfico cuando va de casa al trabajo por su camino habitual.', 'Es un accidente in itinere, que se considera accidente de trabajo.'],
    ['b', 'ANL', 'Una trabajadora se lesiona la rodilla jugando al pádel el domingo.'],
    ['b', 'EC', 'Un trabajador coge la gripe en invierno y tiene que quedarse en casa.'],
    ['b', 'EP', 'Un operario de una cantera, sin protección suficiente, desarrolla silicosis tras años respirando polvo de sílice.', 'La silicosis está en el cuadro de enfermedades profesionales.'],
    ['b', 'AT', 'Un repartidor se corta la mano al abrir una caja durante su jornada.'],
    ['a', 'AT', 'Un comercial tiene un accidente con el coche de la empresa mientras visita a un cliente.', 'Ocurre durante una misión encomendada por la empresa: accidente en misión, que es accidente de trabajo.'],
    ['a', 'AT', 'Una trabajadora sufre un infarto en su puesto durante la jornada laboral.', 'Se presume accidente de trabajo toda lesión sufrida en el lugar y tiempo de trabajo, salvo prueba en contrario.'],
    ['a', 'AT', 'Una persona trabajadora contrae una enfermedad por su trabajo, pero esa enfermedad no figura en el cuadro de enfermedades profesionales.', 'Las enfermedades causadas exclusivamente por el trabajo que no están en el cuadro se consideran accidente de trabajo.'],
    ['a', 'ANL', 'Un trabajador se lesiona por una imprudencia temeraria: cruza las vías del tren corriendo para ahorrarse un rodeo al ir al trabajo.', 'La imprudencia temeraria impide calificarlo como accidente de trabajo; la imprudencia profesional (por exceso de confianza) no lo impide.'],
    ['a', 'ANL', 'Una trabajadora tiene un accidente al volver de casa de una amiga, donde había ido después de salir del trabajo.', 'Se ha interrumpido el trayecto habitual por motivos personales: no es accidente in itinere.'],
    ['a', 'EP', 'Una trabajadora de un centro de llamadas desarrolla nódulos en las cuerdas vocales por hablar continuamente durante años.', 'Los nódulos de las cuerdas vocales por esfuerzo sostenido de la voz figuran en el cuadro de enfermedades profesionales.'],
    ['a', 'EP', 'Un trabajador de una fábrica muy ruidosa pierde audición tras muchos años de exposición.', 'La hipoacusia por ruido es una enfermedad profesional.'],
    ['a', 'EC', 'Un trabajador sufre una lumbalgia que, según el informe médico, no tiene relación con su trabajo.'],
  ],
});

const SIGNS = {
  PRO: { label: 'Prohibición', why: 'Redonda, con borde y banda roja y pictograma negro sobre fondo blanco.' },
  OBL: { label: 'Obligación', why: 'Redonda, con pictograma blanco sobre fondo azul.' },
  ADV: { label: 'Advertencia', why: 'Triangular, con pictograma negro sobre fondo amarillo y borde negro.' },
  SAL: { label: 'Salvamento o socorro', why: 'Rectangular o cuadrada, con pictograma blanco sobre fondo verde.' },
  INC: { label: 'Lucha contra incendios', why: 'Rectangular o cuadrada, con pictograma blanco sobre fondo rojo.' },
};
const signCase = classifyGen('fol-sg', {
  tag: 'Señalización', question: '¿Qué tipo de señal es?', cats: SIGNS, order: ['PRO', 'OBL', 'ADV', 'SAL', 'INC'],
  rows: [
    ['b', 'PRO', 'Señal redonda con borde rojo y un cigarrillo tachado.'],
    ['b', 'OBL', 'Señal redonda azul con unos guantes blancos.'],
    ['b', 'ADV', 'Señal triangular amarilla con un rayo negro.'],
    ['b', 'SAL', 'Señal rectangular verde con una persona corriendo hacia una puerta.'],
    ['b', 'INC', 'Señal cuadrada roja con un extintor blanco.'],
    ['a', 'PRO', 'Señal redonda blanca con borde rojo, una banda diagonal roja y una persona caminando.', 'Indica "prohibido el paso a peatones".'],
    ['a', 'OBL', 'Señal redonda azul con un casco blanco.'],
    ['a', 'ADV', 'Señal triangular amarilla con una calavera negra.', 'Advierte de materias tóxicas.'],
    ['a', 'SAL', 'Señal cuadrada verde con una cruz blanca.', 'Indica dónde hay un botiquín de primeros auxilios.'],
    ['a', 'INC', 'Señal cuadrada roja con una manguera enrollada blanca.', 'Indica una boca de incendio equipada.'],
  ],
});

const BENEFITS = {
  IT: { label: 'Incapacidad temporal', why: 'Cubre la pérdida de salario mientras la persona no puede trabajar y recibe asistencia sanitaria.' },
  NAC: { label: 'Nacimiento y cuidado de menor', why: 'Cubre los periodos de descanso por nacimiento, adopción o acogimiento.' },
  DES: { label: 'Desempleo', why: 'Protege a quien, pudiendo y queriendo trabajar, pierde su empleo.' },
  IP: { label: 'Incapacidad permanente', why: 'Cubre la reducción definitiva de la capacidad de trabajar.' },
  JUB: { label: 'Jubilación', why: 'Pensión al cesar en el trabajo por edad.' },
  REM: { label: 'Riesgo durante el embarazo', why: 'Protege a la trabajadora embarazada cuando su puesto supone un riesgo y no se puede cambiar de puesto.' },
};
const benefitCase = classifyGen('fol-pr', {
  tag: 'Seguridad Social', question: '¿Qué prestación corresponde?', cats: BENEFITS, order: ['IT', 'NAC', 'DES', 'IP', 'JUB', 'REM'],
  rows: [
    ['b', 'IT', 'Un trabajador tiene neumonía y el médico le da la baja durante tres semanas.'],
    ['b', 'NAC', 'Una trabajadora acaba de tener un bebé y deja de trabajar para cuidarlo.'],
    ['b', 'DES', 'Una empresa despide a un trabajador que había cotizado dos años.'],
    ['b', 'JUB', 'Una trabajadora alcanza la edad legal y deja de trabajar definitivamente.'],
    ['b', 'NAC', 'Un trabajador ha sido padre y se toma su permiso para cuidar del recién nacido.'],
    ['a', 'IP', 'Tras un grave accidente, un conductor profesional ya no puede conducir nunca más, aunque sí podría hacer otros trabajos.', 'Es una incapacidad permanente total para su profesión habitual.'],
    ['a', 'REM', 'Una técnica de laboratorio embarazada trabaja con sustancias peligrosas para el feto y la empresa no puede cambiarla de puesto.'],
    ['a', 'IT', 'Una trabajadora se rompe el brazo en un accidente de trabajo y estará dos meses recuperándose.', 'Mientras recibe asistencia y no puede trabajar, cobra incapacidad temporal (por contingencia profesional).'],
    ['a', 'DES', 'Termina el contrato temporal de un trabajador que había cotizado 600 días en los últimos seis años.'],
    ['a', 'NAC', 'Una pareja adopta a una niña de tres años y uno de ellos deja de trabajar unas semanas para cuidarla.', 'La adopción y el acogimiento también dan derecho a la prestación por nacimiento y cuidado de menor.'],
  ],
});

// ---------------------------------------------------------------------
// Representación del personal según la plantilla (datos aleatorios)
// ---------------------------------------------------------------------
function representatives(n) {
  if (n <= 10) return '1 delegado o delegada de personal, si la plantilla lo decide por mayoría';
  if (n <= 30) return '1 delegado o delegada de personal';
  if (n <= 49) return '3 delegados o delegadas de personal';
  if (n <= 100) return 'Comité de empresa de 5 miembros';
  if (n <= 250) return 'Comité de empresa de 9 miembros';
  if (n <= 500) return 'Comité de empresa de 13 miembros';
  if (n <= 750) return 'Comité de empresa de 17 miembros';
  return 'Comité de empresa de 21 miembros';
}
const REP_ALL = [8, 20, 40, 75, 180, 400, 600, 900].map(representatives);
const repGen = (used, level = 'basic') => {
  const n = level === 'advanced' ? pick([rnd(31, 49), rnd(50, 100), rnd(101, 250), rnd(251, 500), rnd(501, 750), rnd(751, 1000)]) : pick([rnd(6, 10), rnd(11, 30), rnd(31, 49), rnd(55, 100)]);
  const correct = representatives(n);
  const near = REP_ALL.filter((x) => x !== correct);
  const { options, correctIndex } = makeOptions(correct, near);
  return {
    text: `<span class="xl-tag">Representación</span> Una empresa tiene <b>${n} personas trabajadoras</b>. ¿Qué representación del personal le corresponde?`,
    options, correctIndex, formula: correct,
    steps: 'De 6 a 10: 1 delegado (si lo decide la plantilla) · 11 a 30: 1 · 31 a 49: 3 · Comité de empresa: 50 a 100 → 5 · 101 a 250 → 9 · 251 a 500 → 13 · 501 a 750 → 17 · 751 a 1.000 → 21.',
  };
};
repGen.leveled = true;

// ---------------------------------------------------------------------
// Cálculos con datos aleatorios (sobre todo en nivel avanzado)
// ---------------------------------------------------------------------
function calc(tag, text, correct, wrong, fmt, formula, steps) {
  const { options, correctIndex } = makeOptions(fmt(correct), wrong.filter((w) => w > 0 && Math.abs(w - correct) > 0.004).map(fmt));
  return { text: `<span class="xl-tag">${tag}</span> ${text}`, options, correctIndex, formula, steps };
}
const UNEMP = [[360, 120], [540, 180], [720, 240], [900, 300], [1080, 360], [1260, 420], [1440, 480], [1620, 540], [1800, 600], [1980, 660], [2160, 720]];
const unempDays = (d) => UNEMP.filter(([min]) => d >= min).pop()[1];

const calcEasy = [
  // Vacaciones proporcionales
  () => {
    const m = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    const v = (30 * m) / 12;
    return calc('Vacaciones', `Una persona trabaja <b>${m} meses</b> en una empresa y se va sin haber disfrutado vacaciones. Si corresponden 30 días naturales al año, ¿cuántos días de vacaciones ha generado?`,
      v, [30, m, m * 2, (30 * m) / 14, (22 * m) / 12, v + 2.5], days,
      'Vacaciones = 30 días × meses trabajados / 12', `30 × ${m} / 12 = <b>${days(v)}</b> (2,5 días por mes trabajado)`);
  },
  // Tasa de paro
  () => {
    const oc = rnd(150, 450) * 100, pa = rnd(20, 90) * 100;
    const t = (pa / (oc + pa)) * 100;
    return calc('Mercado de trabajo', `En una comarca hay <b>${num(oc, 0)} personas ocupadas</b> y <b>${num(pa, 0)} paradas</b>. ¿Cuál es la <b>tasa de paro</b>?`,
      r2(t), [r2((pa / oc) * 100), r2((oc / (oc + pa)) * 100), r2(t + 2.5), r2(t / 2)], pct,
      'Tasa de paro = parados / población activa × 100 (activos = ocupados + parados)', `${num(pa, 0)} / (${num(oc, 0)} + ${num(pa, 0)}) × 100 = <b>${pct(t)}</b>`);
  },
  // Importe de las horas extraordinarias
  () => {
    const ph = rnd(10, 16) + pick([0, 0.5]), inc = pick([25, 50, 75, 100]), h = rnd(3, 12);
    const v = r2(ph * (1 + inc / 100) * h);
    return calc('Jornada', `Una persona hace <b>${h} horas extraordinarias</b> este mes. Su hora ordinaria vale <b>${eur(ph)}</b> y el convenio paga las horas extra con un recargo del <b>${inc} %</b>. ¿Cuánto cobra por ellas?`,
      v, [r2(ph * h), r2(ph * (inc / 100) * h), r2(ph * (1 + inc / 100)), r2(v * 1.25), r2(ph * (1 + inc / 200) * h)], eur,
      'Importe = precio de la hora ordinaria × (1 + recargo) × horas', `${eur(ph)} × ${num(1 + inc / 100)} × ${h} = <b>${eur(v)}</b>`);
  },
];
const calcAdvanced = [
  // Baja por enfermedad común
  () => {
    const bc = rnd(36, 75) * 30, br = bc / 30, d = rnd(22, 40);
    const p60 = 17 * br * 0.6, p75 = (d - 20) * br * 0.75, tot = r2(p60 + p75);
    return calc('Incapacidad temporal', `Un trabajador con una base de cotización por contingencias comunes de <b>${eur(bc)}</b> el mes anterior está <b>${d} días</b> de baja por enfermedad común. ¿Cuánto cobra en total de prestación? (base reguladora diaria = base / 30)`,
      tot, [r2(d * br * 0.75), r2(d * br * 0.6), r2((d - 3) * br * 0.75), r2(20 * br * 0.6 + (d - 20) * br * 0.75), r2((d - 3) * br * 0.6)], eur,
      'Días 1 a 3: nada · días 4 a 20: 60 % · desde el día 21: 75 % de la base reguladora diaria',
      `BR diaria = ${eur(bc)} / 30 = ${eur(br)} · 17 días × ${eur(br)} × 60 % = ${eur(p60)} · ${d - 20} días × ${eur(br)} × 75 % = ${eur(p75)} · Total = <b>${eur(tot)}</b>`);
  },
  // Baja por accidente de trabajo
  () => {
    const br = rnd(40, 90) + pick([0, 0.5]), d = rnd(8, 45);
    const tot = r2(d * br * 0.75);
    return calc('Incapacidad temporal', `Una trabajadora sufre un <b>accidente de trabajo</b> y está <b>${d} días</b> de baja (sin contar el día del accidente, que la empresa paga como salario). Su base reguladora diaria es <b>${eur(br)}</b>. ¿Cuánto cobra en total de prestación?`,
      tot, [r2(d * br * 0.6), r2((d - 3) * br * 0.75), r2(17 * br * 0.6 + (d - 20) * br * 0.75), r2(d * br)], eur,
      'Contingencia profesional: 75 % de la base reguladora desde el día siguiente al accidente', `${d} días × ${eur(br)} × 75 % = <b>${eur(tot)}</b>`);
  },
  // Duración del paro
  () => {
    const dc = rnd(360, 2300);
    const v = unempDays(dc);
    const all = UNEMP.map(([, x]) => x);
    const i = all.indexOf(v);
    return calc('Desempleo', `Una persona se queda en paro tras haber cotizado <b>${num(dc, 0)} días</b> en los últimos 6 años. ¿Durante cuántos días puede cobrar la prestación contributiva por desempleo?`,
      v, [all[i - 2], all[i - 1], all[i + 1], all[i + 2], all[i - 3], all[i + 3]].filter(Boolean), (x) => num(x, 0) + ' días',
      'Por cada 180 días cotizados a partir de 360 se cobran 60 días más (de 120 a un máximo de 720)',
      `${num(dc, 0)} días cotizados → tramo ${UNEMP[i + 1] ? 'de ' + num(UNEMP[i][0], 0) + ' a ' + num(UNEMP[i + 1][0] - 1, 0) : 'de ' + num(UNEMP[i][0], 0) + ' o más'} días → <b>${v} días</b> de prestación`);
  },
  // Cuantía mensual del paro (primeros 180 días)
  () => {
    const br = rnd(40, 70) + pick([0, 0.25, 0.5, 0.75]);
    const v = r2(br * 30 * 0.7);
    return calc('Desempleo', `La base reguladora diaria de la prestación por desempleo de una persona es <b>${eur(br)}</b>. ¿Cuánto cobra al mes durante los <b>primeros 180 días</b>? (sin tener en cuenta los topes ni las retenciones)`,
      v, [r2(br * 30 * 0.6), r2(br * 30 * 0.5), r2(br * 30), r2(br * 0.7)], eur,
      'Cuantía mensual = base reguladora diaria × 30 × 70 %', `${eur(br)} × 30 × 70 % = <b>${eur(v)}</b>`);
  },
  // Indemnización por despido o fin de contrato
  () => {
    const kind = pick(['imp', 'obj', 'tmp']);
    const daysYear = { imp: 33, obj: 20, tmp: 12 }[kind];
    const sd = rnd(40, 95) + pick([0, 0.5]), y = kind === 'tmp' ? rnd(1, 2) : rnd(1, 12), m = pick([0, 3, 6, 9]);
    const t = y + m / 12, v = r2(sd * daysYear * t);
    const label = { imp: 'un <b>despido improcedente</b>', obj: 'un <b>despido objetivo procedente</b>', tmp: 'el <b>fin de su contrato temporal</b> por circunstancias de la producción' }[kind];
    const others = [33, 20, 12, 45].filter((x) => x !== daysYear);
    return calc('Indemnización', `Un trabajador con un salario diario de <b>${eur(sd)}</b> y una antigüedad de <b>${y} año${y > 1 ? 's' : ''}${m ? ` y ${m} meses` : ''}</b> recibe la indemnización por ${label}. ¿Cuánto le corresponde?`,
      v, [...others.map((o) => r2(sd * o * t)), r2(sd * daysYear * y)], eur,
      `${daysYear} días de salario por año trabajado (los periodos inferiores al año se prorratean por meses)`,
      `${eur(sd)} × ${daysYear} días × ${num(t, 2).replace(/,?0+$/, '')} años = <b>${eur(v)}</b>`);
  },
  // Tasa de actividad
  () => {
    const p = rnd(500, 900) * 100, act = Math.round(p * (rnd(52, 62) / 100) / 100) * 100;
    const t = (act / p) * 100;
    return calc('Mercado de trabajo', `Una provincia tiene <b>${num(p, 0)} personas de 16 años o más</b>, de las que <b>${num(act, 0)}</b> son activas (ocupadas o en paro). ¿Cuál es la <b>tasa de actividad</b>?`,
      r2(t), [r2(100 - t), r2((act / (p + act)) * 100), r2(t - 5), r2(t + 5)], pct,
      'Tasa de actividad = población activa / población de 16 años o más × 100', `${num(act, 0)} / ${num(p, 0)} × 100 = <b>${pct(t)}</b>`);
  },
];
// En nivel fácil, la mitad de las veces sale teoría en lugar de un cálculo
// ---------------------------------------------------------------------
// Más temario de IPE I: primeros auxilios, gestión de la prevención, cambios en el contrato,
// convenio colectivo, carrera profesional y sector
// ---------------------------------------------------------------------
const theory1b = bankGen('ipe1', [
  // ---- Primeros auxilios ----
  ['b', 'Primeros auxilios', '¿En qué posición se coloca a una persona inconsciente que respira con normalidad?', 'En posición lateral de seguridad (PLS)', ['Boca arriba con las piernas dobladas', 'Sentada', 'Boca abajo'], 'Así se evita que se ahogue si vomita, mientras llega la ayuda.'],
  ['b', 'Primeros auxilios', '¿Qué es lo primero que hay que hacer con una quemadura leve?', 'Enfriarla con agua a temperatura ambiente durante varios minutos', ['Ponerle hielo directamente', 'Untarla con aceite o pasta de dientes', 'Reventar las ampollas'], 'Después se cubre con un apósito limpio; nunca se aplican remedios caseros.'],
  ['b', 'Primeros auxilios', '¿Cómo se controla primero una hemorragia externa?', 'Haciendo presión directa sobre la herida con un apósito o un paño limpio', ['Con un torniquete inmediatamente', 'Lavándola con alcohol', 'Dejando que sangre para limpiarla'], 'El torniquete se reserva para hemorragias que no se pueden controlar de otra forma.'],
  ['b', 'Primeros auxilios', '¿Qué es un DEA?', 'Un desfibrilador externo automático, que analiza el ritmo del corazón y da una descarga si hace falta', ['Un tipo de vendaje', 'Un equipo de protección individual', 'Un medicamento para el dolor'], 'Cualquier persona puede usarlo siguiendo sus instrucciones de voz.'],
  ['b', 'Primeros auxilios', '¿Qué debe hacer primero quien llega al lugar de un accidente?', 'Proteger: asegurarse de que no hay peligro para sí mismo ni para la víctima', ['Mover a la víctima enseguida', 'Darle agua', 'Hacer fotos'], 'Es la primera letra de la secuencia PAS: Proteger, Avisar y Socorrer.'],
  ['a', 'Primeros auxilios', 'En la reanimación cardiopulmonar (RCP) de una persona adulta, ¿qué secuencia se recomienda?', '30 compresiones torácicas y 2 ventilaciones', ['15 compresiones y 2 ventilaciones', '5 compresiones y 1 ventilación', '2 compresiones y 30 ventilaciones'], 'Las compresiones se hacen en el centro del pecho, a un ritmo de 100 a 120 por minuto.'],
  ['a', 'Primeros auxilios', 'En un accidente con varias víctimas, ¿qué color de triaje tiene la máxima prioridad de atención?', 'Rojo', ['Amarillo', 'Verde', 'Negro'], 'Rojo: urgencia vital; amarillo: puede esperar un poco; verde: leve; negro: fallecido o sin posibilidad de recuperación.'],
  ['a', 'Primeros auxilios', '¿Qué se hace si una persona adulta se atraganta y no puede toser, hablar ni respirar?', 'Alternar 5 golpes en la espalda con 5 compresiones abdominales (maniobra de Heimlich)', ['Darle agua', 'Tumbarla boca arriba y esperar', 'Animarla a que trague'], 'Si pierde la consciencia, se avisa al 112 y se empieza la RCP.'],
  ['a', 'Primeros auxilios', '¿Cómo se comprueba si una persona inconsciente respira?', 'Abriendo la vía aérea y durante no más de 10 segundos mirando, escuchando y sintiendo la respiración', ['Tomándole el pulso durante un minuto', 'Dándole agua', 'Moviéndola con fuerza'], 'Si no respira con normalidad, se avisa al 112 y se empieza la RCP.'],
  // ---- Gestión de la prevención ----
  ['b', 'Gestión de la prevención', '¿Quiénes representan a las personas trabajadoras en materia de prevención de riesgos?', 'Los delegados y delegadas de prevención', ['El servicio de prevención ajeno', 'La mutua', 'La Inspección de Trabajo'], 'Se eligen entre los representantes del personal.'],
  ['b', 'Gestión de la prevención', '¿Qué organismo público vigila que las empresas cumplan la normativa de prevención?', 'La Inspección de Trabajo y Seguridad Social', ['La Agencia Tributaria', 'El SEPE', 'El Registro Mercantil'], 'Puede proponer sanciones e incluso paralizar trabajos con riesgo grave e inminente.'],
  ['b', 'Gestión de la prevención', '¿Qué documento recoge cómo integra la empresa la prevención en su organización?', 'El plan de prevención de riesgos laborales', ['El convenio colectivo', 'El contrato de trabajo', 'La nómina'], 'Sus instrumentos esenciales son la evaluación de riesgos y la planificación de la actividad preventiva.'],
  ['a', 'Gestión de la prevención', '¿Cuántos delegados de prevención corresponden a una empresa de 50 a 100 trabajadores?', '2', ['1', '3', '4'], 'De 101 a 500: 3; de 501 a 1.000: 4. Hasta 30 trabajadores, el delegado de personal es también delegado de prevención.'],
  ['a', 'Gestión de la prevención', '¿Qué es un servicio de prevención ajeno?', 'Una entidad especializada externa con la que la empresa concierta la actividad preventiva', ['Un departamento interno de la empresa', 'Un servicio de la Inspección de Trabajo', 'Un seguro de accidentes'], 'Es la modalidad más habitual en las pymes.'],
  ['a', 'Gestión de la prevención', '¿Qué es el comité de seguridad y salud?', 'Un órgano paritario de consulta formado por delegados de prevención y representantes de la empresa', ['Un tribunal que juzga accidentes', 'Un servicio médico', 'Un sindicato'], 'Es obligatorio en empresas o centros con 50 o más trabajadores.'],
  // ---- Cambios en el contrato ----
  ['b', 'Cambios en el contrato', '¿Qué es una dimisión?', 'La extinción del contrato por voluntad de la persona trabajadora', ['Un despido disciplinario', 'Una suspensión del contrato', 'Un cambio de puesto'], 'Hay que avisar con el preaviso que fije el convenio o la costumbre; no da derecho a paro.'],
  ['b', 'Cambios en el contrato', '¿Qué es el finiquito?', 'El documento que liquida las cantidades pendientes al terminar la relación laboral', ['Una indemnización por despido', 'El primer sueldo', 'Un tipo de contrato'], 'Incluye, por ejemplo, salario de los días trabajados, vacaciones no disfrutadas y parte de las pagas extra.'],
  ['b', 'Cambios en el contrato', '¿Qué ocurre durante la suspensión del contrato de trabajo?', 'Se dejan de trabajar y de cobrar salario temporalmente, pero el contrato sigue vivo', ['El contrato termina definitivamente', 'Se cobra el doble', 'Se cambia de empresa'], 'Son causas de suspensión, por ejemplo, la incapacidad temporal, el nacimiento o un ERTE.'],
  ['b', 'Cambios en el contrato', '¿Qué es la movilidad funcional?', 'El cambio de funciones de la persona trabajadora dentro de la empresa', ['El cambio de ciudad de trabajo', 'El cambio de empresa', 'El teletrabajo'], 'Si son funciones de un grupo superior, debe cobrar el salario de ese grupo.'],
  ['a', 'Cambios en el contrato', '¿Con cuánta antelación hay que notificar una modificación sustancial de condiciones de trabajo individual?', '15 días', ['30 días', '5 días', '3 meses'], 'Si le perjudica, la persona puede extinguir el contrato con 20 días por año, hasta 9 mensualidades.'],
  ['a', 'Cambios en el contrato', '¿Qué indemnización corresponde si una persona no acepta un traslado a otra ciudad y extingue su contrato?', '20 días de salario por año trabajado, hasta 12 mensualidades', ['33 días por año, hasta 24 mensualidades', '12 días por año', 'Ninguna'], 'El traslado debe notificarse con al menos 30 días de antelación.'],
  ['a', 'Cambios en el contrato', '¿Qué es un ERTE?', 'Un expediente de regulación temporal de empleo que suspende contratos o reduce jornadas por causas económicas, técnicas, organizativas, de producción o fuerza mayor', ['Un despido colectivo definitivo', 'Un contrato de formación', 'Una excedencia voluntaria'], 'Las personas afectadas pueden cobrar la prestación por desempleo.'],
  ['a', 'Cambios en el contrato', '¿Qué consecuencia tiene un despido declarado nulo?', 'La readmisión inmediata con el pago de los salarios dejados de percibir', ['Una indemnización de 33 días por año', 'Una indemnización de 20 días por año', 'Ninguna'], 'Es nulo, por ejemplo, el despido discriminatorio o el que vulnera derechos fundamentales.'],
  ['a', 'Cambios en el contrato', 'En un despido improcedente, ¿quién elige entre readmitir o indemnizar?', 'La empresa, salvo que la persona despedida sea representante del personal', ['Siempre la persona despedida', 'El juez', 'El sindicato'], 'Si la persona es representante legal, la opción le corresponde a ella.'],
  // ---- Convenio y derechos ----
  ['b', 'Convenio colectivo', '¿Puede un contrato de trabajo fijar condiciones peores que las del convenio colectivo?', 'No, solo puede mejorarlas', ['Sí, si las dos partes lo firman', 'Sí, siempre', 'Solo en empresas pequeñas'], 'El convenio fija unos mínimos que el contrato debe respetar.'],
  ['b', 'Convenio colectivo', '¿Dónde puedes consultar el convenio colectivo que se aplica en tu trabajo?', 'En el boletín oficial correspondiente (BOE o boletín autonómico) o en REGCON', ['Solo pidiéndoselo a un juez', 'En la Agencia Tributaria', 'No se puede consultar'], 'Tu contrato y tu nómina suelen indicar qué convenio se aplica.'],
  ['a', 'Convenio colectivo', 'Si dos normas laborales regulan lo mismo de forma distinta, ¿cuál se aplica?', 'La más favorable para la persona trabajadora, valorada en su conjunto', ['Siempre la más reciente', 'La que elija la empresa', 'La más antigua'], 'Es el principio de norma más favorable del derecho del trabajo.'],
  ['a', 'Convenio colectivo', '¿Qué principio impide renunciar a los derechos reconocidos por la ley o el convenio?', 'El principio de irrenunciabilidad de derechos', ['El principio de jerarquía', 'El principio de buena fe', 'El principio de publicidad'], 'Una renuncia firmada a esos derechos no es válida.'],
  // ---- Carrera profesional y sector ----
  ['b', 'Carrera profesional', '¿Qué es la autoorientación profesional?', 'Analizar tus intereses, capacidades y valores para decidir tu itinerario formativo y profesional', ['Buscar trabajo solo por internet', 'Elegir la profesión que mejor pague', 'Esperar a que te ofrezcan un empleo'], 'El resultado es un proyecto profesional con objetivos y pasos concretos.'],
  ['b', 'Carrera profesional', '¿Qué es el aprendizaje permanente?', 'Seguir formándose a lo largo de toda la vida para mantener y mejorar la empleabilidad', ['Repetir curso', 'Estudiar solo hasta los 18 años', 'Trabajar siempre en el mismo puesto'], 'Los cambios tecnológicos hacen que las competencias queden obsoletas si no se actualizan.'],
  ['b', 'Carrera profesional', '¿En qué sector económico se encuadra una empresa de servicios administrativos?', 'En el sector terciario o de servicios', ['En el sector primario', 'En el sector secundario', 'En el sector público obligatoriamente'], 'Primario: agricultura, ganadería, pesca y minería; secundario: industria y construcción.'],
  ['b', 'Carrera profesional', '¿Qué título se obtiene al superar un ciclo de grado superior de FP?', 'Técnico Superior', ['Técnico', 'Graduado universitario', 'Técnico Básico'], 'El grado medio da el título de Técnico y el grado básico, el de Técnico Básico.'],
  ['a', 'Carrera profesional', '¿Cómo se pueden acreditar oficialmente las competencias profesionales adquiridas trabajando, sin haber estudiado?', 'Mediante el procedimiento de reconocimiento, evaluación y acreditación de competencias profesionales', ['No se pueden acreditar', 'Solo con una carta de la empresa', 'Con el informe de vida laboral'], 'Las competencias acreditadas pueden convalidar módulos de FP.'],
  ['a', 'Carrera profesional', 'En el sistema de FP actual, ¿qué ofertas forman el grado D?', 'Los ciclos formativos de grado básico, medio y superior', ['Las acreditaciones parciales de competencia', 'Los cursos de especialización', 'Los certificados profesionales'], 'A: acreditación parcial; B: certificado de competencia; C: certificado profesional; D: ciclos formativos; E: cursos de especialización.'],
  ['a', 'Carrera profesional', '¿Qué da acceso directo a un ciclo de grado superior?', 'El título de Bachillerato o el de Técnico de grado medio, entre otros', ['Solo el Bachillerato', 'Solo la prueba de acceso', 'El título de ESO'], 'Desde el título de Técnico Superior se puede acceder a la universidad.'],
  ['a', 'Carrera profesional', '¿Qué son las competencias profesionales de un título de FP?', 'El conjunto de conocimientos, destrezas y actitudes que permiten desempeñar las funciones de una profesión', ['Las notas del expediente', 'Los idiomas que se hablan', 'Los años de experiencia'], 'Se recogen en el perfil profesional de cada título.'],
]);

const CHANGES = {
  MOD: { label: 'Modificación sustancial', why: 'Cambio en la jornada, el horario, los turnos, el salario o el sistema de trabajo (art. 41 del Estatuto de los Trabajadores).' },
  MOV: { label: 'Movilidad geográfica', why: 'Traslado o desplazamiento a un centro de trabajo de otra localidad.' },
  SUS: { label: 'Suspensión del contrato', why: 'Se interrumpen temporalmente el trabajo y el salario, pero el contrato sigue vivo.' },
  EXT: { label: 'Extinción del contrato', why: 'El contrato termina definitivamente.' },
  FUN: { label: 'Movilidad funcional', why: 'Cambio de funciones dentro de la empresa.' },
};
const changeCase = classifyGen('ipe1-cc', {
  tag: 'Cambios en el contrato', question: '¿Qué situación es?', cats: CHANGES, order: ['MOD', 'MOV', 'SUS', 'EXT', 'FUN'],
  rows: [
    ['b', 'SUS', 'Una trabajadora está de baja por incapacidad temporal.'],
    ['b', 'EXT', 'Un trabajador presenta su dimisión.'],
    ['b', 'MOV', 'La empresa traslada a una administrativa de Logroño a su oficina de Bilbao de forma definitiva.'],
    ['b', 'MOD', 'La empresa cambia el horario de un trabajador de mañana a tarde.'],
    ['b', 'FUN', 'Durante un mes, una auxiliar administrativa atiende la recepción porque falta la recepcionista.'],
    ['b', 'EXT', 'La empresa despide a un trabajador por faltas repetidas de asistencia.'],
    ['a', 'SUS', 'La empresa aplica un ERTE y la plantilla deja de trabajar tres meses.'],
    ['a', 'MOD', 'La empresa implanta un sistema de turnos rotativos que antes no existía.'],
    ['a', 'MOV', 'Un técnico es desplazado cuatro meses a una obra en otra provincia y luego vuelve a su centro.'],
    ['a', 'SUS', 'Un trabajador es elegido diputado y pasa a excedencia forzosa.'],
    ['a', 'EXT', 'Termina un contrato temporal de sustitución porque la persona sustituida se reincorpora.'],
    ['a', 'FUN', 'Un trabajador realiza durante siete meses funciones de un grupo profesional superior.'],
  ],
});

// Delegados de prevención según la plantilla
function preventionDelegates(n) {
  if (n <= 49) return { v: '1', why: 'De 31 a 49 trabajadores: 1 delegado de prevención, elegido por y entre los delegados de personal.' };
  if (n <= 100) return { v: '2', why: 'De 50 a 100 trabajadores: 2 delegados de prevención.' };
  if (n <= 500) return { v: '3', why: 'De 101 a 500 trabajadores: 3 delegados de prevención.' };
  if (n <= 1000) return { v: '4', why: 'De 501 a 1.000 trabajadores: 4 delegados de prevención.' };
  if (n <= 2000) return { v: '5', why: 'De 1.001 a 2.000 trabajadores: 5 delegados de prevención.' };
  return { v: '6', why: 'De 2.001 a 3.000 trabajadores: 6 delegados de prevención.' };
}
const DELEG_ALL = ['1', '2', '3', '4', '5', '6'];
const delegGen = (used, level = 'basic') => {
  if (level !== 'advanced') return theory1b(used, level);
  const n = pick([rnd(31, 49), rnd(50, 100), rnd(101, 500), rnd(501, 1000), rnd(1001, 2000), rnd(2001, 3000)]);
  const r = preventionDelegates(n);
  const { options, correctIndex } = makeOptions(r.v, DELEG_ALL.filter((x) => x !== r.v));
  return { text: `<span class="xl-tag">Gestión de la prevención</span> Una empresa tiene <b>${num(n, 0)} trabajadores</b>. ¿Cuántos <b>delegados de prevención</b> le corresponden?`,
    options, correctIndex, formula: 'Escala del artículo 35 de la Ley de Prevención de Riesgos Laborales', steps: r.why };
};
delegGen.leveled = true;

const folCalc = (used, level = 'basic') => {
  if (level !== 'advanced' && Math.random() < 0.5) return theory(used, level);
  return pick(level === 'advanced' ? calcAdvanced : calcEasy)();
};
folCalc.leveled = true;

// La teoría propia pesa más; contratos y nóminas (de RR. HH.) también entran
const ipe1Gens = [
  theory, theory, theory1b, theory1b, theory1b, riskCase, contingencyCase, signCase, benefitCase, changeCase,
  repGen, delegGen, folCalc, folCalc, rrhh.theory, rrhh.contractCase, rrhh.conceptCase,
];
module.exports = { ipe1Gens, theory, theory1b, changeCase, delegGen, riskCase, contingencyCase, signCase, benefitCase, repGen, calcEasy, calcAdvanced };
