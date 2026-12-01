// Bloque "Recursos Humanos": tipos de contratos y nóminas (Estatuto de los Trabajadores tras la reforma laboral de 2021).
const { pick, shuffle, makeOptions, bankGen, classifyGen } = require('./bank-utils');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const eur = (x) => {
  const [e, d] = Math.abs(x).toFixed(2).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + d + ' €';
};
const r2 = (x) => Math.round(x * 100) / 100;

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('rrhh', [
  // ---- Contratos (fácil) ----
  ['b', 'Contratos', '¿Qué contrato no tiene fecha de finalización?', 'Indefinido', ['Temporal por circunstancias de la producción', 'Temporal por sustitución', 'De práctica profesional'], 'El contrato indefinido se concierta sin límite de tiempo; es la modalidad ordinaria tras la reforma laboral.'],
  ['b', 'Contratos', '¿Para qué sirve el período de prueba?', 'Para que empresa y trabajador comprueben si les interesa la relación laboral; durante él cualquiera puede rescindirla sin preaviso ni indemnización', ['Para que el trabajador aprenda el puesto sin cobrar', 'Para que la empresa no cotice a la Seguridad Social', 'Para alargar un contrato temporal'], 'El período de prueba debe pactarse por escrito y el trabajador cobra y cotiza con normalidad.'],
  ['b', 'Contratos', '¿Cuál es la edad mínima general para trabajar en España?', '16 años', ['14 años', '18 años', '15 años'], 'Los menores de 18 años tienen además limitaciones (no pueden hacer horas extra ni trabajo nocturno).'],
  ['b', 'Contratos', '¿Cuántos días de vacaciones anuales retribuidas corresponden como mínimo?', '30 días naturales', ['22 días naturales', '15 días laborables', '30 días laborables'], 'El Estatuto de los Trabajadores fija un mínimo de 30 días naturales al año; las vacaciones no se pueden cambiar por dinero salvo al terminar el contrato.'],
  ['b', 'Contratos', '¿Cuántas pagas extraordinarias al año corresponden como mínimo?', 'Dos', ['Una', 'Tres', 'Ninguna, dependen del convenio'], 'Una en Navidad y otra en la fecha que fije el convenio; el convenio puede permitir prorratearlas en las doce mensualidades.'],
  ['b', 'Contratos', '¿Qué contrato combina el trabajo retribuido en una empresa con estudios de formación profesional, universitarios o un certificado de profesionalidad?', 'Formación en alternancia', ['Práctica profesional', 'Fijo-discontinuo', 'Temporal por circunstancias de la producción'], 'El contrato para la formación en alternancia compatibiliza trabajo y formación.'],
  ['b', 'Contratos', '¿Qué documento entrega la empresa al terminar la relación laboral con la liquidación de las cantidades pendientes (salario, vacaciones no disfrutadas, parte de pagas extra)?', 'El finiquito', ['La nómina de vacaciones', 'El contrato de trabajo', 'El certificado de empresa'], 'El finiquito recoge las cantidades que se deben al trabajador al finalizar el contrato.'],
  ['b', 'Contratos', '¿Cómo se llama la jornada inferior a la de un trabajador a tiempo completo comparable?', 'Jornada a tiempo parcial', ['Jornada intensiva', 'Jornada reducida por guarda legal', 'Jornada partida'], 'El contrato a tiempo parcial puede ser indefinido o temporal.'],
  // ---- Contratos (avanzado) ----
  ['a', 'Contratos', '¿Qué contrato desapareció con la reforma laboral de 2021?', 'El contrato por obra o servicio determinado', ['El contrato fijo-discontinuo', 'El contrato de sustitución', 'El contrato a tiempo parcial'], 'Los contratos temporales quedan limitados a circunstancias de la producción y sustitución.'],
  ['a', 'Contratos', '¿Cuál es la duración máxima del contrato por circunstancias de la producción por un incremento imprevisible de la actividad?', '6 meses, ampliable a 1 año por convenio colectivo', ['3 meses, sin ampliación posible', '1 año, ampliable a 2', '90 días al año'], 'Los 90 días al año corresponden a situaciones ocasionales previsibles y de duración reducida (por ejemplo, campañas).'],
  ['a', 'Contratos', 'Sin convenio que diga otra cosa, ¿cuál es el período de prueba máximo para un técnico titulado?', '6 meses', ['2 meses', '3 meses', '1 año'], 'Para el resto de trabajadores es de 2 meses (3 meses en empresas de menos de 25 trabajadores).'],
  ['a', 'Contratos', '¿Qué indemnización corresponde al terminar un contrato temporal?', '12 días de salario por año trabajado', ['20 días de salario por año trabajado', '33 días de salario por año trabajado', 'Ninguna'], 'No se aplica a los contratos formativos ni a los de sustitución.'],
  ['a', 'Contratos', '¿Qué indemnización corresponde por un despido improcedente?', '33 días de salario por año trabajado, con un máximo de 24 mensualidades', ['20 días por año, con un máximo de 12 mensualidades', '12 días por año trabajado', '45 días por año, sin máximo'], 'El despido objetivo procedente se indemniza con 20 días por año (máximo 12 mensualidades).'],
  ['a', 'Contratos', '¿Qué indemnización corresponde por un despido objetivo procedente?', '20 días de salario por año trabajado, con un máximo de 12 mensualidades', ['33 días por año, con un máximo de 24 mensualidades', '12 días por año trabajado', 'Ninguna'], 'El despido disciplinario procedente no tiene indemnización.'],
  ['a', 'Contratos', '¿Cuál es el descanso mínimo entre el final de una jornada y el comienzo de la siguiente?', '12 horas', ['8 horas', '10 horas', '24 horas'], 'Además, el descanso semanal mínimo es de día y medio ininterrumpido.'],
  ['a', 'Contratos', '¿Cuántas horas extraordinarias se pueden hacer como máximo al año?', '80', ['40', '120', 'No hay límite'], 'No cuentan las compensadas con descanso en los cuatro meses siguientes ni las de fuerza mayor.'],
  ['a', 'Contratos', '¿Qué duración puede tener el contrato para la formación en alternancia?', 'Entre 3 meses y 2 años', ['Entre 6 meses y 1 año', 'Entre 1 y 3 años', 'Hasta 6 meses'], 'El de práctica profesional dura entre 6 meses y 1 año.'],
  ['a', 'Contratos', '¿Dentro de qué plazo tras terminar los estudios debe firmarse el contrato para la obtención de la práctica profesional?', 'Dentro de los 3 años siguientes (5 años si hay discapacidad)', ['Dentro del primer año', 'En cualquier momento', 'Dentro de los 6 meses siguientes'], 'Su finalidad es que la persona adquiera práctica profesional adecuada a su nivel de estudios.'],
  ['a', 'Contratos', '¿Qué ocurre con un contrato temporal celebrado sin causa o en fraude de ley?', 'Se considera indefinido', ['Es nulo y el trabajador no cobra', 'Se convierte en contrato formativo', 'Se prorroga automáticamente seis meses'], 'Lo mismo ocurre si el trabajador no ha sido dado de alta en la Seguridad Social cuando acaba el período de prueba.'],
  ['a', 'Contratos', '¿Cuándo adquiere la condición de fijo un trabajador que encadena contratos por circunstancias de la producción?', 'Si ha estado contratado más de 18 meses en un período de 24 meses, con dos o más contratos', ['Si encadena tres contratos, con independencia de su duración', 'A los 12 meses de trabajo en la empresa', 'Solo si lo dice el convenio'], 'Es la regla contra el encadenamiento de contratos temporales del artículo 15.5 del Estatuto.'],
  ['a', 'Contratos', '¿Cuántas horas de trabajo efectivo ordinario puede hacer como máximo un trabajador adulto en un día, salvo que el convenio establezca otra distribución?', '9 horas', ['8 horas', '10 horas', '12 horas'], 'Los menores de 18 años no pueden superar las 8 horas diarias, incluida la formación.'],
  // ---- Nóminas (fácil) ----
  ['b', 'Nóminas', '¿Cuál es el nombre oficial de la nómina?', 'Recibo individual justificativo del pago de salarios', ['Certificado de retenciones', 'Contrato de trabajo', 'Finiquito'], 'Es el documento que acredita el pago del salario y detalla devengos y deducciones.'],
  ['b', 'Nóminas', '¿Cómo se calcula el líquido a percibir?', 'Total devengado − total a deducir', ['Salario base + complementos', 'Base de cotización − IRPF', 'Total devengado + cotizaciones de la empresa'], 'Es la cantidad que realmente cobra el trabajador.'],
  ['b', 'Nóminas', '¿Qué son los devengos de una nómina?', 'Todas las cantidades que percibe el trabajador, salariales y no salariales', ['Las cantidades que se descuentan al trabajador', 'Las cotizaciones que paga la empresa', 'Las retenciones de IRPF'], 'Se dividen en percepciones salariales (salario base, complementos, horas extra…) y no salariales (dietas, plus de transporte…).'],
  ['b', 'Nóminas', '¿Quién ingresa en Hacienda la retención de IRPF de la nómina?', 'La empresa, que la descuenta del salario del trabajador', ['El trabajador, cada mes', 'La Seguridad Social', 'El banco donde se cobra la nómina'], 'La empresa actúa como retenedora: descuenta el IRPF y lo ingresa en la Agencia Tributaria.'],
  ['b', 'Nóminas', '¿De qué depende el porcentaje de retención de IRPF?', 'Del salario anual y de la situación personal y familiar del trabajador', ['Solo del tipo de contrato', 'Del tamaño de la empresa', 'Es igual para todos los trabajadores'], 'Por eso dos personas con el mismo sueldo pueden tener retenciones distintas.'],
  ['b', 'Nóminas', '¿Qué significa prorratear las pagas extraordinarias?', 'Repartir su importe entre las doce nóminas mensuales', ['Cobrarlas por adelantado en enero', 'Eliminarlas a cambio de más vacaciones', 'Pagarlas solo si hay beneficios'], 'Si se prorratean, cada mes se cobra una parte de las pagas en lugar de recibirlas enteras en su fecha.'],
  // ---- Nóminas (avanzado) ----
  ['a', 'Nóminas', '¿Qué conceptos forman la base de cotización por contingencias comunes?', 'La remuneración mensual más la prorrata de las pagas extraordinarias, sin las horas extraordinarias', ['El salario base más las horas extraordinarias', 'El líquido a percibir', 'Solo el salario base'], 'Las horas extraordinarias se suman en la base de contingencias profesionales.'],
  ['a', 'Nóminas', '¿Qué porcentaje cotiza el trabajador por contingencias comunes?', '4,70 %', ['23,60 %', '1,55 %', '6,35 %'], 'La empresa cotiza un 23,60 % por el mismo concepto.'],
  ['a', 'Nóminas', '¿Qué porcentaje cotiza por desempleo un trabajador con contrato indefinido?', '1,55 %', ['1,60 %', '0,10 %', '4,70 %'], 'Con contrato temporal el trabajador cotiza un 1,60 % por desempleo.'],
  ['a', 'Nóminas', '¿Qué porcentaje cotiza el trabajador por formación profesional?', '0,10 %', ['0,60 %', '1,55 %', '0,20 %'], 'La empresa cotiza un 0,60 % por formación profesional.'],
  ['a', 'Nóminas', '¿Sobre qué base se calcula la cotización por horas extraordinarias?', 'Sobre el importe de las horas extraordinarias realizadas', ['Sobre el salario base', 'Sobre el líquido a percibir', 'No cotizan'], 'Las horas extraordinarias normales cotizan a un tipo específico (el trabajador, un 4,70 %; las de fuerza mayor, un 2 %).'],
  ['a', 'Nóminas', '¿Qué cotizaciones paga SOLO la empresa?', 'Accidentes de trabajo y enfermedades profesionales y FOGASA', ['Contingencias comunes y desempleo', 'Formación profesional y desempleo', 'IRPF y contingencias comunes'], 'El trabajador no aporta nada por AT y EP ni por FOGASA.'],
]);

