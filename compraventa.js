// Bloque "Compraventa": márgenes, precios, descuentos, facturas, punto muerto, contrato de compraventa y tipos de empresas.
const { pick, makeOptions, bankGen, classifyGen } = require('./bank-utils');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// Redondeo a céntimos «hacia fuera» (−448,875 → −448,88), como en las facturas
const r2 = (x) => Math.sign(x) * Math.round((Math.abs(x) + 1e-9) * 100) / 100;
const fmt = (x, dec = 2) => {
  const [e, d] = Math.abs(x).toFixed(dec).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (d ? ',' + d : '');
};
const eur = (x) => fmt(x) + ' €';
const pct = (x) => fmt(x * 100, Number.isInteger(r2(x * 100)) ? 0 : 2) + ' %';
const units = (n) => fmt(n, 0) + ' uds.';

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('cv', [
  // ---- Contrato de compraventa (fácil) ----
  ['b', 'Contrato', '¿Qué es un contrato de compraventa?', 'Un contrato por el que una parte se obliga a entregar una cosa y la otra a pagar por ella un precio cierto', ['Un contrato por el que una parte presta un servicio a cambio de un salario', 'Un contrato por el que se cede el uso de una cosa durante un tiempo a cambio de una renta', 'Un documento que acredita la entrega de la mercancía'], 'Es la definición del artículo 1445 del Código Civil.'],
  ['b', 'Contrato', '¿Cuáles son los elementos personales de un contrato de compraventa?', 'El vendedor y el comprador', ['La cosa y el precio', 'El precio y la forma de pago', 'El notario y los testigos'], 'Los elementos reales son la cosa (objeto) y el precio.'],
  ['b', 'Contrato', '¿Cuáles son los elementos reales de un contrato de compraventa?', 'La cosa (objeto) y el precio', ['El vendedor y el comprador', 'La forma escrita y la firma', 'La fecha y el lugar del contrato'], 'La cosa debe existir o poder existir, ser lícita y determinada; el precio, cierto y en dinero.'],
  ['b', 'Contrato', '¿Cuál es la principal obligación del comprador?', 'Pagar el precio en el tiempo y lugar pactados', ['Entregar la mercancía', 'Asegurar la mercancía durante el transporte', 'Emitir la factura'], 'El comprador también debe recibir la mercancía.'],
  ['b', 'Contrato', '¿Cuál es la principal obligación del vendedor?', 'Entregar la cosa vendida', ['Pagar el precio', 'Recibir la mercancía', 'Pagar el IVA de la operación a Hacienda en nombre del comprador'], 'Además, el vendedor responde del saneamiento: evicción y vicios ocultos.'],
  ['b', 'Contrato', '¿Qué documento acompaña a la mercancía y acredita que se ha entregado?', 'El albarán (nota de entrega)', ['La factura', 'El pedido', 'El presupuesto'], 'El comprador firma el albarán al recibir la mercancía; la factura se emite para cobrarla.'],
  ['b', 'Contrato', '¿Qué documento emite el comprador para solicitar la mercancía al proveedor?', 'El pedido', ['El albarán', 'La factura', 'El recibo'], 'El orden habitual es: presupuesto → pedido → albarán → factura → recibo.'],
  // ---- Contrato (avanzado) ----
  ['a', 'Contrato', 'Según el Código de Comercio, ¿cuándo es mercantil una compraventa?', 'Cuando se compran cosas muebles para revenderlas con ánimo de lucro', ['Siempre que intervenga una empresa', 'Cuando el precio supera los 3.000 €', 'Cuando se firma ante notario'], 'Es el criterio del artículo 325 del Código de Comercio; si se compra para consumo propio, la compraventa es civil.'],
  ['a', 'Contrato', '¿Cuándo se perfecciona (nace) el contrato de compraventa?', 'Cuando hay acuerdo sobre la cosa y el precio, aunque no se hayan entregado', ['Cuando se entrega la mercancía', 'Cuando se paga el precio', 'Cuando se firma la factura'], 'Es un contrato consensual: basta el consentimiento de las partes sobre la cosa y el precio.'],
  ['a', 'Contrato', '¿Qué son las arras penitenciales?', 'Una señal que permite desistir: si desiste el comprador las pierde y si desiste el vendedor las devuelve duplicadas', ['El pago aplazado del precio en varios plazos', 'Una penalización por retraso en la entrega', 'El seguro de la mercancía durante el transporte'], 'Las arras confirmatorias, en cambio, son solo un anticipo del precio.'],
  ['a', 'Contrato', '¿Qué es el saneamiento por vicios ocultos?', 'La obligación del vendedor de responder de los defectos ocultos de la cosa que la hacen impropia para su uso', ['La obligación del comprador de revisar la mercancía al recibirla', 'Un descuento por pronto pago', 'La limpieza de la mercancía antes de entregarla'], 'Junto con el saneamiento por evicción, es una obligación del vendedor.'],
  ['a', 'Contrato', '¿Qué contrato permite a un comercio recibir mercancía para venderla y pagar solo lo que venda, devolviendo el resto?', 'Contrato estimatorio', ['Contrato de suministro', 'Venta a plazos', 'Contrato de arrendamiento'], 'En el contrato de suministro, en cambio, se pactan entregas periódicas de mercancía.'],
  ['a', 'Contrato', '¿Qué Incoterm supone la máxima responsabilidad para el comprador, que recoge la mercancía en el almacén del vendedor?', 'EXW (en fábrica)', ['DDP (entregada con derechos pagados)', 'FOB (franco a bordo)', 'CIF (coste, seguro y flete)'], 'En DDP ocurre lo contrario: el vendedor asume todos los gastos y riesgos hasta el destino.'],
  // ---- Facturas (fácil) ----
  ['b', 'Facturas', '¿Qué es la base imponible de una factura?', 'El importe sobre el que se calcula el IVA', ['El total que paga el cliente', 'El importe del IVA', 'El precio sin descuentos'], 'Base imponible = importe bruto − descuentos en factura + gastos incluidos (portes, envases sin devolución…).'],
  ['b', 'Facturas', '¿Cómo se calcula el total de una factura (sin recargo ni retenciones)?', 'Base imponible + cuota de IVA', ['Base imponible − cuota de IVA', 'Importe bruto + descuentos', 'Cuota de IVA × tipo de IVA'], 'La cuota de IVA es la base imponible por el tipo de IVA.'],
  ['b', 'Facturas', '¿Qué dato es obligatorio en toda factura completa?', 'El número y, en su caso, la serie de la factura', ['El número de cuenta bancaria del cliente', 'La firma del comprador', 'El nombre del transportista'], 'También son obligatorios la fecha, los datos y NIF de las partes, la descripción, la base, el tipo y la cuota de IVA.'],
  ['b', 'Facturas', '¿Cuándo se emite una factura rectificativa?', 'Cuando la factura original tiene errores o cambia la base imponible (devoluciones, descuentos posteriores…)', ['Cada vez que el cliente paga', 'Cuando se envía la mercancía', 'Solo al final del año'], 'La factura rectificativa corrige o modifica una factura ya emitida.'],
  ['b', 'Facturas', 'Un cliente devuelve parte de la mercancía ya facturada. ¿Qué debe emitir el vendedor?', 'Una factura rectificativa con importe negativo', ['Una nueva factura con importe positivo', 'Un albarán', 'Nada: no hay que documentarlo'], 'La rectificativa reduce la base imponible y el IVA de la factura original.'],
  // ---- Facturas (avanzado) ----
  ['a', 'Facturas', '¿Qué debe identificar obligatoriamente una factura rectificativa?', 'La factura que rectifica (su número y fecha) y el motivo de la rectificación', ['Solo el nuevo importe total', 'El albarán de entrega', 'El número de cuenta del cliente'], 'Además, las rectificativas deben llevar una serie específica.'],
  ['a', 'Facturas', '¿Cómo deben numerarse las facturas rectificativas?', 'Con una serie específica, distinta de la de las facturas ordinarias', ['Con el mismo número que la factura original', 'No necesitan numeración', 'Con la numeración de los albaranes'], 'Lo exige el Reglamento de facturación.'],
  ['a', 'Facturas', 'Se concede a un cliente un rappel por volumen de compras del trimestre, ya facturadas. ¿Cómo se documenta?', 'Con una factura rectificativa que reduce la base imponible', ['Con un albarán', 'Con un nuevo pedido', 'No se documenta'], 'Los descuentos concedidos después de facturar se documentan con una factura rectificativa.'],
  ['a', 'Facturas', '¿Cuál es el límite general para poder emitir factura simplificada (antiguo tique)?', '400 € IVA incluido', ['1.000 € IVA incluido', '3.000 € sin IVA', 'No hay límite'], 'En algunos sectores, como el comercio minorista o la hostelería, el límite es de 3.000 € IVA incluido.'],
  ['a', 'Facturas', '¿Qué es el recargo de equivalencia?', 'Un recargo de IVA que el proveedor añade en las facturas a comerciantes minoristas acogidos a este régimen', ['Un descuento por pronto pago', 'Un impuesto sobre los beneficios', 'Una tasa municipal por vender en la calle'], 'Para el tipo general del 21 % el recargo es del 5,2 %.'],
  ['a', 'Facturas', '¿Forma parte de la base imponible un descuento por pronto pago concedido en la propia factura?', 'Sí: se resta para calcular la base imponible', ['No: se resta después de calcular el IVA', 'No: se suma a la base imponible', 'Solo si el cliente es una empresa'], 'Los descuentos que constan en la factura reducen la base imponible; los posteriores se documentan con rectificativa.'],
  // ---- Precios y márgenes (fácil) ----
  ['b', 'Precios', '¿Qué es el margen comercial?', 'La diferencia entre el precio de venta y el precio de coste', ['La suma del precio de venta y el IVA', 'El descuento que se hace al cliente', 'El total de la factura'], 'Puede expresarse en euros o en porcentaje sobre el coste o sobre la venta.'],
  ['b', 'Precios', '¿Qué gastos forman parte del precio de adquisición de una mercancía?', 'El precio de compra menos los descuentos, más los gastos hasta que llega al almacén (transporte, seguros, aranceles…)', ['Solo el precio que figura en el catálogo', 'El precio de compra más el IVA soportado deducible', 'El precio de venta al público'], 'El IVA soportado deducible no forma parte del precio de adquisición.'],
  ['b', 'Precios', 'Dos descuentos sucesivos del 10 % y del 5 % ¿equivalen a un descuento del 15 %?', 'No: el segundo se aplica sobre el precio ya rebajado, y equivalen al 14,5 %', ['Sí, siempre se suman', 'No: equivalen al 50 %', 'Sí, pero solo si se aplican el mismo día'], 'Descuentos encadenados: P × (1 − 0,10) × (1 − 0,05) = P × 0,855.'],
  // ---- Precios (avanzado) ----
  ['a', 'Precios', 'Un margen del 25 % sobre el precio de venta, ¿a qué margen sobre el precio de coste equivale?', 'Al 33,33 %', ['Al 25 %', 'Al 20 %', 'Al 75 %'], 'Si PV = 100, el margen es 25 y el coste 75: 25 / 75 = 33,33 % sobre el coste.'],
  ['a', 'Precios', '¿Qué diferencia hay entre el margen sobre coste y el margen sobre venta?', 'Que el porcentaje se calcula sobre el precio de coste o sobre el precio de venta, respectivamente', ['Ninguna, son lo mismo', 'Que uno incluye IVA y el otro no', 'Que uno es para productos y el otro para servicios'], 'Con margen sobre coste: PV = PC × (1 + m). Con margen sobre venta: PV = PC / (1 − m).'],
  // ---- Punto muerto (fácil) ----
  ['b', 'Punto muerto', '¿Qué es el punto muerto o umbral de rentabilidad?', 'El número de unidades que hay que vender para que los ingresos cubran todos los costes (beneficio cero)', ['El nivel de ventas en que la empresa obtiene el máximo beneficio', 'El precio más bajo al que se puede vender', 'El momento en que se agotan las existencias'], 'Por encima del punto muerto hay beneficios; por debajo, pérdidas.'],
  ['b', 'Punto muerto', '¿Cómo se calcula el punto muerto en unidades?', 'Costes fijos / (precio de venta − coste variable unitario)', ['Costes fijos / precio de venta', '(Costes fijos + costes variables) / unidades', 'Precio de venta − coste variable unitario'], 'La diferencia PV − CVu es el margen de contribución unitario.'],
  // ---- Punto muerto (avanzado) ----
  ['a', 'Punto muerto', 'Si suben los costes fijos de una empresa, ¿qué ocurre con su punto muerto?', 'Aumenta: hay que vender más unidades para cubrir los costes', ['Disminuye', 'No cambia', 'Se convierte en negativo'], 'El punto muerto es directamente proporcional a los costes fijos.'],
  ['a', 'Punto muerto', 'Si una empresa sube el precio de venta y los costes no cambian, ¿qué ocurre con su punto muerto?', 'Disminuye: cada unidad aporta más margen para cubrir los costes fijos', ['Aumenta', 'No cambia', 'Depende del IVA'], 'Al aumentar el margen de contribución unitario, se necesitan menos unidades.'],
  ['a', 'Punto muerto', '¿Qué es el margen de contribución unitario?', 'La diferencia entre el precio de venta y el coste variable unitario', ['La diferencia entre ingresos y costes fijos', 'El beneficio de cada unidad después de impuestos', 'El coste fijo dividido entre las unidades'], 'Es lo que aporta cada unidad vendida para cubrir los costes fijos.'],
  // ---- Tipos de empresas (fácil) ----
  ['b', 'Empresas', '¿A qué sector económico pertenece una empresa de transporte de mercancías?', 'Sector terciario (servicios)', ['Sector primario', 'Sector secundario', 'Sector cuaternario'], 'Primario: obtiene recursos naturales; secundario: los transforma (industria, construcción); terciario: servicios.'],
  ['b', 'Empresas', '¿A qué sector económico pertenece una fábrica de muebles?', 'Sector secundario (industria)', ['Sector primario', 'Sector terciario', 'Sector público'], 'El sector secundario transforma materias primas en productos.'],
  ['b', 'Empresas', '¿Qué responsabilidad tiene un empresario individual (autónomo) por las deudas de su negocio?', 'Ilimitada: responde con todos sus bienes, presentes y futuros', ['Limitada al capital aportado', 'Ninguna', 'Limitada a 3.000 €'], 'En las sociedades limitadas y anónimas, la responsabilidad de los socios se limita al capital aportado.'],
  ['b', 'Empresas', 'Según su tamaño, ¿cómo se llama una empresa con menos de 10 trabajadores?', 'Microempresa', ['Pequeña empresa', 'Mediana empresa', 'Gran empresa'], 'Pequeña: menos de 50 trabajadores; mediana: menos de 250 (criterios de la UE, junto con el volumen de negocio).'],
  // ---- Tipos de empresas (avanzado) ----
  ['a', 'Empresas', '¿Cuál es el capital mínimo para constituir una sociedad anónima?', '60.000 €, desembolsado al menos en un 25 %', ['3.000 €, totalmente desembolsado', '1 €', '120.000 €, totalmente desembolsado'], 'En la SA el capital se divide en acciones.'],
  ['a', 'Empresas', 'Desde la Ley Crea y Crece (2022), ¿cuál es el capital mínimo para constituir una sociedad limitada?', '1 €', ['3.000 €', '60.000 €', '6.000 €'], 'Mientras no alcance los 3.000 € debe destinar parte de los beneficios a reserva legal y los socios responden solidariamente de algunas deudas.'],
  ['a', 'Empresas', '¿Qué caracteriza a una sociedad laboral?', 'Que la mayoría del capital pertenece a los trabajadores con contrato indefinido', ['Que solo tiene un socio', 'Que no tiene ánimo de lucro', 'Que pertenece al Estado'], 'Puede ser sociedad limitada laboral (SLL) o sociedad anónima laboral (SAL).'],
  ['a', 'Empresas', 'Según su titularidad, ¿cómo se llama una empresa cuyo capital es en parte público y en parte privado?', 'Empresa mixta', ['Empresa pública', 'Empresa privada', 'Cooperativa'], 'En las empresas públicas el capital pertenece a la Administración.'],
])

