// Bloque "IPE II · Itinerario personal para la empleabilidad II": búsqueda de empleo y procesos de
// selección, competencias personales y sociales, emprendimiento e innovación, cliente e idea,
// entorno y competencia, proyecto sostenible, viabilidad económica y formas jurídicas e impuestos.
const { pick, makeOptions, bankGen, classifyGen } = require('./bank-utils');

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const r2 = (x) => Math.round(x * 100) / 100;
const num = (x, d = 2) => {
  const [e, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '−' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : '');
};
const eur = (x) => num(x) + ' €';
const uds = (x) => num(x, 0) + ' unidades';

// ---------------------------------------------------------------------
// Teoría
// ---------------------------------------------------------------------
const theory = bankGen('ipe2', [
  // ---- Búsqueda de empleo (fácil) ----
  ['b', 'Búsqueda de empleo', '¿Qué es el CV Europass?', 'Un modelo de currículum común en la Unión Europea', ['Un permiso para trabajar en otro país', 'Un título de idiomas', 'Un contrato de trabajo europeo'], 'Facilita que el currículum se entienda igual en cualquier país europeo.'],
  ['b', 'Búsqueda de empleo', '¿Qué es una autocandidatura?', 'Enviar el currículum a una empresa aunque no haya publicado ninguna oferta', ['Presentarse a unas elecciones sindicales', 'Contratarse a uno mismo como autónomo', 'Responder a una oferta publicada'], 'Conviene acompañarla de una carta de presentación adaptada a la empresa.'],
  ['b', 'Búsqueda de empleo', '¿Para qué sirve la carta de presentación?', 'Para explicar por qué te interesa el puesto y qué puedes aportar, acompañando al currículum', ['Para sustituir al currículum', 'Para pedir un aumento de sueldo', 'Para darse de baja en una empresa'], 'Debe ser breve y personalizada.'],
  ['b', 'Búsqueda de empleo', '¿Qué es mejor evitar en una entrevista de trabajo?', 'Hablar mal de empresas o jefes anteriores', ['Llevar preparadas preguntas sobre la empresa', 'Llegar unos minutos antes', 'Poner ejemplos de lo que has hecho'], 'Transmite una imagen negativa, aunque lo que cuentes sea cierto.'],
  ['b', 'Búsqueda de empleo', '¿Qué son las "soft skills" o competencias transversales?', 'Habilidades personales como la comunicación, el trabajo en equipo o la responsabilidad', ['Los conocimientos técnicos de un programa informático', 'Los títulos oficiales', 'Los idiomas certificados'], 'Las empresas las valoran tanto como los conocimientos técnicos.'],
  // ---- Búsqueda de empleo (avanzado) ----
  ['a', 'Búsqueda de empleo', '¿En qué consiste el método STAR para responder en una entrevista por competencias?', 'Explicar la Situación, la Tarea, la Acción que hiciste y el Resultado', ['Sonreír, Tutear, Agradecer y Repetir', 'Contar solo tus estudios', 'Responder siempre con preguntas'], 'Permite demostrar una competencia con un ejemplo real y ordenado.'],
  ['a', 'Búsqueda de empleo', '¿Qué es un DAFO personal?', 'Un análisis de tus Debilidades, Amenazas, Fortalezas y Oportunidades para buscar empleo', ['Un documento oficial de vida laboral', 'Un tipo de entrevista grupal', 'Un test psicotécnico'], 'Las debilidades y fortalezas son internas; las amenazas y oportunidades, del entorno.'],
  ['a', 'Búsqueda de empleo', '¿Qué documento recoge todos los periodos en los que una persona ha estado de alta en la Seguridad Social?', 'El informe de vida laboral', ['El certificado de empresa', 'El currículum', 'La tarjeta sanitaria'], 'Se puede descargar gratis en la sede electrónica de la Seguridad Social.'],
  ['a', 'Búsqueda de empleo', '¿Qué es una dinámica de grupo en un proceso de selección?', 'Una prueba en la que varias personas candidatas resuelven juntas una tarea mientras se observan sus competencias', ['Una entrevista con varias empresas a la vez', 'Un examen de conocimientos por escrito', 'Una fiesta de bienvenida'], 'Se observan el liderazgo, la comunicación o la capacidad de cooperar.'],
  // ---- Equipos y conflictos (fácil) ----
  ['b', 'Equipos y conflictos', '¿En qué se diferencia la mediación del arbitraje?', 'En la mediación un tercero propone soluciones; en el arbitraje un tercero decide y su decisión es obligatoria', ['Son lo mismo', 'En la mediación decide un juez', 'En el arbitraje las partes negocian solas'], 'En la negociación, en cambio, no interviene ningún tercero.'],
  ['b', 'Equipos y conflictos', '¿Qué estilo de comunicación defiende las propias opiniones respetando las de los demás?', 'Asertivo', ['Agresivo', 'Pasivo', 'Manipulador'], 'La comunicación asertiva es la más eficaz para resolver conflictos.'],
  ['b', 'Equipos y conflictos', '¿Qué es la escucha activa?', 'Prestar atención completa, mostrar interés y comprobar que se ha entendido lo que dice la otra persona', ['Interrumpir para dar tu opinión', 'Oír mientras haces otra cosa', 'Hablar más alto que los demás'], 'Incluye parafrasear, preguntar y mantener contacto visual.'],
  // ---- Equipos y conflictos (avanzado) ----
  ['a', 'Equipos y conflictos', '¿En qué fase de desarrollo de un equipo aparecen tensiones y luchas por el liderazgo?', 'Conflicto (tormenta)', ['Formación', 'Normalización', 'Rendimiento'], 'Según Tuckman, las fases son formación, conflicto, normalización, rendimiento y disolución.'],
  ['a', 'Equipos y conflictos', '¿Qué estilo de afrontar un conflicto busca una solución que satisfaga por completo a las dos partes?', 'Colaboración', ['Evitación', 'Competición', 'Acomodación'], 'El compromiso, en cambio, busca un punto intermedio en el que cada parte cede algo.'],
  ['a', 'Equipos y conflictos', 'Según Belbin, ¿qué rol aporta ideas nuevas y creativas al equipo?', 'Cerebro (creativo)', ['Finalizador', 'Implementador', 'Cohesionador'], 'El finalizador pule los detalles, el implementador convierte las ideas en acciones y el cohesionador cuida el ambiente.'],
  // ---- Procesos de selección ----
  ['b', 'Selección', '¿Qué es el mercado de trabajo oculto?', 'Las ofertas que no se publican y se cubren por contactos, recomendaciones o autocandidaturas', ['Las ofertas ilegales', 'Las ofertas del extranjero', 'Las ofertas de empleo público'], 'Una buena red de contactos (networking) da acceso a muchas de estas ofertas.'],
  ['b', 'Selección', '¿Qué es una oferta de empleo público?', 'Las plazas que convocan las Administraciones públicas y se cubren por oposición, concurso o concurso-oposición', ['Una oferta publicada en un periódico', 'Cualquier oferta de una ETT', 'Un trabajo de voluntariado'], 'Las convocatorias se publican en el BOE o en los boletines oficiales.'],
  ['b', 'Selección', '¿Qué es la marca personal?', 'La imagen profesional que proyectas y cómo te perciben los demás, también en internet', ['El logotipo de tu empresa', 'Tu firma electrónica', 'Tu número de afiliación'], 'Se cuida, por ejemplo, con un perfil profesional actualizado en redes como LinkedIn.'],
  ['b', 'Selección', '¿Qué es una empresa de trabajo temporal (ETT)?', 'Una empresa que contrata personas para cederlas temporalmente a otras empresas usuarias', ['Un servicio público de empleo', 'Una empresa que solo contrata a jóvenes', 'Una agencia de viajes'], 'Las personas cedidas tienen derecho a las mismas condiciones esenciales que la plantilla de la empresa usuaria.'],
  ['b', 'Selección', '¿Qué conviene revisar de tu huella digital antes de buscar empleo?', 'Lo que aparece sobre ti en internet y en tus redes sociales públicas', ['Tu historial médico', 'Tu saldo bancario', 'Nada, las empresas no miran internet'], 'Muchas personas seleccionadoras buscan a las candidaturas en internet.'],
  ['a', 'Selección', '¿Qué diferencia hay entre oposición y concurso en el empleo público?', 'En la oposición se superan pruebas de capacidad; en el concurso se valoran méritos como la experiencia o la formación', ['Son lo mismo', 'El concurso es solo para empresas privadas', 'La oposición no tiene exámenes'], 'El concurso-oposición combina las dos fases.'],
  ['a', 'Selección', '¿Qué es el networking?', 'Crear y cuidar una red de contactos profesionales que puede abrir oportunidades de empleo', ['Trabajar en red desde casa', 'Un tipo de contrato temporal', 'Un programa informático de selección'], 'Ferias de empleo, prácticas y redes profesionales son buenas ocasiones para hacerlo.'],
  ['a', 'Selección', '¿Qué es un assessment center en un proceso de selección?', 'Una jornada con varias pruebas (dinámicas, casos, entrevistas) para observar las competencias de las candidaturas', ['Un centro de formación para desempleados', 'Una oficina del SEPE', 'Un test psicotécnico en papel'], 'Lo usan sobre todo grandes empresas en procesos con muchas candidaturas.'],
  ['a', 'Selección', '¿Qué es la Garantía Juvenil?', 'Un programa europeo para que las personas jóvenes que ni estudian ni trabajan reciban una oferta de empleo, formación o prácticas', ['Un seguro de desempleo para menores de 18 años', 'Un contrato indefinido obligatorio', 'Una beca universitaria'], 'Hay que inscribirse en su sistema nacional.'],
  // ---- Competencias personales y sociales ----
  ['b', 'Competencias personales', '¿Qué es la inteligencia emocional?', 'La capacidad de reconocer y gestionar las emociones propias y de entender las de los demás', ['Tener un cociente intelectual alto', 'No mostrar nunca emociones', 'Saber muchos idiomas'], 'Daniel Goleman la popularizó como clave del éxito profesional.'],
  ['b', 'Competencias personales', '¿Qué es la empatía?', 'La capacidad de ponerse en el lugar de otra persona y comprender cómo se siente', ['Estar siempre de acuerdo con todos', 'Imponer tu opinión con amabilidad', 'Evitar los conflictos'], 'Es uno de los componentes de la inteligencia emocional.'],
  ['b', 'Competencias personales', '¿Qué es la resiliencia?', 'La capacidad de adaptarse y recuperarse ante las dificultades', ['La resistencia física', 'La obediencia a los superiores', 'La rapidez al escribir'], 'Es muy valorada en entornos de trabajo cambiantes.'],
  ['b', 'Competencias personales', '¿Qué significa ser una persona proactiva en el trabajo?', 'Tomar la iniciativa y anticiparse a los problemas en lugar de esperar instrucciones', ['Trabajar más horas que nadie', 'Hacer solo lo que se pide', 'Cambiar de empresa a menudo'], 'Es una de las competencias transversales más buscadas.'],
  ['a', 'Competencias personales', '¿Cuáles son los cinco componentes de la inteligencia emocional según Goleman?', 'Autoconciencia, autorregulación, motivación, empatía y habilidades sociales', ['Memoria, lógica, cálculo, lenguaje y atención', 'Liderazgo, autoridad, control, disciplina y orden', 'Vista, oído, olfato, gusto y tacto'], 'Los tres primeros son competencias personales; los dos últimos, sociales.'],
  ['a', 'Competencias personales', 'En una negociación, ¿qué estrategia busca que las dos partes salgan ganando?', 'La estrategia colaborativa (ganar-ganar)', ['La estrategia competitiva (ganar-perder)', 'La evitación', 'La cesión total'], 'Se centra en los intereses de las partes, no en sus posiciones.'],
  ['a', 'Competencias personales', '¿Cómo debe darse un feedback constructivo?', 'Sobre conductas concretas, con respeto y proponiendo mejoras', ['Sobre la personalidad de la persona', 'Solo cuando algo sale mal y en público', 'De forma general y sin ejemplos'], 'Así la otra persona sabe exactamente qué mantener y qué mejorar.'],
  ['a', 'Competencias personales', '¿Qué es el liderazgo situacional?', 'Adaptar el estilo de liderazgo al grado de madurez y competencia de cada persona del equipo', ['Mandar siempre de la misma forma', 'Delegar todo desde el primer día', 'Liderar solo en situaciones de crisis'], 'Va de dirigir (poca madurez) a delegar (mucha madurez).'],
  // ---- Emprendimiento e innovación ----
  ['b', 'Emprendimiento', '¿Qué es una persona intraemprendedora?', 'Quien desarrolla ideas e innovaciones dentro de la empresa en la que trabaja por cuenta ajena', ['Quien crea su propia empresa', 'Quien trabaja en el extranjero', 'Quien solo trabaja desde casa'], 'Muchas empresas fomentan el intraemprendimiento para innovar.'],
  ['b', 'Emprendimiento', '¿Qué es un producto mínimo viable (PMV o MVP)?', 'Una versión sencilla del producto con lo justo para probarlo con clientes reales y aprender', ['El producto más barato del mercado', 'Un producto defectuoso', 'La última versión del producto'], 'Es una idea central del método Lean Startup.'],
  ['b', 'Emprendimiento', '¿Qué es una startup?', 'Una empresa emergente, normalmente tecnológica, con un modelo de negocio innovador y gran capacidad de crecimiento', ['Cualquier empresa con menos de 10 trabajadores', 'Una empresa pública', 'Una tienda tradicional'], 'La Ley 28/2022 de fomento de las empresas emergentes les da ventajas fiscales.'],
  ['b', 'Emprendimiento', '¿Qué diferencia hay entre innovación incremental y disruptiva?', 'La incremental mejora algo que ya existe; la disruptiva crea algo nuevo que cambia el mercado', ['Son lo mismo', 'La disruptiva es siempre más barata', 'La incremental es ilegal'], 'Por ejemplo, una nueva versión de un móvil frente a la aparición del smartphone.'],
  ['a', 'Emprendimiento', '¿Cuál es el orden de las fases del design thinking?', 'Empatizar, definir, idear, prototipar y testear', ['Idear, testear, definir, empatizar y prototipar', 'Definir, prototipar, empatizar, testear e idear', 'Testear, idear, prototipar, definir y empatizar'], 'Es una metodología centrada en las necesidades de las personas usuarias.'],
  ['a', 'Emprendimiento', '¿Qué ciclo propone el método Lean Startup?', 'Crear, medir y aprender', ['Planificar, ejecutar y cerrar', 'Producir, vender y cobrar', 'Analizar, diseñar y fabricar'], 'Si los datos no validan la idea, se pivota: se cambia algún aspecto del modelo.'],
  ['a', 'Emprendimiento', '¿Cuántos bloques tiene el Business Model Canvas de Osterwalder?', '9', ['4', '6', '12'], 'Entre ellos: segmentos de clientes, propuesta de valor, canales, fuentes de ingresos y estructura de costes.'],
  ['a', 'Emprendimiento', '¿Qué significa pivotar en una startup?', 'Cambiar algún elemento importante del modelo de negocio tras comprobar que la idea inicial no funciona', ['Cerrar la empresa', 'Vender la empresa', 'Contratar más personal'], 'Pivotar a tiempo evita gastar recursos en una idea que el mercado no valida.'],
  ['a', 'Emprendimiento', '¿Qué es Scrum?', 'Un marco de trabajo ágil que organiza el trabajo en ciclos cortos llamados sprints', ['Un tipo de contrato', 'Un impuesto', 'Un programa de contabilidad'], 'Es una de las metodologías ágiles más usadas para desarrollar proyectos.'],
  // ---- Cliente e idea ----
  ['b', 'Cliente e idea', '¿Qué es la propuesta de valor?', 'Lo que hace que tu producto resuelva un problema o una necesidad de los clientes mejor que otros', ['El precio de venta', 'El capital social', 'El logotipo'], 'Responde a la pregunta: ¿por qué deberían comprarme a mí?'],
  ['b', 'Cliente e idea', '¿Qué es un buyer persona?', 'Un perfil semificticio del cliente ideal, con sus datos, necesidades y motivaciones', ['Un comprador profesional de la empresa', 'Una persona que compra acciones', 'El cliente que más gasta'], 'Ayuda a orientar el producto y la comunicación.'],
  ['a', 'Cliente e idea', '¿Para qué sirve el mapa de empatía?', 'Para conocer al cliente analizando lo que piensa, siente, ve, oye, dice y hace', ['Para dibujar la ubicación de la empresa', 'Para calcular el precio', 'Para organizar el almacén'], 'Se usa en la primera fase del design thinking.'],
  ['a', 'Cliente e idea', '¿Qué es validar una idea de negocio?', 'Comprobar con clientes reales que el problema existe y que están dispuestos a pagar por la solución', ['Registrar la marca', 'Pedir un préstamo', 'Constituir la sociedad'], 'Se hace con entrevistas, encuestas, prototipos o un producto mínimo viable.'],
  // ---- Entorno y competencia ----
  ['b', 'Entorno', '¿Qué analiza el DAFO de una empresa?', 'Sus debilidades y fortalezas (internas) y sus amenazas y oportunidades (externas)', ['Solo sus deudas', 'Solo sus ventas', 'Solo a sus competidores'], 'Después, el análisis CAME propone estrategias.'],
  ['b', 'Entorno', '¿Qué analiza el modelo PESTEL?', 'Los factores políticos, económicos, sociales, tecnológicos, ecológicos y legales del entorno general', ['Los productos, empleados, socios, tiendas, envases y logotipos', 'Solo la competencia', 'Los costes de la empresa'], 'Son factores que la empresa no controla, pero le afectan.'],
  ['b', 'Entorno', '¿Qué es la competencia de una empresa?', 'Las empresas que ofrecen productos iguales o que satisfacen la misma necesidad', ['Sus proveedores', 'Sus trabajadores', 'La Administración'], 'Conviene estudiar sus precios, productos y puntos fuertes y débiles.'],
  ['a', 'Entorno', '¿Qué significa CAME?', 'Corregir las debilidades, Afrontar las amenazas, Mantener las fortalezas y Explotar las oportunidades', ['Comprar, Almacenar, Mover y Entregar', 'Calcular, Analizar, Medir y Evaluar', 'Contratar, Asesorar, Motivar y Escuchar'], 'Convierte el diagnóstico DAFO en estrategias.'],
  ['a', 'Entorno', '¿Cuáles son las cinco fuerzas de Porter?', 'Rivalidad entre competidores, amenaza de nuevos competidores, amenaza de productos sustitutivos y poder de negociación de proveedores y de clientes', ['Las cinco áreas de la empresa', 'Los cinco factores PESTEL', 'Los cinco tipos de sociedad'], 'Analizan el entorno específico o sector de la empresa.'],
  ['a', 'Entorno', '¿Qué es un producto sustitutivo?', 'Un producto distinto que satisface la misma necesidad, como el tren frente al avión', ['Un producto de otra marca exactamente igual', 'Un recambio', 'Un producto defectuoso'], 'Su amenaza es una de las cinco fuerzas de Porter.'],
  // ---- Proyecto sostenible ----
  ['b', 'Sostenibilidad', '¿Cuántos Objetivos de Desarrollo Sostenible (ODS) recoge la Agenda 2030?', '17', ['10', '12', '25'], 'Los aprobó la ONU en 2015; por ejemplo, el ODS 8 es trabajo decente y crecimiento económico.'],
  ['b', 'Sostenibilidad', '¿Qué es la responsabilidad social corporativa (RSC)?', 'El compromiso voluntario de la empresa con la sociedad y el medio ambiente, más allá de lo que exige la ley', ['Una multa por contaminar', 'Un impuesto social', 'La obligación de tener beneficios'], 'Incluye, por ejemplo, políticas de igualdad, conciliación o reducción de residuos.'],
  ['b', 'Sostenibilidad', '¿Qué es la economía circular?', 'Un modelo que alarga la vida de los productos y aprovecha los residuos como recursos', ['Vender solo en el barrio', 'Producir, usar y tirar', 'Un sistema de pagos en efectivo'], 'Se resume en reducir, reutilizar, reparar y reciclar.'],
  ['a', 'Sostenibilidad', '¿Qué entidades forman parte de la economía social?', 'Cooperativas, sociedades laborales, mutualidades, centros especiales de empleo y empresas de inserción, entre otras', ['Solo las sociedades anónimas', 'Solo los organismos públicos', 'Las multinacionales'], 'Las regula la Ley 5/2011 de economía social.'],
  ['a', 'Sostenibilidad', '¿Qué es el greenwashing?', 'Presentar una empresa o un producto como más respetuoso con el medio ambiente de lo que realmente es', ['Una técnica de limpieza ecológica', 'Una certificación oficial', 'Un tipo de energía renovable'], 'Puede considerarse publicidad engañosa.'],
  ['a', 'Sostenibilidad', '¿Qué es el triple balance de una empresa?', 'Medir sus resultados económicos, sociales y medioambientales', ['Hacer tres balances al año', 'Tener tres socios', 'Pagar tres impuestos'], 'También se conoce como triple cuenta de resultados.'],
  // ---- Viabilidad económica y financiera ----
  ['b', 'Viabilidad', '¿Qué es la financiación propia de una empresa?', 'Las aportaciones de los socios y los beneficios no repartidos', ['Los préstamos bancarios', 'Las deudas con proveedores', 'Las subvenciones de la UE'], 'La financiación ajena procede de terceros, como bancos o proveedores.'],
  ['b', 'Viabilidad', '¿Qué es el crowdfunding?', 'Financiar un proyecto con pequeñas aportaciones de muchas personas, normalmente a través de internet', ['Un préstamo bancario a 30 años', 'Una subvención pública', 'Un impuesto'], 'Puede ser de donación, de recompensa, de préstamo o de inversión.'],
  ['b', 'Viabilidad', '¿Qué es el umbral de rentabilidad o punto muerto?', 'El número de unidades que hay que vender para cubrir todos los costes, sin ganar ni perder', ['El precio máximo de venta', 'El beneficio máximo posible', 'El día en que cierra la empresa'], 'Por encima de esas ventas, la empresa obtiene beneficios.'],
  ['b', 'Viabilidad', '¿Qué es un coste fijo?', 'El que no depende de la cantidad producida, como el alquiler del local', ['El que sube con cada unidad vendida', 'El que nunca se paga', 'El precio de venta'], 'Los costes variables, como las materias primas, cambian con la producción.'],
  ['a', 'Viabilidad', '¿Qué es un business angel?', 'Una persona inversora particular que aporta dinero y experiencia a empresas que empiezan, a cambio de una participación', ['Un banco público', 'Un tipo de subvención', 'Un seguro para empresas'], 'El capital riesgo hace algo parecido, pero a través de sociedades especializadas.'],
  ['a', 'Viabilidad', '¿Qué recoge el plan de tesorería?', 'Las previsiones de cobros y pagos para comprobar que habrá liquidez en cada momento', ['La lista de trabajadores', 'Los bienes de la empresa', 'Los impuestos del año anterior'], 'Una empresa con beneficios puede tener problemas si se queda sin liquidez.'],
  ['a', 'Viabilidad', '¿Qué es el margen de contribución unitario?', 'El precio de venta menos el coste variable unitario', ['El precio menos los costes fijos', 'El beneficio total', 'Las ventas menos los impuestos'], 'Es lo que aporta cada unidad vendida a cubrir los costes fijos.'],
  ['a', 'Viabilidad', '¿Qué diferencia hay entre leasing y renting?', 'El leasing es un arrendamiento financiero con opción de compra; el renting es un alquiler con servicios incluidos y sin opción de compra', ['Son lo mismo', 'El renting incluye siempre la compra', 'El leasing solo es para viviendas'], 'Los dos permiten usar bienes sin comprarlos al contado.'],
  // ---- Formas jurídicas e impuestos ----
  ['b', 'Formas jurídicas', '¿Con qué responde de las deudas de su negocio una persona empresaria individual (autónoma)?', 'Con todo su patrimonio personal, presente y futuro', ['Solo con lo que aportó al negocio', 'No responde', 'Solo con su vivienda'], 'Es una responsabilidad ilimitada.'],
  ['b', 'Formas jurídicas', '¿Qué impuesto grava los beneficios de una sociedad limitada?', 'El Impuesto sobre Sociedades', ['El IRPF', 'El IVA', 'El IBI'], 'La persona empresaria individual tributa por sus beneficios en el IRPF.'],
  ['b', 'Formas jurídicas', '¿Qué responsabilidad tienen los socios de una sociedad limitada por las deudas sociales?', 'Limitada al capital que aportaron', ['Ilimitada con todo su patrimonio', 'Ninguna, ni siquiera lo aportado', 'Solo responde el socio mayoritario'], 'Por eso se llama sociedad de responsabilidad limitada.'],
  ['b', 'Formas jurídicas', '¿Qué modelo se presenta a Hacienda para comunicar el inicio de una actividad?', 'La declaración censal (modelo 036)', ['El modelo 303', 'La declaración de la renta', 'El modelo 190'], 'El modelo 303 es la autoliquidación trimestral del IVA.'],
  ['a', 'Formas jurídicas', '¿Cuál es el tipo general del Impuesto sobre Sociedades?', '25 %', ['15 %', '21 %', '35 %'], 'Las entidades de nueva creación tributan al 15 % el primer periodo con beneficios y el siguiente.'],
  ['a', 'Formas jurídicas', '¿Qué cuota mensual paga en general una persona que se da de alta como autónoma por primera vez con la tarifa plana?', '80 € durante los primeros 12 meses', ['0 € durante 2 años', '300 € desde el primer mes', '50 € para siempre'], 'Puede prorrogarse otros 12 meses si sus rendimientos son inferiores al salario mínimo.'],
  ['a', 'Formas jurídicas', '¿Qué capital mínimo exige hoy la constitución de una sociedad limitada?', '1 €, aunque hasta llegar a 3.000 € tiene obligaciones adicionales', ['3.000 € desembolsados', '60.000 €', '25 % de 60.000 €'], 'Lo introdujo la Ley 18/2022 (Crea y Crece). La sociedad anónima exige 60.000 €.'],
  ['a', 'Formas jurídicas', '¿Qué es una cooperativa?', 'Una sociedad de personas que se asocian para realizar una actividad empresarial y que se gestiona democráticamente', ['Una sociedad anónima de un solo socio', 'Una asociación sin actividad económica', 'Un organismo público'], 'Cada persona socia tiene, en general, un voto, con independencia de su aportación.'],
]);