// ---------------------------------------------------------------------
// ¿Qué contrato corresponde?
// ---------------------------------------------------------------------
const CONTRACTS = {
  IND: { label: 'Indefinido', why: 'Se trata de una necesidad estable y permanente de la empresa: el contrato ordinario es el indefinido.' },
  FD: { label: 'Fijo-discontinuo', why: 'Trabajos de temporada o intermitentes que se repiten cada año: contrato fijo-discontinuo.' },
  CP: { label: 'Temporal por circunstancias de la producción', why: 'Aumentos de actividad puntuales (imprevisibles hasta 6 meses, o previsibles y breves hasta 90 días al año).' },
  SUS: { label: 'Temporal por sustitución', why: 'Sirve para sustituir a una persona con derecho a reserva del puesto, completar una jornada reducida o cubrir un puesto durante su proceso de selección.' },
  FA: { label: 'Formación en alternancia', why: 'Compatibiliza trabajo retribuido con formación (FP, universidad o certificado de profesionalidad).' },
  PP: { label: 'Práctica profesional', why: 'Para personas tituladas que adquieren práctica profesional acorde a sus estudios, dentro de los 3 años siguientes a terminarlos.' },
};
const contractCase = classifyGen('rrhh-ct', {
  tag: 'Contratos', question: '¿Qué contrato corresponde?', cats: CONTRACTS, order: ['IND', 'FD', 'CP', 'SUS', 'FA', 'PP'],
  rows: [
    ['b', 'IND', 'Una gestoría contrata a un administrativo para un puesto estable, sin fecha de finalización.'],
    ['b', 'SUS', 'Una empresa necesita cubrir el puesto de un trabajador que está de baja por incapacidad temporal.'],
    ['b', 'SUS', 'Una empresa contrata a alguien mientras una trabajadora disfruta de su permiso por nacimiento.'],
    ['b', 'CP', 'Una tienda de ropa necesita reforzar la plantilla durante las tres semanas de la campaña de Navidad.'],
    ['b', 'FD', 'Un hotel de playa que abre todos los años de mayo a octubre contrata camareros para la temporada.'],
    ['b', 'FA', 'Un alumno de FP compagina sus estudios en el instituto con un trabajo retribuido en una empresa del sector.'],
    ['b', 'PP', 'Una graduada en ADE que terminó la carrera hace un año es contratada para un puesto acorde a su titulación.'],
    ['a', 'CP', 'Una fábrica recibe un aumento imprevisto de pedidos que su plantilla no puede atender y necesita personal durante cuatro meses.'],
    ['a', 'CP', 'Una juguetería contrata personal durante seis semanas para la campaña de Reyes, que se repite cada año y es de corta duración.', 'Es una situación ocasional, previsible y de duración reducida: contrato por circunstancias de la producción, con un máximo de 90 días al año.'],
    ['a', 'SUS', 'Una empresa necesita cubrir un puesto vacante durante los dos meses que dura el proceso de selección para su cobertura definitiva.', 'El contrato de sustitución también sirve para cubrir un puesto durante su proceso de selección, con un máximo de 3 meses.'],
    ['a', 'SUS', 'Una empresa contrata a alguien para completar la jornada de una trabajadora que se la ha reducido por cuidado de un hijo.', 'El contrato de sustitución permite completar la jornada reducida de otra persona trabajadora.'],
    ['a', 'FD', 'Una empresa de comedores escolares necesita monitores solo durante el curso escolar, todos los años.', 'Es una actividad intermitente con períodos de ejecución ciertos que se repiten: fijo-discontinuo.'],
    ['a', 'IND', 'Un trabajador ha encadenado dos contratos por circunstancias de la producción durante 19 meses en un período de 24 meses.', 'Al superar 18 meses en 24 con dos o más contratos, adquiere la condición de fijo (indefinido).'],
    ['a', 'PP', 'Un técnico superior en Administración y Finanzas que acabó el ciclo hace dos años es contratado para adquirir experiencia en un puesto de su nivel.', 'Está dentro de los 3 años siguientes a terminar sus estudios y el puesto es acorde a su titulación.'],
    ['a', 'FA', 'Una persona de 25 años sin titulación es contratada en un almacén mientras cursa un certificado de profesionalidad de logística.', 'El contrato de formación en alternancia también se puede vincular a un certificado de profesionalidad.'],
  ],
});