// ---------------------------------------------------------------------
// Forma jurídica de la empresa
// ---------------------------------------------------------------------
const FORMS = {
  AUT: { label: 'Empresario individual (autónomo)', why: 'Una sola persona física, con responsabilidad ilimitada.' },
  SL: { label: 'Sociedad limitada', why: 'Capital dividido en participaciones y responsabilidad limitada al capital aportado.' },
  SA: { label: 'Sociedad anónima', why: 'Capital mínimo de 60.000 € dividido en acciones, que pueden transmitirse libremente.' },
  COOP: { label: 'Cooperativa', why: 'Personas que se asocian para satisfacer necesidades comunes, con gestión democrática (una persona, un voto).' },
  CB: { label: 'Comunidad de bienes', why: 'Varias personas que comparten la propiedad de un bien o negocio, sin crear una sociedad mercantil.' },
  LAB: { label: 'Sociedad laboral', why: 'La mayoría del capital pertenece a sus trabajadores con contrato indefinido.' },
};
const formCase = classifyGen('cv-forma', {
  tag: 'Empresas', question: '¿Qué forma jurídica tiene esta empresa?', cats: FORMS, order: ['AUT', 'SL', 'SA', 'COOP', 'CB', 'LAB'],
  rows: [
    ['b', 'AUT', 'Una fontanera trabaja por su cuenta, sin socios, y responde de las deudas con todo su patrimonio.'],
    ['b', 'SL', 'Tres amigos crean una empresa de diseño web con 3.000 € de capital dividido en participaciones.'],
    ['b', 'SA', 'Una gran empresa tiene un capital de 2 millones de euros dividido en acciones que cotizan en bolsa.'],
    ['b', 'COOP', 'Varios agricultores se unen para vender juntos su aceite; cada socio tiene un voto en la asamblea.'],
    ['b', 'CB', 'Dos hermanos heredan un local y lo explotan juntos como bar, sin constituir ninguna sociedad.'],
    ['a', 'LAB', 'Los trabajadores indefinidos de una imprenta compran el 60 % del capital de su empresa, que es una SL.', 'Si la mayoría del capital es de los trabajadores con contrato indefinido, es una sociedad laboral (SLL).'],
    ['a', 'SA', 'Una empresa se constituye con 60.000 € de capital, de los que los socios desembolsan 15.000 € al principio.', 'El capital mínimo de 60.000 € con un desembolso del 25 % corresponde a la sociedad anónima.'],
    ['a', 'SL', 'Un emprendedor crea una sociedad unipersonal con responsabilidad limitada y un capital de 1 €.', 'Desde la Ley Crea y Crece, una sociedad limitada puede constituirse con 1 € de capital.'],
    ['a', 'COOP', 'Un grupo de familias crea una empresa para comprar juntas alimentos ecológicos a mejor precio, con gestión democrática.', 'Es una cooperativa de consumo.'],
    ['a', 'AUT', 'Un diseñador gráfico se da de alta en el RETA y factura con su propio NIF.', 'El alta en el Régimen Especial de Trabajadores Autónomos corresponde al empresario individual.'],
  ],
});