// ---------------------------------------------------------------------
// Casos para clasificar
// ---------------------------------------------------------------------
const MARKETS = {
  VIS: { label: 'Mercado visible', why: 'Ofertas publicadas: portales de empleo, servicios públicos de empleo, ETT, prensa o webs de empresas.' },
  OCU: { label: 'Mercado oculto', why: 'Puestos que no se publican y se cubren por contactos, recomendaciones o autocandidaturas.' },
  PUB: { label: 'Empleo público', why: 'Plazas de las Administraciones convocadas por oposición, concurso o concurso-oposición.' },
  AUT: { label: 'Autoempleo', why: 'Crear tu propio puesto de trabajo como persona autónoma o con una empresa propia.' },
};
const marketCase = classifyGen('ipe2-mk', {
  tag: 'Selección', question: '¿Qué vía de acceso al empleo es?', cats: MARKETS, order: ['VIS', 'OCU', 'PUB', 'AUT'],
  rows: [
    ['b', 'VIS', 'Lucía se inscribe en una oferta publicada en un portal de empleo.'],
    ['b', 'OCU', 'Un antiguo profesor recomienda a Hugo a una empresa que busca un administrativo.'],
    ['b', 'PUB', 'Sara prepara unas oposiciones al cuerpo de auxiliares administrativos.'],
    ['b', 'AUT', 'Marcos se da de alta como autónomo para abrir su propia gestoría.'],
    ['b', 'OCU', 'Noa deja su currículum en varias empresas aunque no han publicado ofertas.'],
    ['a', 'VIS', 'Una ETT publica en su web una oferta de trabajo para una empresa usuaria.'],
    ['a', 'PUB', 'Un ayuntamiento abre una bolsa de empleo por concurso de méritos.'],
    ['a', 'OCU', 'Durante sus prácticas, Iker conoce al jefe de otra empresa, que luego le llama para una vacante.'],
    ['a', 'AUT', 'Tres compañeras de clase constituyen una cooperativa de trabajo asociado.'],
    ['a', 'VIS', 'Un servicio público de empleo envía a una persona inscrita una oferta que encaja con su perfil.'],
  ],
});