// ---------------------------------------------------------------------
// Conceptos de la nómina
// ---------------------------------------------------------------------
const CONCEPTS = {
  SAL: { label: 'Percepción salarial', why: 'Retribuye el trabajo realizado: salario base y complementos salariales.' },
  NOSAL: { label: 'Percepción no salarial', why: 'Compensa gastos o perjuicios del trabajador (dietas, transporte, indemnizaciones…), no retribuye el trabajo.' },
  DED: { label: 'Deducción del trabajador', why: 'Se descuenta de la nómina: aportaciones del trabajador a la Seguridad Social, IRPF, anticipos…' },
  EMP: { label: 'Cotización a cargo de la empresa', why: 'La paga la empresa a la Seguridad Social y no se descuenta al trabajador.' },
};
const conceptCase = classifyGen('rrhh-cp', {
  tag: 'Nóminas', question: '¿Cómo se clasifica este concepto?', cats: CONCEPTS, order: ['SAL', 'NOSAL', 'DED', 'EMP'],
  rows: [
    ['b', 'SAL', 'Salario base'],
    ['b', 'SAL', 'Plus de antigüedad', 'Es un complemento salarial personal.'],
    ['b', 'SAL', 'Horas extraordinarias'],
    ['b', 'SAL', 'Paga extraordinaria de Navidad'],
    ['b', 'NOSAL', 'Dietas por un viaje de trabajo'],
    ['b', 'NOSAL', 'Plus de transporte', 'Compensa el gasto de desplazamiento al trabajo: es una percepción no salarial (aunque cotiza a la Seguridad Social).'],
    ['b', 'DED', 'Retención de IRPF'],
    ['b', 'DED', 'Anticipo de nómina ya cobrado'],
    ['b', 'DED', 'Cotización del trabajador por contingencias comunes (4,70 %)'],
    ['b', 'EMP', 'Cotización de la empresa por contingencias comunes (23,60 %)'],
    ['a', 'SAL', 'Plus de nocturnidad', 'Es un complemento salarial de puesto de trabajo.'],
    ['a', 'SAL', 'Plus de peligrosidad', 'Es un complemento salarial de puesto de trabajo.'],
    ['a', 'SAL', 'Comisiones por ventas', 'Retribuyen el resultado del trabajo: son salario.'],
    ['a', 'SAL', 'Incentivo por productividad', 'Es un complemento salarial por calidad o cantidad de trabajo.'],
    ['a', 'NOSAL', 'Indemnización por traslado a otra ciudad'],
    ['a', 'NOSAL', 'Plus por desgaste de herramientas propias del trabajador'],
    ['a', 'NOSAL', 'Indemnización por despido'],
    ['a', 'DED', 'Cotización del trabajador por desempleo'],
    ['a', 'DED', 'Cotización del trabajador por formación profesional (0,10 %)'],
    ['a', 'DED', 'Cotización del trabajador por horas extraordinarias'],
    ['a', 'EMP', 'Cotización por accidentes de trabajo y enfermedades profesionales', 'AT y EP lo paga íntegramente la empresa.'],
    ['a', 'EMP', 'Cotización al FOGASA (Fondo de Garantía Salarial)', 'El FOGASA lo paga íntegramente la empresa.'],
    ['a', 'EMP', 'Cotización de la empresa por desempleo'],
  ],
});