// ---------------------------------------------------------------------
// Costes fijos y variables
// ---------------------------------------------------------------------
const COSTS = {
  CF: { label: 'Coste fijo', why: 'No depende de las unidades que se producen o venden.' },
  CV: { label: 'Coste variable', why: 'Aumenta o disminuye según las unidades que se producen o venden.' },
  ING: { label: 'Ingreso', why: 'Es una entrada de dinero por la actividad de la empresa, no un coste.' },
  INV: { label: 'Inversión', why: 'Es la compra de un bien duradero (activo); lo que se considera coste es su amortización anual.' },
};
const costCase = classifyGen('cv-coste', {
  tag: 'Punto muerto', question: 'Para calcular el punto muerto, ¿qué es?', cats: COSTS, order: ['CF', 'CV', 'ING', 'INV'],
  rows: [
    ['b', 'CF', 'El alquiler mensual del local de una tienda.'],
    ['b', 'CF', 'El sueldo del administrativo de la empresa.'],
    ['b', 'CV', 'La compra de la mercancía que se revende en la tienda.'],
    ['b', 'CV', 'La materia prima necesaria para fabricar cada unidad.'],
    ['b', 'ING', 'El dinero que se obtiene por vender los productos.'],
    ['b', 'INV', 'La compra de una furgoneta de reparto.'],
    ['a', 'CV', 'Las comisiones que cobran los comerciales por cada venta.', 'Dependen del número de ventas: coste variable.'],
    ['a', 'CV', 'Los envases y embalajes de cada producto vendido.', 'Se necesitan más cuanto más se vende: coste variable.'],
    ['a', 'CF', 'La prima anual del seguro del local.', 'Se paga igual se venda mucho o poco: coste fijo.'],
    ['a', 'CF', 'La amortización anual de la maquinaria.', 'Con el método lineal, la amortización es igual cada año: coste fijo.'],
    ['a', 'ING', 'Lo que cobra la empresa por alquilar una parte de su almacén a otra empresa.', 'Es un ingreso (ingreso por arrendamientos), no un coste.'],
    ['a', 'INV', 'La compra de una nueva máquina envasadora.', 'Es una inversión en inmovilizado; el coste para el punto muerto será su amortización.'],
  ],
});