const PESTEL = {
  P: { label: 'Político', why: 'Estabilidad del Gobierno, políticas públicas, ayudas, relaciones internacionales.' },
  E: { label: 'Económico', why: 'Inflación, tipos de interés, paro, crecimiento, renta disponible.' },
  S: { label: 'Social', why: 'Población, hábitos, modas, valores, nivel educativo.' },
  T: { label: 'Tecnológico', why: 'Innovaciones, digitalización, nuevas formas de producir o vender.' },
  EC: { label: 'Ecológico', why: 'Medio ambiente, clima, residuos, sensibilidad ecológica.' },
  L: { label: 'Legal', why: 'Leyes y normas laborales, fiscales, de consumo o sectoriales.' },
};
const pestelCase = classifyGen('ipe2-pe', {
  tag: 'Entorno', question: '¿Qué factor del entorno (PESTEL) es?', cats: PESTEL, order: ['P', 'E', 'S', 'T', 'EC', 'L'],
  rows: [
    ['b', 'E', 'Suben los tipos de interés de los préstamos.'],
    ['b', 'S', 'Cada vez más personas prefieren comprar productos veganos.'],
    ['b', 'T', 'La inteligencia artificial permite automatizar la atención al cliente.'],
    ['b', 'EC', 'Las sequías son cada vez más frecuentes en la zona.'],
    ['b', 'L', 'Se aprueba una nueva ley que obliga a emitir facturas electrónicas.'],
    ['b', 'P', 'El Gobierno regional lanza un plan de ayudas para quien emprenda en zonas rurales.'],
    ['a', 'S', 'La población de La Rioja está cada vez más envejecida.'],
    ['a', 'E', 'La inflación reduce el poder adquisitivo de los hogares.'],
    ['a', 'L', 'Se reforma la normativa laboral sobre los contratos temporales.'],
    ['a', 'P', 'Hay elecciones y nadie sabe qué política económica se aplicará después.'],
    ['a', 'EC', 'Los clientes exigen envases reciclables y menos plástico.'],
    ['a', 'T', 'Se extienden los pagos con el móvil en el pequeño comercio.'],
  ],
});

