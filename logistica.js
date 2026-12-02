// Bloque "Logística": fichas de almacén (FIFO y PMP), costes de aprovisionamiento, análisis ABC,
// punto de pedido, stock de seguridad, lote económico, análisis de costes y punto muerto.
const { pick, shuffle, makeOptions, bankGen, classifyGen } = require('./bank-utils');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const r2 = (x) => Math.sign(x) * Math.round((Math.abs(x) + 1e-9) * 100) / 100;
const fmt = (x, dec = 2) => {
  const [e, d] = Math.abs(x).toFixed(dec).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (d ? ',' + d : '');
};
const eur = (x) => fmt(x) + ' €';
const uds = (n) => fmt(n, 0) + ' uds.';
const pct = (x) => fmt(x * 100, Number.isInteger(r2(x * 100)) ? 0 : 2) + ' %';
const num = (x) => fmt(x, Number.isInteger(r2(x)) ? 0 : 2);

// Tabla con el estilo de hoja de cálculo
function table(head, rows) {
  const cell = (v) => (typeof v === 'number' ? `<td class="n">${fmt(v, Number.isInteger(v) ? 0 : 2)}</td>` : `<td>${v}</td>`);
  return `<table class="xl-sheet"><tr>${head.map((h) => `<td class="hd">${h}</td>`).join('')}</tr>${rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</table>`;
}

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('lg', [
  // ---- Fichas de almacén (fácil) ----
  ['b', 'Fichas de almacén', '¿Qué es una ficha de almacén?', 'Un documento que registra las entradas, salidas y existencias de un artículo, en unidades y en valor', ['Un documento que acompaña a la mercancía en el transporte', 'La factura que envía el proveedor', 'El plano con la ubicación de las estanterías'], 'Permite conocer en todo momento las existencias y su valoración.'],
  ['b', 'Fichas de almacén', '¿Qué significa FIFO?', 'Primera entrada, primera salida: las salidas se valoran al precio de las existencias más antiguas', ['Última entrada, primera salida', 'Las salidas se valoran al precio medio de todas las existencias', 'Las salidas se valoran al precio de venta'], 'Del inglés First In, First Out.'],
  ['b', 'Fichas de almacén', '¿Cómo se valoran las salidas con el método del precio medio ponderado (PMP)?', 'Al precio medio de las existencias, que se recalcula después de cada entrada', ['Al precio de la primera compra', 'Al precio de la última compra', 'Al precio de venta al público'], 'PMP = valor total de las existencias / unidades en existencia.'],
  ['b', 'Fichas de almacén', '¿Qué métodos de valoración de existencias admite el Plan General de Contabilidad?', 'El precio medio ponderado y el FIFO', ['El LIFO y el FIFO', 'Solo el LIFO', 'El precio de venta y el LIFO'], 'El método LIFO (última entrada, primera salida) no está admitido.'],
  // ---- Fichas (avanzado) ----
  ['a', 'Fichas de almacén', 'Con precios en aumento (inflación), ¿qué método da un valor más alto a las existencias finales?', 'FIFO, porque las existencias que quedan son las compradas más recientemente, a precios más altos', ['PMP', 'Los dos dan siempre el mismo valor', 'Ninguno: el valor final no depende del método'], 'Por la misma razón, con FIFO el coste de las salidas es menor y el beneficio contable, mayor.'],
  ['a', 'Fichas de almacén', 'En la ficha de almacén, ¿cómo se registra una devolución de un cliente?', 'Como una entrada, valorada al precio al que salió la mercancía', ['Como una salida, al precio de venta', 'Como una entrada, al precio de venta', 'No se registra'], 'La mercancía vuelve al almacén con el mismo valor con el que salió.'],
  ['a', 'Fichas de almacén', 'En la ficha de almacén, ¿cómo se registra una devolución a un proveedor?', 'Como una salida, valorada al precio al que entró la mercancía', ['Como una entrada, al precio medio', 'Como una salida, al precio de venta', 'No se registra'], 'Se anula la entrada al mismo precio al que se registró.'],
  // ---- Costes de aprovisionamiento (fácil) ----
  ['b', 'Costes', '¿Qué es el coste de almacenamiento (o de posesión)?', 'Lo que cuesta mantener las existencias en el almacén: alquiler, seguros, personal, deterioro, coste financiero…', ['El precio que se paga al proveedor', 'El coste de tramitar cada pedido', 'Las ventas perdidas por falta de existencias'], 'Aumenta cuanto más stock se mantiene.'],
  ['b', 'Costes', '¿Qué es el coste de ruptura de stock?', 'El coste de quedarse sin existencias: ventas perdidas, clientes insatisfechos, paradas de producción…', ['El coste de los artículos rotos en el almacén', 'El coste de emitir un pedido', 'El coste del alquiler del almacén'], 'El stock de seguridad sirve precisamente para evitar roturas.'],
  ['b', 'Costes', '¿Qué es el coste de emisión (o de lanzamiento) de pedidos?', 'Lo que cuesta tramitar cada pedido: gestión administrativa, comunicaciones, recepción…', ['El precio de la mercancía', 'El coste de mantener el stock', 'El coste del seguro del almacén'], 'Cuantos más pedidos se hacen al año, mayor es este coste.'],
  // ---- Costes (avanzado) ----
  ['a', 'Costes', 'Si una empresa hace pedidos más grandes y menos frecuentes, ¿qué ocurre con sus costes?', 'Baja el coste de emisión de pedidos y sube el coste de almacenamiento', ['Bajan los dos', 'Suben los dos', 'Sube el coste de emisión y baja el de almacenamiento'], 'El lote económico busca el equilibrio entre ambos costes.'],
  ['a', 'Costes', 'En el lote económico de Wilson, ¿qué relación hay entre los costes en el punto óptimo?', 'El coste anual de emisión de pedidos es igual al coste anual de almacenamiento', ['El coste de adquisición es cero', 'El coste de almacenamiento es el doble que el de emisión', 'El coste de ruptura es máximo'], 'En ese punto el coste total de gestión del stock es mínimo.'],
  // ---- Análisis ABC (fácil) ----
  ['b', 'Análisis ABC', '¿Qué artículos forman el grupo A en un análisis ABC?', 'Pocos artículos que representan la mayor parte del valor del inventario (en torno al 80 %)', ['Muchos artículos de poco valor', 'Los artículos que más se venden en unidades', 'Los artículos más antiguos del almacén'], 'Se basa en el principio de Pareto (regla 80/20).'],
  ['b', 'Análisis ABC', '¿A qué artículos hay que dedicar un control más riguroso según el análisis ABC?', 'A los del grupo A', ['A los del grupo C', 'A todos por igual', 'A los del grupo B'], 'Los del grupo C, muy numerosos y de poco valor, se controlan de forma más sencilla.'],
  // ---- ABC (avanzado) ----
  ['a', 'Análisis ABC', '¿Con qué criterio se suelen ordenar los artículos para hacer un análisis ABC?', 'Por su valor anual (unidades consumidas × precio), de mayor a menor', ['Por orden alfabético', 'Por fecha de entrada en el almacén', 'Por tamaño o peso'], 'Después se calculan los porcentajes acumulados de valor y de número de artículos.'],
  ['a', 'Análisis ABC', 'En un análisis ABC típico, ¿qué porcentaje aproximado de los artículos forman el grupo C?', 'En torno al 50 %, aunque solo representan alrededor del 5 % del valor', ['En torno al 20 %', 'En torno al 5 %', 'En torno al 80 % del valor'], 'Es una referencia orientativa: A ≈ 20 % de artículos y 80 % del valor; B ≈ 30 % y 15 %; C ≈ 50 % y 5 %.'],
  // ---- Stocks y punto de pedido (fácil) ----
  ['b', 'Stocks', '¿Qué es el stock de seguridad?', 'Las existencias mínimas que se mantienen para cubrir retrasos en las entregas o aumentos de la demanda', ['Las existencias guardadas bajo llave', 'El stock máximo que cabe en el almacén', 'La mercancía asegurada contra incendios'], 'También se llama stock mínimo.'],
  ['b', 'Stocks', '¿Qué es el punto de pedido?', 'El nivel de existencias en el que hay que hacer un nuevo pedido para que llegue antes de agotar el stock de seguridad', ['El día del mes en que se pagan los pedidos', 'El lugar donde se reciben los pedidos', 'La cantidad que se pide cada vez'], 'Punto de pedido = stock de seguridad + consumo diario × plazo de entrega.'],
  ['b', 'Stocks', '¿Qué es el plazo de entrega (o de aprovisionamiento)?', 'El tiempo que pasa desde que se hace el pedido hasta que la mercancía llega al almacén', ['El tiempo que tarda en venderse la mercancía', 'El plazo para pagar al proveedor', 'El tiempo que dura la mercancía en el almacén'], 'Se usa para calcular el punto de pedido.'],
  // ---- Stocks (avanzado) ----
  ['a', 'Stocks', '¿Cómo se calcula el stock máximo?', 'Stock de seguridad + cantidad que se pide en cada pedido (lote)', ['Stock de seguridad × 2', 'Consumo diario × 365', 'Punto de pedido − stock de seguridad'], 'Es el nivel de existencias justo después de recibir un pedido.'],
  ['a', 'Stocks', '¿Cómo se calcula el stock medio con un modelo de lote constante?', 'Stock de seguridad + lote / 2', ['Stock máximo × 2', 'Lote × 2', 'Stock de seguridad − lote'], 'Las existencias oscilan entre el stock de seguridad y el stock máximo.'],
  ['a', 'Stocks', '¿Qué mide la rotación de existencias?', 'Las veces que se renueva el stock en un periodo: consumo (o coste de ventas) / stock medio', ['El número de artículos distintos del almacén', 'Los días que tarda el proveedor en servir', 'El orden en que se colocan las mercancías'], 'Cuanto mayor es la rotación, menos tiempo permanece la mercancía en el almacén.'],
  ['a', 'Stocks', '¿Qué supuestos tiene el modelo del lote económico de Wilson?', 'Demanda constante y conocida, plazo de entrega constante y sin roturas de stock', ['Demanda aleatoria y plazo de entrega variable', 'Precios que cambian cada mes', 'Pedidos de tamaño distinto cada vez'], 'Con esos supuestos, Q* = √(2 · D · Ce / Ca).'],
  // ---- Análisis de costes y punto muerto (fácil) ----
  ['b', 'Análisis de costes', '¿Qué es un coste fijo?', 'El que no depende del volumen de producción o de ventas, como el alquiler del almacén', ['El que aumenta con cada unidad producida', 'El que se paga una sola vez', 'El que no cambia nunca de precio'], 'Los costes variables, en cambio, aumentan con las unidades producidas o vendidas.'],
  ['b', 'Análisis de costes', '¿Qué es un coste directo?', 'El que se puede asignar claramente a un producto concreto, como su materia prima', ['El que se paga al contado', 'El que afecta a varios productos a la vez, como el alquiler', 'El que no se puede medir'], 'Los costes indirectos afectan a varios productos y hay que repartirlos.'],
  ['b', 'Análisis de costes', '¿Cómo se calcula el punto muerto en unidades?', 'Costes fijos / (precio de venta − coste variable unitario)', ['Costes fijos / precio de venta', 'Costes totales / unidades vendidas', '(Precio de venta − coste variable unitario) / costes fijos'], 'En el punto muerto los ingresos igualan a los costes totales.'],
  // ---- Análisis de costes (avanzado) ----
  ['a', 'Análisis de costes', '¿Cómo se calcula el coste total de producir una cantidad Q?', 'Costes fijos + coste variable unitario × Q', ['Coste variable unitario × Q', 'Costes fijos × Q', '(Costes fijos + coste variable unitario) / Q'], 'El coste unitario medio es el coste total dividido entre Q.'],
  ['a', 'Análisis de costes', 'Cuando aumenta la producción, ¿qué ocurre con el coste fijo por unidad?', 'Disminuye, porque los mismos costes fijos se reparten entre más unidades', ['Aumenta', 'No cambia', 'Se convierte en coste variable'], 'Por eso producir más suele reducir el coste unitario (economías de escala).'],
]);