// ---------------------------------------------------------------------
// Cálculos con datos aleatorios
// ---------------------------------------------------------------------
function calc(text, correct, wrong, formula, steps, format = eur) {
  // Si no hay 3 incorrectas distintas, se completan con valores cercanos a la correcta
  const seen = new Set([format(correct)]);
  const ws = wrong.map(format).filter((w) => !seen.has(w) && seen.add(w));
  const isUnits = format === units;
  for (const f of [1.1, 0.9, 1.2, 0.8, 1.05, 0.95]) {
    if (ws.length >= 3) break;
    const v = isUnits ? Math.round(correct * f) : r2(correct * f);
    const s = format(v);
    if (!seen.has(s)) { seen.add(s); ws.push(s); }
  }
  const { options, correctIndex } = makeOptions(format(correct), ws);
  return { text: `<span class="xl-tag">Cálculo</span> ${text}`, options, correctIndex, formula, steps };
}
const MARGINS = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6];

const calcEasy = [
  // Precio de venta con margen sobre coste
  () => {
    const pc = rnd(8, 80) * 5, m = pick(MARGINS);
    const pv = r2(pc * (1 + m));
    return calc(`Un producto tiene un precio de coste de ${eur(pc)}. Si la empresa aplica un <b>margen del ${pct(m)} sobre el precio de coste</b>, ¿cuál es el <b>precio de venta</b> (sin IVA)?`,
      pv, [r2(pc / (1 - m)), r2(pc * m), r2(pv * 1.21), r2(pc * (1 - m))],
      'PV = PC × (1 + margen)', `${eur(pc)} × (1 + ${pct(m)}) = <b>${eur(pv)}</b>`);
  },
  // Margen en euros
  () => {
    const pc = rnd(10, 90) * 5, pv = pc + rnd(4, 40) * 5;
    return calc(`Una tienda compra un artículo por ${eur(pc)} y lo vende por ${eur(pv)} (sin IVA). ¿Cuál es el <b>margen comercial en euros</b>?`,
      pv - pc, [pv + pc, r2((pv - pc) * 1.21), r2(pv * 0.79), pc],
      'Margen = PV − PC', `${eur(pv)} − ${eur(pc)} = <b>${eur(pv - pc)}</b>`);
  },
  // Descuento simple
  () => {
    const p = rnd(10, 120) * 5, d = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
    const r = r2(p * (1 - d));
    return calc(`Un artículo cuesta ${eur(p)} y tiene un <b>descuento del ${pct(d)}</b>. ¿Cuál es el <b>precio final</b>?`,
      r, [r2(p * d), r2(p * (1 + d)), r2(p - d * 100), r2(p * (1 - d) * 1.21)],
      'Precio final = precio × (1 − descuento)', `${eur(p)} × (1 − ${pct(d)}) = <b>${eur(r)}</b>`);
  },
  // Base imponible y total de una factura sencilla
  () => {
    const u = rnd(2, 40), p = rnd(4, 60) * 2.5, d = pick([0, 0.05, 0.1, 0.15]);
    const bruto = u * p, bi = r2(bruto * (1 - d)), total = r2(bi * 1.21);
    const desc = d ? ` con un <b>descuento comercial del ${pct(d)}</b>` : '';
    if (Math.random() < 0.5) {
      return calc(`Una factura incluye ${u} unidades a ${eur(p)} cada una${desc}. El IVA es del 21 %. ¿Cuál es la <b>base imponible</b>?`,
        bi, [total, r2(bruto), r2(bi * 0.21), r2(bruto * 1.21)],
        'BI = unidades × precio − descuentos', `${u} × ${eur(p)}${d ? ` × (1 − ${pct(d)})` : ''} = <b>${eur(bi)}</b>`);
    }
    return calc(`Una factura incluye ${u} unidades a ${eur(p)} cada una${desc}. El IVA es del 21 %. ¿Cuál es el <b>total de la factura</b>?`,
      total, [bi, r2(bruto * 1.21), r2(bi * 0.21), r2(bi * 1.1)],
      'Total = BI + IVA = BI × 1,21', `BI = ${eur(bi)} → ${eur(bi)} × 1,21 = <b>${eur(total)}</b>`);
  },
  // Punto muerto en unidades
  () => {
    const mu = pick([4, 5, 8, 10, 12, 15, 20, 25]), q = rnd(10, 100) * 50, cvu = rnd(2, 40) * 2.5;
    const cf = q * mu, pv = cvu + mu;
    return calc(`Una empresa tiene unos costes fijos de ${eur(cf)} al año. Vende cada unidad a ${eur(pv)} y el coste variable unitario es de ${eur(cvu)}. ¿Cuál es su <b>punto muerto</b>?`,
      q, [Math.round(cf / pv), Math.round(cf / cvu), q * 2, Math.round(q / 2)],
      'Punto muerto = CF / (PV − CVu)', `${eur(cf)} / (${eur(pv)} − ${eur(cvu)}) = ${eur(cf)} / ${eur(mu)} = <b>${units(q)}</b>`, units);
  },
];