const DAFO = {
  D: { label: 'Debilidad', why: 'Aspecto interno negativo de la empresa.' },
  A: { label: 'Amenaza', why: 'Factor externo que puede perjudicar a la empresa.' },
  F: { label: 'Fortaleza', why: 'Aspecto interno positivo de la empresa.' },
  O: { label: 'Oportunidad', why: 'Factor externo que la empresa puede aprovechar.' },
};
const dafoCase = classifyGen('ipe2-df', {
  tag: 'Entorno', question: 'En el DAFO de la empresa, ¿qué es?', cats: DAFO, order: ['D', 'A', 'F', 'O'],
  rows: [
    ['b', 'F', 'El equipo tiene mucha experiencia en el sector.'],
    ['b', 'D', 'La empresa tiene poco dinero para invertir en publicidad.'],
    ['b', 'A', 'Se ha instalado una gran cadena competidora en la misma calle.'],
    ['b', 'O', 'Crece la demanda de productos ecológicos.'],
    ['b', 'D', 'La página web de la empresa está anticuada y no permite comprar online.'],
    ['a', 'O', 'La comunidad autónoma convoca subvenciones para digitalizar pequeños negocios.'],
    ['a', 'A', 'Una nueva normativa encarecerá las materias primas que usa la empresa.'],
    ['a', 'F', 'La empresa tiene una cartera de clientes fieles y muy buenas valoraciones.'],
    ['a', 'D', 'La empresa depende de un único proveedor para su producto principal.'],
    ['a', 'O', 'El turismo enológico en La Rioja atrae cada año a más visitantes.'],
    ['a', 'A', 'Aparece una aplicación gratuita que hace lo mismo que el servicio de la empresa.'],
  ],
});