// ---------------------------------------------------------------------
// Tipos de costes de aprovisionamiento
// ---------------------------------------------------------------------
const COSTS = {
  ADQ: { label: 'Coste de adquisición', why: 'Es el precio de la mercancía y los gastos para tenerla (transporte, aranceles…).' },
  EMI: { label: 'Coste de emisión de pedidos', why: 'Depende del número de pedidos que se tramitan, no de su tamaño.' },
  ALM: { label: 'Coste de almacenamiento', why: 'Se debe a mantener las existencias en el almacén.' },
  RUP: { label: 'Coste de ruptura de stock', why: 'Aparece cuando la empresa se queda sin existencias.' },
};
const costCase = classifyGen('lg-coste', {
  tag: 'Costes', question: '¿Qué tipo de coste de aprovisionamiento es?', cats: COSTS, order: ['ADQ', 'EMI', 'ALM', 'RUP'],
  rows: [
    ['b', 'ADQ', 'El precio que se paga al proveedor por la mercancía.'],
    ['b', 'ALM', 'El alquiler de la nave donde se guarda la mercancía.'],
    ['b', 'EMI', 'El tiempo del personal de compras dedicado a preparar y enviar cada pedido.'],
    ['b', 'RUP', 'Las ventas que se pierden porque no hay existencias del producto.'],
    ['b', 'ALM', 'El seguro contra incendios del almacén.'],
    ['b', 'ADQ', 'Los portes que cobra el transportista por traer la mercancía comprada.'],
    ['a', 'ALM', 'La pérdida de valor de los productos que se quedan obsoletos en el almacén.', 'La obsolescencia y el deterioro son costes de mantener stock.'],
    ['a', 'ALM', 'El interés que la empresa deja de ganar por tener dinero invertido en existencias.', 'Es el coste financiero (de oportunidad) de mantener stock.'],
    ['a', 'EMI', 'Las comunicaciones y la gestión administrativa necesarias para cada pedido.', 'Se repiten con cada pedido, sea grande o pequeño.'],
    ['a', 'EMI', 'La inspección de calidad que se hace al recibir cada pedido.', 'Es un coste por pedido recibido.'],
    ['a', 'RUP', 'La parada de la línea de producción por falta de una pieza.', 'Es consecuencia de quedarse sin existencias.'],
    ['a', 'RUP', 'El cliente que se marcha a la competencia porque no se le pudo servir a tiempo.', 'La pérdida de clientes es un coste de ruptura de stock.'],
  ],
});