// ---------------------------------------------------------------------
// Cálculos de nómina con datos aleatorios
// ---------------------------------------------------------------------
function calc(text, correct, wrong, formula, steps) {
  const { options, correctIndex } = makeOptions(eur(correct), wrong.map(eur));
  return { text: `<span class="xl-tag">Cálculo de nómina</span> ${text}`, options, correctIndex, formula, steps };
}
const calcEasy = [
  // Líquido a percibir
  () => {
    const sb = rnd(110, 190) * 10, comp = rnd(5, 25) * 10, tr = rnd(4, 12) * 10;
    const dev = sb + comp + tr;
    const ss = r2(dev * 0.0635), irpf = r2(dev * pick([0.08, 0.1, 0.12, 0.14]));
    const liq = r2(dev - ss - irpf);
    return calc(`Una nómina tiene salario base ${eur(sb)}, plus de antigüedad ${eur(comp)} y plus de transporte ${eur(tr)}. Las deducciones son ${eur(ss)} de Seguridad Social y ${eur(irpf)} de IRPF. ¿Cuál es el <b>líquido a percibir</b>?`,
      liq, [dev, r2(dev - ss), r2(dev - irpf), r2(sb - ss - irpf), r2(dev + ss + irpf)],
      'Líquido = total devengado − total a deducir', `(${eur(sb)} + ${eur(comp)} + ${eur(tr)}) − (${eur(ss)} + ${eur(irpf)}) = <b>${eur(liq)}</b>`);
  },
  // Prorrata de pagas extra
  () => {
    const sb = rnd(110, 210) * 10;
    const pr = r2((sb * 2) / 12);
    return calc(`Un trabajador cobra un salario base de ${eur(sb)} al mes y tiene dos pagas extraordinarias de salario base. ¿Cuál es la <b>prorrata mensual</b> de las pagas extra?`,
      pr, [r2(sb / 12), r2((sb * 2) / 14), r2(sb * 2), r2(sb / 6 + 10)],
      'Prorrata = (importe de las pagas extra al año) / 12', `(${eur(sb)} × 2) / 12 = <b>${eur(pr)}</b>`);
  },
  // Retención de IRPF
  () => {
    const base = rnd(120, 260) * 10, t = pick([8, 10, 11, 12, 13, 15, 16, 18]);
    const ret = r2((base * t) / 100);
    return calc(`La base sujeta a retención de una nómina es ${eur(base)} y el tipo de IRPF es del ${t} %. ¿Qué <b>retención de IRPF</b> se aplica?`,
      ret, [r2(base - ret), r2((base * (t + 2)) / 100), r2(base / t), r2((base * t) / 1000)],
      'Retención = base × tipo de IRPF', `${eur(base)} × ${t} % = <b>${eur(ret)}</b>`);
  },
];
const calcAdvanced = [
  // Base de cotización por contingencias comunes
  () => {
    const sb = rnd(110, 200) * 10, comp = rnd(5, 30) * 10, he = rnd(3, 15) * 10;
    const pr = r2((sb * 2) / 12);
    const bccc = r2(sb + comp + pr);
    return calc(`Salario base ${eur(sb)}, plus de peligrosidad ${eur(comp)} y horas extraordinarias ${eur(he)}. Hay dos pagas extra de salario base (no prorrateadas). ¿Cuál es la <b>base de cotización por contingencias comunes</b>?`,
      bccc, [r2(sb + comp), r2(bccc + he), r2(sb + comp + he), r2(sb + comp + sb / 12)],
      'BCCC = remuneración mensual (sin horas extra) + prorrata de pagas extra', `${eur(sb)} + ${eur(comp)} + (${eur(sb)} × 2 / 12) = <b>${eur(bccc)}</b>`);
  },
  // Base de contingencias profesionales
  () => {
    const bccc = rnd(1300, 2600) + rnd(0, 99) / 100, he = rnd(4, 20) * 10;
    const bccp = r2(bccc + he);
    return calc(`La base de cotización por contingencias comunes de un trabajador es ${eur(bccc)} y este mes ha hecho ${eur(he)} en horas extraordinarias. ¿Cuál es la <b>base de cotización por contingencias profesionales</b>?`,
      bccp, [r2(bccc), r2(bccc - he), r2(bccc + 2 * he), r2(he * 12)],
      'BCCP = BCCC + horas extraordinarias', `${eur(bccc)} + ${eur(he)} = <b>${eur(bccp)}</b>`);
  },
  // Cuota del trabajador por contingencias comunes
  () => {
    const bccc = rnd(1300, 2800) + rnd(0, 99) / 100;
    const q = r2(bccc * 0.047);
    return calc(`La base de cotización por contingencias comunes es ${eur(bccc)}. ¿Cuánto <b>aporta el trabajador</b> por contingencias comunes?`,
      q, [r2(bccc * 0.236), r2(bccc * 0.0155), r2(bccc * 0.0635), r2(bccc * 0.001)],
      'Aportación del trabajador por CC = BCCC × 4,70 %', `${eur(bccc)} × 4,70 % = <b>${eur(q)}</b>`);
  },
  // Cuota por desempleo según contrato
  () => {
    const bccp = rnd(1300, 2800) + rnd(0, 99) / 100;
    const indef = Math.random() < 0.5, t = indef ? 1.55 : 1.6;
    const q = r2((bccp * t) / 100);
    return calc(`Un trabajador con contrato <b>${indef ? 'indefinido' : 'temporal'}</b> tiene una base de cotización por contingencias profesionales de ${eur(bccp)}. ¿Cuánto aporta por <b>desempleo</b>?`,
      q, [r2((bccp * (indef ? 1.6 : 1.55)) / 100), r2(bccp * 0.047), r2(bccp * 0.001), r2((bccp * 5.5) / 100)],
      `Desempleo trabajador = BCCP × ${t.toFixed(2).replace('.', ',')} %`, `${eur(bccp)} × ${t.toFixed(2).replace('.', ',')} % = <b>${eur(q)}</b> (${indef ? '1,55 % en contratos indefinidos' : '1,60 % en contratos temporales'})`);
  },
];
const payrollCalc = (used, level = 'basic') => pick(level === 'advanced' ? calcAdvanced : calcEasy)();
payrollCalc.leveled = true;

// La teoría aparece dos veces para que tenga más peso que cada tipo de caso práctico
const rrhhGens = [theory, theory, contractCase, conceptCase, payrollCalc];
module.exports = { rrhhGens, theory, contractCase, conceptCase, calcEasy, calcAdvanced };