const FINANCE = {
  PRO: { label: 'Financiación propia', why: 'Aportaciones de los socios o beneficios que se quedan en la empresa.' },
  ALP: { label: 'Financiación ajena a largo plazo', why: 'Deudas con terceros que se devuelven en más de un año.' },
  ACP: { label: 'Financiación ajena a corto plazo', why: 'Deudas con terceros que se devuelven en menos de un año.' },
  SUB: { label: 'Subvención', why: 'Ayuda pública que, si se cumplen las condiciones, no hay que devolver.' },
};
const financeCase = classifyGen('ipe2-fn', {
  tag: 'Viabilidad', question: '¿Qué tipo de financiación es?', cats: FINANCE, order: ['PRO', 'ALP', 'ACP', 'SUB'],
  rows: [
    ['b', 'PRO', 'Las tres socias aportan 5.000 € cada una al crear la empresa.'],
    ['b', 'ALP', 'El banco concede un préstamo a 8 años para comprar maquinaria.'],
    ['b', 'SUB', 'El Gobierno de La Rioja concede una ayuda a fondo perdido por crear empleo.'],
    ['b', 'ACP', 'El proveedor deja pagar las compras a 60 días.'],
    ['a', 'PRO', 'La empresa decide no repartir los beneficios del año y destinarlos a reservas.'],
    ['a', 'ACP', 'La empresa usa una póliza de crédito de un año para cubrir desfases de tesorería.'],
    ['a', 'ALP', 'La empresa firma un leasing a 5 años para una furgoneta.'],
    ['a', 'SUB', 'Un programa europeo financia parte de un proyecto de digitalización sin obligación de devolverlo.'],
    ['a', 'ACP', 'El banco anticipa el cobro de las facturas de clientes que vencen en 90 días (factoring).'],
    ['a', 'PRO', 'Un business angel entra como socio aportando capital.'],
  ],
});