// ---------------------------------------------------------------------
// Cálculos con datos aleatorios
// ---------------------------------------------------------------------
function calc(tag, text, correct, wrong, formula, steps, format = eur) {
  const seen = new Set([format(correct)]);
  const ws = wrong.map(format).filter((w) => !seen.has(w) && seen.add(w));
  for (const f of [1.1, 0.9, 1.2, 0.8, 1.05, 0.95, 1.3, 0.7]) {
    if (ws.length >= 3) break;
    const v = format === uds ? Math.round(correct * f) : r2(correct * f);
    const s = format(v);
    if (!seen.has(s)) { seen.add(s); ws.push(s); }
  }
  const { options, correctIndex } = makeOptions(format(correct), ws);
  // «uds.» seguido de punto final: se deja un solo punto
  return { text: `<span class="xl-tag">${tag}</span> ${text}`.replace(/uds\.\./g, 'uds.'), options, correctIndex, formula, steps };
}
const price = () => rnd(8, 60) / 2;          // 4,00 € – 30,00 € en saltos de 0,50

const calcEasy = [
  // PMP tras una compra
  () => {
    const q1 = rnd(2, 20) * 10, p1 = price(), q2 = rnd(2, 20) * 10;
    let p2 = price(); if (p2 === p1) p2 += 1;
    const pmp = r2((q1 * p1 + q2 * p2) / (q1 + q2));
    return calc('Fichas de almacén', `Existencias iniciales: ${uds(q1)} a ${eur(p1)}. Se compran ${uds(q2)} a ${eur(p2)}. ¿Cuál es el <b>precio medio ponderado</b> después de la compra?`,
      pmp, [r2((p1 + p2) / 2), p2, p1, r2((q1 * p1 + q2 * p2) / q2)],
      'PMP = (q₁ · p₁ + q₂ · p₂) / (q₁ + q₂)', `(${num(q1)} × ${eur(p1)} + ${num(q2)} × ${eur(p2)}) / ${num(q1 + q2)} = <b>${eur(pmp)}</b>`);
  },
  // FIFO: valor de una salida que agota el primer lote
  () => {
    const q1 = rnd(2, 15) * 10, p1 = price(), q2 = rnd(2, 15) * 10;
    let p2 = price(); if (p2 === p1) p2 += 1;
    const s = q1 + rnd(1, Math.max(1, q2 / 10 - 1)) * 10;   // agota el primer lote y toma parte del segundo
    const val = r2(q1 * p1 + (s - q1) * p2);
    return calc('FIFO', `Existencias iniciales: ${uds(q1)} a ${eur(p1)}. Después se compran ${uds(q2)} a ${eur(p2)}. Sale del almacén un pedido de ${uds(s)}. Con el método <b>FIFO</b>, ¿cuál es el <b>valor de la salida</b>?`,
      val, [r2(s * p2), r2(s * p1), r2(s * (q1 * p1 + q2 * p2) / (q1 + q2)), r2(q1 * p2 + (s - q1) * p1)],
      'FIFO: primero salen las unidades más antiguas', `${num(q1)} × ${eur(p1)} + ${num(s - q1)} × ${eur(p2)} = <b>${eur(val)}</b>`);
  },
  // Punto de pedido
  () => {
    const ss = rnd(4, 40) * 10, d = rnd(5, 60), l = rnd(2, 15);
    const pp = ss + d * l;
    return calc('Punto de pedido', `Una empresa consume ${uds(d)} al día, el proveedor tarda ${l} días en servir y el stock de seguridad es de ${uds(ss)}. ¿Cuál es el <b>punto de pedido</b>?`,
      pp, [d * l, ss + d, ss * l, pp + d], 'Punto de pedido = SS + consumo diario × plazo de entrega',
      `${num(ss)} + ${num(d)} × ${l} = <b>${uds(pp)}</b>`, uds);
  },
  // Número de pedidos al año
  () => {
    const q = rnd(2, 20) * 50, n = pick([4, 5, 6, 8, 10, 12, 15, 20, 24]);
    const dem = q * n;
    return calc('Aprovisionamiento', `La demanda anual de un artículo es de ${uds(dem)} y se piden ${uds(q)} cada vez. ¿Cuántos <b>pedidos al año</b> se hacen?`,
      n, [n * 2, Math.round(n / 2) || n + 1, Math.round(dem / 365), 12], 'Nº de pedidos = demanda anual / lote',
      `${num(dem)} / ${num(q)} = <b>${n} pedidos</b>`, (x) => fmt(x, 0) + ' pedidos');
  },
  // Análisis ABC: porcentaje de valor de un artículo
  () => {
    const names = shuffle(['Tornillos', 'Cables', 'Motores', 'Pintura', 'Tuercas', 'Bombillas', 'Paneles', 'Juntas']).slice(0, 5);
    const vals = [rnd(40, 70) * 1000, rnd(10, 20) * 1000, rnd(5, 9) * 1000, rnd(2, 4) * 1000, rnd(1, 2) * 1000];
    const total = vals.reduce((a, b) => a + b, 0);
    const k = rnd(0, 2);
    const p = vals[k] / total;
    const t = table(['Artículo', 'Valor anual (€)'], shuffle(names.map((nm, i) => [nm, vals[i]])));
    return calc('Análisis ABC', `${t}<span class="xl-ask">¿Qué <b>porcentaje del valor total</b> representa el artículo <b>${names[k]}</b>?</span>`,
      p, [vals[k] / vals[0] === 1 ? 0.8 : vals[k] / vals[0], 0.2, (vals[k] / total) / 2, 1 / 5],
      '% del valor = valor del artículo / valor total', `${fmt(vals[k], 0)} € / ${fmt(total, 0)} € = <b>${pct(p)}</b>`, pct);
  },
  // Punto muerto
  () => {
    const mu = pick([2, 4, 5, 8, 10, 12, 15]), q = rnd(10, 100) * 50, cvu = rnd(2, 30) * 1.5;
    const cf = q * mu, pv = r2(cvu + mu);
    return calc('Punto muerto', `Un almacén logístico tiene ${eur(cf)} de costes fijos al año. Cobra ${eur(pv)} por cada palé que gestiona y el coste variable por palé es de ${eur(cvu)}. ¿Cuántos palés debe gestionar para alcanzar el <b>punto muerto</b>?`,
      q, [Math.round(cf / pv), Math.round(cf / cvu), q * 2, Math.round(q / 2)], 'Punto muerto = CF / (PV − CVu)',
      `${eur(cf)} / (${eur(pv)} − ${eur(cvu)}) = <b>${fmt(q, 0)} palés</b>`, (x) => fmt(x, 0) + ' palés');
  },
];