const calcAdvanced = [
  // Precio de venta con margen sobre venta
  () => {
    const pc = rnd(8, 80) * 5, m = pick([0.2, 0.25, 0.3, 0.4, 0.5]);
    const pv = r2(pc / (1 - m));
    return calc(`Un producto tiene un precio de coste de ${eur(pc)}. Si la empresa quiere un <b>margen del ${pct(m)} sobre el precio de venta</b>, ¿a qué precio debe venderlo (sin IVA)?`,
      pv, [r2(pc * (1 + m)), r2(pc * (1 - m)), r2(pc / m), r2(pv * 1.21)],
      'PV = PC / (1 − margen sobre venta)', `${eur(pc)} / (1 − ${pct(m)}) = <b>${eur(pv)}</b>`);
  },
  // Porcentaje de margen sobre coste
  () => {
    const pc = rnd(8, 60) * 5, m = pick(MARGINS), pv = r2(pc * (1 + m));
    return calc(`Un artículo se compra por ${eur(pc)} y se vende por ${eur(pv)} (sin IVA). ¿Qué <b>porcentaje de margen sobre el precio de coste</b> se aplica?`,
      m, [(pv - pc) / pv, pc / pv, m / 2, 1 + m],
      'Margen sobre coste = (PV − PC) / PC', `(${eur(pv)} − ${eur(pc)}) / ${eur(pc)} = <b>${pct(m)}</b>`, pct);
  },
  // Descuentos encadenados
  () => {
    const p = rnd(20, 200) * 5, d1 = pick([0.1, 0.15, 0.2, 0.25]), d2 = pick([0.05, 0.1]);
    const r = r2(p * (1 - d1) * (1 - d2));
    return calc(`Un proveedor aplica a un artículo de ${eur(p)} un <b>descuento comercial del ${pct(d1)}</b> y, sobre el resultado, un <b>descuento por pronto pago del ${pct(d2)}</b>. ¿Cuál es el <b>importe final</b> (sin IVA)?`,
      r, [r2(p * (1 - d1 - d2)), r2(p * (1 - d1)), r2(p * (1 - d2)), r2(p * (d1 + d2))],
      'Descuentos encadenados: P × (1 − d₁) × (1 − d₂)', `${eur(p)} × (1 − ${pct(d1)}) × (1 − ${pct(d2)}) = <b>${eur(r)}</b>`);
  },
  // Precio de adquisición unitario
  () => {
    const u = pick([20, 25, 40, 50, 80, 100]), p = rnd(4, 40) * 2.5, d = pick([0.05, 0.1, 0.2]), t = rnd(4, 30) * 5;
    const pcu = r2((u * p * (1 - d) + t) / u);
    return calc(`Una empresa compra ${u} unidades a ${eur(p)} cada una, con un <b>descuento comercial del ${pct(d)}</b>, y paga ${eur(t)} de transporte. El IVA soportado es deducible. ¿Cuál es el <b>precio de adquisición de cada unidad</b>?`,
      pcu, [r2(p * (1 - d)), r2(pcu * 1.21), r2(p * (1 - d) + t), r2((u * p + t) / u)],
      'PC unitario = (importe − descuentos + gastos) / unidades', `(${u} × ${eur(p)} × (1 − ${pct(d)}) + ${eur(t)}) / ${u} = <b>${eur(pcu)}</b>`);
  },
  // Total de una factura completa
  () => {
    const u = rnd(5, 60), p = rnd(4, 40) * 2.5, d = pick([0.05, 0.1, 0.15]), pp = pick([0.02, 0.03, 0.05]), t = rnd(3, 12) * 5;
    const bi = r2(u * p * (1 - d) * (1 - pp) + t), total = r2(bi * 1.21);
    return calc(`Una factura incluye ${u} unidades a ${eur(p)}, un <b>descuento comercial del ${pct(d)}</b>, un <b>descuento por pronto pago del ${pct(pp)}</b> y ${eur(t)} de portes. El IVA es del 21 %. ¿Cuál es el <b>total de la factura</b>?`,
      total, [bi, r2((u * p * (1 - d) * (1 - pp)) * 1.21), r2((u * p * (1 - d - pp) + t) * 1.21), r2(u * p * 1.21 + t)],
      'BI = bruto × (1 − dc) × (1 − pp) + portes · Total = BI × 1,21', `BI = ${u} × ${eur(p)} × (1 − ${pct(d)}) × (1 − ${pct(pp)}) + ${eur(t)} = ${eur(bi)} → total = <b>${eur(total)}</b>`);
  },
  // Factura rectificativa por devolución
  () => {
    const u = rnd(20, 80), k = rnd(2, 8), p = rnd(4, 40) * 2.5, d = pick([0, 0.05, 0.1]);
    const bi = r2(-k * p * (1 - d)), total = r2(bi * 1.21);
    return calc(`Se emitió una factura de ${u} unidades a ${eur(p)}${d ? ` con un descuento comercial del ${pct(d)}` : ''} (IVA 21 %). El cliente <b>devuelve ${k} unidades</b>. ¿Cuál es el <b>total de la factura rectificativa</b>?`,
      total, [-total, bi, r2(-(u - k) * p * (1 - d) * 1.21), r2(bi * 0.21)],
      'Rectificativa: importe negativo de lo devuelto, con su IVA', `−${k} × ${eur(p)}${d ? ` × (1 − ${pct(d)})` : ''} = ${eur(bi)} de base → total = <b>${eur(total)}</b>`);
  },
  // Punto muerto en euros (cifra de ventas)
  () => {
    const mu = pick([4, 5, 8, 10, 12, 15, 20]), q = rnd(10, 80) * 50, cvu = rnd(2, 30) * 2.5;
    const cf = q * mu, pv = cvu + mu, ventas = r2(q * pv);
    return calc(`Costes fijos: ${eur(cf)}. Precio de venta: ${eur(pv)}. Coste variable unitario: ${eur(cvu)}. ¿Qué <b>cifra de ventas en euros</b> corresponde al punto muerto?`,
      ventas, [r2(ventas * 1.21), r2(q * cvu), cf, r2(q * mu)],
      'Ventas en el punto muerto = (CF / (PV − CVu)) × PV', `${eur(cf)} / ${eur(mu)} = ${units(q)} × ${eur(pv)} = <b>${eur(ventas)}</b>`);
  },
  // Beneficio para un volumen de ventas
  () => {
    const mu = pick([4, 5, 8, 10, 12, 15, 20]), cf = rnd(10, 80) * 500, cvu = rnd(2, 30) * 2.5;
    let q = rnd(5, 120) * 50;
    if (q * mu === cf) q += 50;              // evita el caso de resultado 0 (opciones repetidas)
    const pv = cvu + mu, b = q * mu - cf;
    return calc(`Costes fijos: ${eur(cf)}. Precio de venta: ${eur(pv)}. Coste variable unitario: ${eur(cvu)}. Si la empresa vende <b>${units(q)}</b>, ¿qué <b>resultado</b> obtiene?`,
      b, [q * pv - cf, q * mu, -b, q * pv - q * cvu],
      'Resultado = unidades × (PV − CVu) − CF', `${fmt(q, 0)} × (${eur(pv)} − ${eur(cvu)}) − ${eur(cf)} = <b>${eur(b)}</b>${b < 0 ? ' (pérdidas)' : ''}`);
  },
];
const cvCalc = (used, level = 'basic') => pick(level === 'advanced' ? calcAdvanced : calcEasy)();
cvCalc.leveled = true;

// Cálculo con doble peso: es el núcleo del bloque
const compraventaGens = [cvCalc, cvCalc, theory, formCase, costCase];
module.exports = { compraventaGens, theory, formCase, costCase, calcEasy, calcAdvanced };