// ---------------------------------------------------------------------
// Cálculos: umbral de rentabilidad y beneficio
// ---------------------------------------------------------------------
function calc(tag, text, correct, wrong, fmt, formula, steps) {
  const { options, correctIndex } = makeOptions(fmt(correct), wrong.filter((w) => w > 0 && Math.abs(w - correct) > 0.004).map(fmt));
  return { text: `<span class="xl-tag">${tag}</span> ${text}`, options, correctIndex, formula, steps };
}
const PRODUCTS = ['tazas personalizadas', 'mochilas de tela reciclada', 'cajas de galletas artesanas', 'botellas de vino de autor', 'fundas de móvil', 'sesiones de fisioterapia', 'cursos online'];
const calcEasy = [
  // Margen de contribución unitario
  () => {
    const p = rnd(8, 60), cv = rnd(2, p - 3), v = p - cv;
    return calc('Viabilidad', `Una empresa vende <b>${pick(PRODUCTS)}</b> a <b>${eur(p)}</b> cada una y el coste variable de cada unidad es <b>${eur(cv)}</b>. ¿Cuál es el margen de contribución unitario?`,
      v, [p + cv, cv, p, v * 2, Math.round(p * 0.21)], eur, 'Margen unitario = precio − coste variable unitario', `${eur(p)} − ${eur(cv)} = <b>${eur(v)}</b>`);
  },
  // Umbral sencillo
  () => {
    const m = pick([4, 5, 8, 10, 20, 25]), q = pick([400, 500, 800, 1000, 1500, 2000]), cf = m * q;
    const cv = rnd(1, 15), p = cv + m;
    return calc('Viabilidad', `Un negocio tiene unos costes fijos de <b>${eur(cf)}</b> al año. Vende cada unidad a <b>${eur(p)}</b> y su coste variable es <b>${eur(cv)}</b>. ¿Cuántas unidades debe vender para no tener pérdidas (umbral de rentabilidad)?`,
      q, [Math.round(cf / p), Math.round(cf / cv), q * 2, Math.round(q / 2), q + 100, q * 3, Math.round(q * 1.5)], uds,
      'Umbral = costes fijos / (precio − coste variable unitario)', `${eur(cf)} / (${eur(p)} − ${eur(cv)}) = ${eur(cf)} / ${eur(m)} = <b>${uds(q)}</b>`);
  },
];
const calcAdvanced = [
  // Umbral con redondeo hacia arriba
  () => {
    const p = rnd(15, 90), cv = rnd(4, Math.floor(p * 0.6)), m = p - cv, cf = rnd(20, 150) * 1000;
    const exact = cf / m, q = Math.ceil(exact - 1e-9);
    return calc('Viabilidad', `Para su negocio de <b>${pick(PRODUCTS)}</b>, una emprendedora prevé unos costes fijos anuales de <b>${eur(cf)}</b>, un precio de venta de <b>${eur(p)}</b> y un coste variable unitario de <b>${eur(cv)}</b>. ¿Cuál es el umbral de rentabilidad?`,
      q, [Math.ceil(cf / p), Math.ceil(cf / cv), Math.floor(exact) === q ? q + 1 : Math.floor(exact), Math.ceil(q * 1.21), Math.ceil(cf / (p + cv))], uds,
      'Umbral = costes fijos / (precio − coste variable unitario), redondeando hacia arriba', `${eur(cf)} / ${eur(m)} = ${num(exact)} → <b>${uds(q)}</b>`);
  },
  // Beneficio previsto
  () => {
    const p = rnd(10, 80), cv = rnd(3, Math.floor(p * 0.6)), m = p - cv, cf = rnd(10, 90) * 1000, q = rnd(5, 60) * 100;
    const v = m * q - cf;
    const fmtB = (x) => (x < 0 ? 'Pérdidas de ' + eur(-x) : 'Beneficio de ' + eur(x));
    const cand = [p * q - cf, m * q, m * q + cf, -v, p * q - cv * q - cf * 2].filter((x) => x !== v && x !== 0);
    const { options, correctIndex } = makeOptions(fmtB(v), cand.map(fmtB));
    return { text: `<span class="xl-tag">Viabilidad</span> Una empresa prevé vender <b>${num(q, 0)} unidades</b> a <b>${eur(p)}</b>, con un coste variable unitario de <b>${eur(cv)}</b> y unos costes fijos de <b>${eur(cf)}</b>. ¿Qué resultado obtendrá?`,
      options, correctIndex, formula: 'Resultado = (precio − coste variable) × unidades − costes fijos', steps: `(${eur(p)} − ${eur(cv)}) × ${num(q, 0)} − ${eur(cf)} = ${eur(m * q)} − ${eur(cf)} = <b>${fmtB(v)}</b>` };
  },
  // Unidades para un beneficio objetivo
  () => {
    const m = pick([4, 5, 8, 10, 12, 15, 20, 25]), cf = rnd(10, 60) * 1000, b = rnd(5, 40) * 1000;
    const exact = (cf + b) / m, q = Math.ceil(exact - 1e-9), cv = rnd(3, 20), p = cv + m;
    return calc('Viabilidad', `Un negocio tiene unos costes fijos de <b>${eur(cf)}</b>, vende a <b>${eur(p)}</b> la unidad y su coste variable unitario es <b>${eur(cv)}</b>. ¿Cuántas unidades debe vender para ganar <b>${eur(b)}</b>?`,
      q, [Math.ceil(cf / m), Math.ceil(b / m), Math.ceil((cf + b) / p), Math.ceil((cf - b) / m), Math.ceil((cf + b) / cv), Math.ceil(cf / m) + Math.ceil(b / p), Math.ceil(q * 1.21)], uds,
      'Unidades = (costes fijos + beneficio deseado) / (precio − coste variable unitario)', `(${eur(cf)} + ${eur(b)}) / ${eur(m)} = ${num(exact)} → <b>${uds(q)}</b>`);
  },
  // Umbral en euros de ventas
  () => {
    const m = pick([5, 8, 10, 12, 15, 20]), q = pick([500, 800, 1000, 1200, 2000, 2500]), cf = m * q, cv = rnd(5, 30), p = cv + m;
    const v = q * p;
    return calc('Viabilidad', `Una empresa tiene unos costes fijos de <b>${eur(cf)}</b>, un precio de venta de <b>${eur(p)}</b> y un coste variable unitario de <b>${eur(cv)}</b>. ¿Qué cifra de <b>ventas en euros</b> corresponde a su umbral de rentabilidad?`,
      v, [cf, q * cv, q * m * 2, cf + q * cv * 2, Math.round(v * 1.21)], eur,
      'Umbral en unidades = CF / (P − CVu); ventas en el umbral = unidades × precio', `${eur(cf)} / ${eur(m)} = ${num(q, 0)} unidades × ${eur(p)} = <b>${eur(v)}</b>`);
  },
];
const ipe2Calc = (used, level = 'basic') => {
  if (level !== 'advanced' && Math.random() < 0.5) return theory(used, level);
  return pick(level === 'advanced' ? calcAdvanced : calcEasy)();
};
ipe2Calc.leveled = true;

const ipe2Gens = [theory, theory, theory, theory, marketCase, pestelCase, dafoCase, financeCase, ipe2Calc, ipe2Calc];
module.exports = { ipe2Gens, theory, marketCase, pestelCase, dafoCase, financeCase, calcEasy, calcAdvanced };