const calcAdvanced = [
  // FIFO: valor de las existencias finales
  () => {
    const q1 = rnd(2, 12) * 10, p1 = price(), q2 = rnd(3, 15) * 10;
    let p2 = price(); if (p2 === p1) p2 += 1.5;
    const s = q1 + rnd(1, Math.max(1, q2 / 10 - 1)) * 10;
    const rest = q1 + q2 - s, val = r2(rest * p2);
    return calc('FIFO', `Existencias iniciales: ${uds(q1)} a ${eur(p1)}. Compra: ${uds(q2)} a ${eur(p2)}. Venta: ${uds(s)}. Con el método <b>FIFO</b>, ¿cuál es el <b>valor de las existencias finales</b>?`,
      val, [r2(rest * p1), r2(rest * (q1 * p1 + q2 * p2) / (q1 + q2)), r2(rest * (p1 + p2) / 2), r2(q2 * p2)],
      'FIFO: quedan las unidades más recientes', `Quedan ${num(rest)} uds. del último lote: ${num(rest)} × ${eur(p2)} = <b>${eur(val)}</b>`);
  },
  // PMP: compra, venta y nueva compra
  () => {
    const q1 = rnd(3, 12) * 10, p1 = price(), q2 = rnd(3, 12) * 10, p2 = price(), q3 = rnd(3, 12) * 10, p3 = price();
    const pmp1 = (q1 * p1 + q2 * p2) / (q1 + q2);
    const s = rnd(1, (q1 + q2) / 10 - 1) * 10;
    const st = q1 + q2 - s, val = st * pmp1;
    const pmp2 = r2((val + q3 * p3) / (st + q3));
    return calc('Precio medio ponderado', `Existencias iniciales: ${uds(q1)} a ${eur(p1)}. Compra: ${uds(q2)} a ${eur(p2)}. Venta: ${uds(s)}. Nueva compra: ${uds(q3)} a ${eur(p3)}. ¿Cuál es el <b>precio medio ponderado</b> tras la última compra?`,
      pmp2, [r2(pmp1), r2((q1 * p1 + q2 * p2 + q3 * p3) / (q1 + q2 + q3)), r2((p1 + p2 + p3) / 3), r2((pmp1 + p3) / 2)],
      'Se recalcula el PMP después de cada entrada', `PMP₁ = ${eur(r2(pmp1))}; quedan ${num(st)} uds. (${eur(r2(val))}); PMP₂ = (${eur(r2(val))} + ${num(q3)} × ${eur(p3)}) / ${num(st + q3)} = <b>${eur(pmp2)}</b>`);
  },
  // Lote económico de Wilson
  () => {
    let qs, d, ce, ca;
    for (let i = 0; i < 200; i++) {
      qs = rnd(2, 20) * 50; ce = pick([20, 25, 30, 40, 50, 60, 80, 100]); ca = pick([0.5, 1, 1.5, 2, 2.5, 4, 5]);
      d = (qs * qs * ca) / (2 * ce);
      if (Number.isInteger(d) && d >= 1000 && d <= 200000) break;
    }
    return calc('Lote económico', `Demanda anual: ${uds(d)}. Coste de emisión de cada pedido: ${eur(ce)}. Coste de almacenamiento por unidad y año: ${eur(ca)}. ¿Cuál es el <b>lote económico (volumen óptimo de pedido)</b>?`,
      qs, [Math.round(Math.sqrt((d * ce) / ca)), Math.round((2 * d * ce) / ca / 100), Math.round(Math.sqrt((2 * d * ca) / ce)), qs * 2],
      'Q* = √(2 · D · Ce / Ca)', `√(2 × ${num(d)} × ${num(ce)} / ${num(ca)}) = <b>${uds(qs)}</b>`, uds);
  },
  // Coste total de gestión del stock (emisión + almacenamiento)
  () => {
    const q = rnd(2, 16) * 50, n = pick([4, 5, 6, 8, 10, 12]), ce = pick([20, 30, 40, 50, 60, 80]), ca = pick([1, 1.5, 2, 2.5, 3, 4]);
    const d = q * n, ct = r2(n * ce + (q / 2) * ca);
    return calc('Costes de aprovisionamiento', `Demanda anual: ${uds(d)}. Lote: ${uds(q)}. Coste por pedido: ${eur(ce)}. Coste de almacenamiento por unidad y año: ${eur(ca)}. No hay stock de seguridad. ¿Cuál es el <b>coste anual de emisión más almacenamiento</b>?`,
      ct, [r2(n * ce + q * ca), r2(n * ce), r2((q / 2) * ca), r2(d * ce / q + d * ca)],
      'CT = (D / Q) · Ce + (Q / 2) · Ca', `(${num(d)} / ${num(q)}) × ${num(ce)} + (${num(q)} / 2) × ${num(ca)} = <b>${eur(ct)}</b>`);
  },
  // Stock de seguridad por retraso del proveedor
  () => {
    const d = rnd(5, 60), l = rnd(3, 10), lmax = l + rnd(1, 6);
    const ss = (lmax - l) * d;
    return calc('Stock de seguridad', `El consumo es de ${uds(d)} al día. El plazo de entrega normal es de ${l} días, pero el proveedor puede tardar hasta ${lmax} días. ¿Qué <b>stock de seguridad</b> se necesita para cubrir el retraso?`,
      ss, [lmax * d, l * d, ss + d * l, (lmax + l) * d], 'SS = (plazo máximo − plazo normal) × consumo diario',
      `(${lmax} − ${l}) × ${num(d)} = <b>${uds(ss)}</b>`, uds);
  },
  // Stock medio y stock máximo
  () => {
    const ss = rnd(2, 30) * 10, q = rnd(2, 30) * 20;
    if (Math.random() < 0.5) {
      return calc('Stocks', `El stock de seguridad es de ${uds(ss)} y cada pedido es de ${uds(q)}. ¿Cuál es el <b>stock medio</b>?`,
        ss + q / 2, [ss + q, q / 2, (ss + q) / 2, ss * 2 + q], 'Stock medio = SS + Q / 2', `${num(ss)} + ${num(q)} / 2 = <b>${uds(ss + q / 2)}</b>`, uds);
    }
    return calc('Stocks', `El stock de seguridad es de ${uds(ss)} y cada pedido es de ${uds(q)}. ¿Cuál es el <b>stock máximo</b>?`,
      ss + q, [ss + q / 2, q, ss * 2 + q, q - ss > 0 ? q - ss : q * 2], 'Stock máximo = SS + Q', `${num(ss)} + ${num(q)} = <b>${uds(ss + q)}</b>`, uds);
  },
  // Rotación de existencias
  () => {
    const sm = rnd(5, 60) * 100, r = pick([4, 5, 6, 8, 10, 12, 15, 20]);
    const cons = sm * r;
    return calc('Stocks', `El coste de las ventas anuales es de ${eur(cons)} y el stock medio, valorado a precio de coste, es de ${eur(sm)}. ¿Cuál es la <b>rotación de existencias</b>?`,
      r, [Math.round(365 / r), r * 2, Math.round(r / 2) || r + 1, 12], 'Rotación = coste de ventas / stock medio',
      `${eur(cons)} / ${eur(sm)} = <b>${r} veces al año</b>`, (x) => fmt(x, 0) + ' veces');
  },
  // Análisis ABC: qué artículos forman el grupo A
  () => {
    const names = shuffle(['Motores', 'Paneles', 'Cables', 'Pintura', 'Juntas', 'Tornillos', 'Tuercas', 'Arandelas']).slice(0, 6);
    const vals = [rnd(45, 60) * 1000, rnd(20, 28) * 1000, rnd(6, 9) * 1000, rnd(3, 5) * 1000, rnd(1, 2) * 1000, rnd(5, 9) * 100];
    const total = vals.reduce((a, b) => a + b, 0);
    const accA = (vals[0] + vals[1]) / total;
    const t = table(['Artículo', 'Valor anual (€)'], shuffle(names.map((nm, i) => [nm, vals[i]])));
    const correct = `${names[0]} y ${names[1]}`;
    const wrong = [`${names[0]}, ${names[1]} y ${names[2]}`, `${names[4]} y ${names[5]}`, names[0], `${names[2]} y ${names[3]}`];
    const { options, correctIndex } = makeOptions(correct, wrong);
    return {
      text: `<span class="xl-tag">Análisis ABC</span> ${t}<span class="xl-ask">Si el grupo A reúne alrededor del 80 % del valor, ¿qué artículos lo forman?</span>`,
      options, correctIndex,
      formula: correct,
      steps: `Ordenados por valor, los dos primeros suman ${fmt(vals[0] + vals[1], 0)} € de ${fmt(total, 0)} €, es decir, el ${pct(accA)} del valor total.`,
    };
  },
];

const lgCalc = (used, level = 'basic') => pick(level === 'advanced' ? calcAdvanced : calcEasy)();
lgCalc.leveled = true;

// Cálculo con doble peso: es el núcleo del bloque
const logisticaGens = [lgCalc, lgCalc, theory, costCase];
module.exports = { logisticaGens, theory, costCase, calcEasy, calcAdvanced };
