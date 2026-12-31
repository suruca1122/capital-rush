# 👑 QUIZ-REY · Familia de Administración y Gestión · IES Rey Don García

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/suruca1122/capital-rush)

> **Publicarlo gratis:** pulsa el botón de arriba, entra en Render con tu cuenta de GitHub y pulsa **Deploy Blueprint**. En unos minutos tendrás una dirección tipo `https://capital-rush-xxxx.onrender.com`.
> - Profesorado: `…onrender.com/profe`
> - Alumnado: `…onrender.com` (o escanea el QR)
> - Pantalla de aula (otras aulas o centros, solo ver): `…onrender.com/pantalla?c=CÓDIGO`

Juego multijugador en tiempo real para repasar **matemática financiera** (interés simple y compuesto, descuento simple y compuesto) y **contabilidad e IVA** (cuentas del PGC de Pymes, masas patrimoniales y calificación de operaciones de IVA).
Juegan de 2 a 40 personas a la vez desde el móvil o el ordenador. El profesorado proyecta la carrera en la pantalla grande.

## Cómo se juega
1. Desde **`/profe`**, se eligen los temas, el tiempo por pregunta, la duración de la carrera y el nivel, y se pulsa **Crear partida**.
2. En pantalla aparecen un **código de 4 letras** y un **QR**. El alumnado entra desde el móvil, escribe su nombre y eligen un **avatar gracioso** con un complemento (gafas, corona, chistera…).
3. Cuando ha entrado todo el alumnado, se pulsa **¡Empezar carrera!**: cuenta atrás 3, 2, 1, ¡YA!
4. Cada pregunta aparece a la vez en el proyector y en los móviles, con 4 opciones y **tiempo límite**.
5. Al acabar el tiempo (o cuando han respondido todos):
   - se muestra la respuesta correcta con la **fórmula y la resolución paso a paso**;
   - quienes aciertan **avanzan en la pista**: **cuanto antes aciertan, más avanzan** (según el orden de acierto, ver abajo);
   - quienes fallan o no responden se quedan en el sitio.
6. **Gana quien llega antes al trono 👑.** Si llegan varias personas en la misma pregunta, gana quien ha llegado más lejos. Al final hay podio, confeti y opción de revancha.

### Jugar desde varias aulas o centros a la vez
Una misma partida admite alumnado de cualquier aula o centro (hasta 40 en total): basta con pasarles el código o el QR.
Para que otras aulas vean la pantalla grande **en directo y sin retraso**, se abre en su ordenador **`/pantalla?c=CÓDIGO`** (la sala de espera de `/profe` muestra el enlace exacto) y se proyecta. Es una copia de solo lectura: se ven la sala de espera con el QR, las preguntas, el tiempo, las soluciones, la carrera y el podio, pero no tiene botones; la partida la sigue dirigiendo `/profe`. No hay límite de pantallas de aula y no cuentan como participantes. Si se abre con la partida empezada, se engancha a la pregunta en curso. Para oír los sonidos hay que tocar o hacer clic una vez en la pantalla.

**Competición multigrupo** (desactivada por defecto). Al configurar la partida, marca *👥 Competición multigrupo: Sí*. Cada participante indica, además de su nombre, su **grupo** (aula, centro…), y en la sala de espera aparece en la caja de su grupo, con el número de participantes de cada uno. En la carrera, los carriles se ordenan por grupos y cada nombre lleva una etiqueta de color con su grupo, que también sale en el podio.
- **Con lista de grupos** (escribe uno por línea o sepáralos por comas): el alumnado elige su grupo en un desplegable, así que no hay errores de escritura. Las cajas de los grupos aparecen desde el principio, aunque estén vacías.
- **Sin lista:** cada participante escribe su grupo, y el móvil le sugiere los que ya existen. Los nombres que solo cambian en mayúsculas, tildes, espacios o «º» se juntan en uno («1ºA», «1º a» y «1 A» son el mismo grupo).
- **Podio por grupos** (se activa por defecto al marcar multigrupo, y se puede desmarcar): al terminar sale primero el podio individual y, a los 10 segundos, el de grupos. Con el botón *👥 Ver podio de grupos / 👤 Ver podio individual* se alterna entre los dos, y las pantallas de aula cambian a la vez. Gana el grupo con **más metros de media por participante** (metros del grupo ÷ número de participantes), para que sea justo aunque los grupos tengan distinto número de miembros; si hay empate, cuenta la media de aciertos y después el mejor puesto individual. También se muestra el total de metros del grupo. En el móvil, cada participante ve su puesto y el de su grupo.

La pantalla de configuración de `/profe` incluye una **guía de las opciones** (desplegable) para quien la usa por primera vez.

**Duración de la carrera**, que es el **mínimo de aciertos para poder ganar**: Super Sprint (5), **Sprint (10, por defecto)**, Media distancia (15), Larga distancia (20), Maratón (25) y Super Maratón (30). No hay límite de preguntas.

**Puntuación por orden de acierto.** En cada pregunta, quien pulsa antes la respuesta correcta avanza el valor completo de la pregunta. El 2.º puesto avanza el 90 %, el 3.º el 80 %, y así sucesivamente, con un mínimo del 50 %. El orden cuenta solo entre quienes aciertan. Fallar o no responder no hace avanzar. No hay bonus ni premio por rachas.

Llegar al trono exige, como mínimo, los aciertos elegidos, y solo se consigue con ese mínimo acertando siempre antes que nadie. Por ejemplo, en un Sprint gana quien acierte 10 preguntas antes que nadie. Quien acierta más tarde necesita más aciertos.

**Fin de la carrera.** Gana quien llegue antes al trono, y el resto queda en la posición en que esté. Si llegan varias personas en la misma pregunta, gana quien más ha avanzado y, si sigue el empate, quien respondió antes esa última pregunta. El botón *Terminar* cierra la carrera con las posiciones de ese momento y muestra el podio.

**En pantalla:**
- Cada carril muestra los metros recorridos y los aciertos ("7/10 ✔").
- Al resolver cada pregunta, el proyector muestra el orden de acierto (1.º, 2.º, 3.º…).
- Cada alumno ve en su móvil en qué puesto ha acertado.

### Contenido de las preguntas

En la configuración puedes elegir cualquier combinación de temas. Los botones rápidos marcan solo un grupo (*Matemática financiera*, *Contabilidad e IVA*, *Recursos Humanos*, *IPE I*, *IPE II*, *Documentación jurídica*, *Comunicación y Marketing*, *Compraventa*, *Logística* u *Ofimática*) o *Todos*.

#### Matemática financiera
Todas se generan con **datos aleatorios**, así que nunca se repiten. Los distractores son **errores típicos**: confundir simple con compuesto, comercial con racional, no pasar meses o días a años, usar 365 días…

| Tema | Fácil | Avanzada |
|---|---|---|
| Interés simple | Cn, intereses, C0 | tipo de interés, tiempo |
| Interés compuesto | Cn, intereses, C0 | tipo, tiempo (logaritmos), capitalización fraccionada, TAE, tipos equivalentes |
| Descuento simple | comercial y racional: efectivo y descuento | nominal, tipo de descuento o de interés |
| Descuento compuesto | comercial y racional: efectivo y descuento | nominal, tipo de descuento o de interés |

Al marcar *Descuento simple* y/o *Descuento compuesto* aparece, **para cada uno por separado**, un selector para preguntar por **descuento comercial y racional**, **solo comercial** o **solo racional**. Por ejemplo, puedes pedir el descuento simple solo comercial y el compuesto solo racional. Todas las opciones tienen preguntas básicas y avanzadas.

Convenio: año comercial de 360 días.

#### Contabilidad e IVA
| Tema | Preguntas |
|---|---|
| 📒 Cuentas del PGC Pymes | Ver el nombre y acertar el número, o ver el número y acertar el nombre. Unas 190 cuentas de los grupos 1 a 7. Los distractores son cuentas del mismo subgrupo o grupo. |
| ⚖️ Masas patrimoniales y análisis del balance | **La mitad de las preguntas:** decidir si una cuenta es activo no corriente, activo corriente, patrimonio neto, pasivo no corriente o pasivo corriente (con casos trampa como amortizaciones, anticipos o impuestos diferidos).<br>**La otra mitad: análisis patrimonial, financiero y económico del balance.**<ul><li>Teoría sobre los tipos de análisis, el fondo de maniobra, los ratios de liquidez, tesorería, disponibilidad, endeudamiento y garantía, las situaciones patrimoniales, la rentabilidad económica y financiera, el apalancamiento y el análisis vertical y horizontal.</li><li>Cálculos con un balance aleatorio: fondo de maniobra, ratios y rentabilidades.</li><li>Diagnóstico de la situación patrimonial a partir del balance.</li></ul>Cuando un ratio se define de forma distinta según el libro (endeudamiento, garantía), la pregunta indica la fórmula. |
| 🧾 Operaciones de IVA | 45 operaciones para calificar como sujeta (y no exenta), no sujeta, exenta limitada, exenta plena o IVA no deducible, con el artículo de la Ley 37/1992 en la solución. |

Niveles en contabilidad e IVA:
- **Cuentas:** en fácil salen las cuentas más habituales y las opciones incorrectas son de otros subgrupos. En avanzada sale el resto de cuentas y las opciones incorrectas son del mismo subgrupo, muy parecidas.
- **Masas patrimoniales:** en fácil salen las cuentas evidentes. En avanzada salen las cuentas trampa (compensadoras, anticipos, impuestos diferidos, partidas con signo negativo) y las que solo se distinguen por el plazo.
- **IVA:** en fácil salen los casos de manual. En avanzada, los que requieren conocer un artículo concreto: autoconsumo, unidad económica, muestras, operaciones asimiladas a exportaciones, tique sin datos…

#### Recursos Humanos
| Tema | Preguntas |
|---|---|
| 👥 Recursos Humanos | **Teoría** sobre contratos (modalidades tras la reforma laboral de 2021, período de prueba, indemnizaciones, descansos, vacaciones, encadenamiento) y nóminas (estructura, devengos, deducciones, bases y tipos de cotización). **Casos prácticos:** elegir el contrato adecuado y clasificar conceptos de la nómina (percepción salarial, no salarial, deducción o cotización de la empresa). **Cálculos de nómina** con datos aleatorios: líquido, prorrata de pagas extra, IRPF, bases de cotización, cuota por contingencias comunes y desempleo. |

#### IPE I e IPE II · Itinerario personal para la empleabilidad
| Tema | Contenido |
|---|---|
| 🦺 IPE I · Itinerario personal para la empleabilidad I | **Teoría:** salud laboral y prevención de riesgos (ley, EPI, evaluación, delegados y comité de seguridad y salud, modalidades preventivas, plan de prevención), primeros auxilios (PAS, PLS, RCP, triaje, atragantamiento, quemaduras, hemorragias), jornada y permisos, cambios y extinción del contrato (modificación sustancial, movilidad, suspensión, ERTE, despido, finiquito), convenio colectivo, representación y conflictos, Seguridad Social y prestaciones, y carrera profesional (autoorientación, aprendizaje permanente, sistema de FP, acreditación de competencias, sectores).<br>**Casos para clasificar:** tipo de riesgo, tipo de contingencia, señales de seguridad, prestación que corresponde, cambio en el contrato (modificación, movilidad geográfica o funcional, suspensión o extinción) y representación del personal según la plantilla.<br>**Cálculos con datos aleatorios** (sobre todo en nivel avanzado): vacaciones proporcionales, horas extra, tasas de paro y de actividad, baja por enfermedad común y por accidente de trabajo, duración y cuantía del paro, indemnizaciones y delegados de prevención según la plantilla.<br>También incluye preguntas de **contratos y nóminas** del bloque de Recursos Humanos. |
| 💡 IPE II · Itinerario personal para la empleabilidad II | **Teoría:** búsqueda de empleo y procesos de selección (Europass, carta de presentación, entrevista y método STAR, mercado oculto, empleo público, ETT, marca personal, networking, Garantía Juvenil), competencias personales y sociales (inteligencia emocional, empatía, resiliencia, negociación, feedback, liderazgo), equipos y conflictos, emprendimiento e innovación (intraemprendimiento, design thinking, Lean Startup, producto mínimo viable, Business Model Canvas, Scrum), cliente e idea (propuesta de valor, buyer persona, mapa de empatía), entorno y competencia (DAFO, CAME, PESTEL, cinco fuerzas de Porter), proyecto sostenible (ODS, RSC, economía circular y social), viabilidad económica y financiera (fuentes de financiación, costes, umbral de rentabilidad, tesorería) y formas jurídicas e impuestos.<br>**Casos para clasificar:** vía de acceso al empleo (mercado visible u oculto, empleo público o autoempleo), factor PESTEL, elemento del DAFO y tipo de financiación.<br>**Cálculos con datos aleatorios** (sobre todo en nivel avanzado): margen de contribución, umbral de rentabilidad en unidades y en euros, resultado previsto y unidades necesarias para un beneficio objetivo. |

#### Gestión de la documentación jurídica y empresarial
| Tema | Contenido |
|---|---|
| 🏛️ Gestión de la documentación jurídica y empresarial | Recorre las 12 unidades del módulo, con preguntas fáciles y avanzadas en todas.<br>**Teoría:** derecho público y privado, fuentes y jerarquía normativa, elaboración de las leyes y bases de datos jurídicas; constitución de sociedades (certificación negativa, escritura, registros, CIRCE); libros, juntas, actas y depósito de cuentas; contratos privados, contratación electrónica, firma y factura electrónica; Gobierno y Administración General del Estado; comunidades autónomas y entidades locales; Unión Europea; acto administrativo, notificación y plazos; procedimiento y silencio administrativo; revisión de oficio, recursos y jurisdicción contencioso-administrativa; documentos ante la Administración y administración electrónica; contratación del sector público; protección de datos. Incluye preguntas sobre **La Rioja** (Estatuto, Parlamento, BOR, comunidad uniprovincial, concejo abierto).<br>**Casos para clasificar:** rama del derecho, orden jurisdiccional, tipo de norma, forma jurídica, dónde se hace cada trámite de constitución, contrato civil o mercantil, tipo de órgano de la Administración, competencia del Estado, la comunidad o el municipio, tipo de documento administrativo, tipo de contrato público y derecho de protección de datos.<br>**Cálculos con datos aleatorios** (sobre todo en nivel avanzado): último día de un plazo en días hábiles o en meses, ampliación máxima y tramitación de urgencia, conservación de libros, desembolso mínimo de una SA, reserva legal, garantía definitiva y si un contrato puede ser menor. |

#### Comunicación y Marketing
| Tema | Preguntas |
|---|---|
| 📣 Comunicación y Marketing | **Teoría** sobre los elementos y flujos de la comunicación, la escucha activa, la kinésica, la proxémica y la paralingüística, las distancias de Hall, los documentos de la comunicación empresarial (circular, acta, convocatoria, certificado, saluda, oficio, instancia, burofax, carta comercial…) y conceptos de marketing (4 P, segmentación, ciclo de vida, matriz BCG, precios, posicionamiento, canales, CAME). **Casos prácticos:** clasificar en el DAFO, en el marketing mix y como comunicación verbal o no verbal. |

#### Compraventa
| Tema | Preguntas |
|---|---|
| 🛒 Compraventa | **Cálculos con datos aleatorios:**<ul><li>Precio de venta con margen sobre coste o sobre venta, margen en euros y porcentaje de margen.</li><li>Descuentos simples y encadenados.</li><li>Precio de adquisición unitario.</li><li>Base imponible y total de facturas, con descuento comercial, pronto pago y portes.</li><li>Facturas rectificativas por devolución.</li><li>Punto muerto en unidades y en euros, y resultado para unas ventas dadas.</li></ul>**Teoría** sobre el contrato de compraventa (elementos, obligaciones de las partes, compraventa mercantil, arras, saneamiento, contrato estimatorio, Incoterms), documentos (pedido, albarán, factura), requisitos de las facturas y facturas rectificativas, márgenes, punto muerto y tipos de empresas (sector, tamaño, titularidad y forma jurídica).<br>**Casos para clasificar:** forma jurídica de una empresa y costes fijos, costes variables, ingresos o inversiones. |

#### Logística
| Tema | Preguntas |
|---|---|
| 📦 Logística | **Cálculos con datos aleatorios:**<ul><li>Fichas de almacén: precio medio ponderado (también con venta y nueva compra) y FIFO (valor de una salida y de las existencias finales).</li><li>Punto de pedido, stock de seguridad, stock medio y máximo, y rotación de existencias.</li><li>Lote económico de Wilson, número de pedidos al año y coste anual de emisión más almacenamiento.</li><li>Análisis ABC con tabla de artículos.</li><li>Punto muerto.</li></ul>**Teoría** sobre las fichas de almacén y los métodos de valoración (PMP y FIFO; el LIFO no lo admite el PGC), devoluciones, costes de aprovisionamiento, análisis ABC, stocks, punto de pedido, lote económico, análisis de costes y punto muerto.<br>**Casos para clasificar:** coste de adquisición, de emisión de pedidos, de almacenamiento o de ruptura de stock. |

#### Ofimática
| Tema | Preguntas |
|---|---|
| 📊 Funciones de Excel | Preguntas básicas (celdas, rangos, operadores, errores) y sobre las funciones SI, Y, O, SUMAR.SI, SUMAR.SI.CONJUNTO, CONTAR, CONTARA, MAX, MIN, PROMEDIO y BUSCARV. También referencias absolutas y mixtas, formato condicional y tablas dinámicas. Hay preguntas de teoría y de cálculo: se muestra una mini hoja con datos aleatorios y hay que decir qué devuelve la fórmula o cómo queda al copiarla. Se usa la sintaxis de Excel en español (separador «;»). |

Dentro de una misma partida no se repite ninguna cuenta, operación ni pregunta de teoría.

### Edición «¿Quién sabe más?» · Cultura general
El mismo programa tiene una segunda edición, llamada **¿Quién sabe más?**, con preguntas de cultura general. Se activa con la variable de entorno `EDICION=cultura`; sin ella se usa la edición de Administración y Gestión. Todo lo demás (carrera, multigrupo, pantalla de aula, podios…) funciona igual.

| Tema | Preguntas |
|---|---|
| ⚽ Deportes · 🍳 Gastronomía · 📺 Televisión · 🎬 Cine y series · 📚 Literatura · 🤔 Curiosidades · 🍇 La Rioja · 🗣️ Idiomas | Unas 50 preguntas por tema: la mitad fáciles y la mitad avanzadas, todas con explicación. Se han elegido datos que no caducan o que indican el año. |
| 🏺 Historia curiosa · 🌍 Geografía sorprendente · 🐾 Animales increíbles | Unas 50 preguntas cada uno. Historia: personajes, acontecimientos sorprendentes, mitos desmontados y meteduras de pata. Geografía: países, capitales, monumentos y lugares increíbles. Animales: animales raros, habilidades sorprendentes y récords. |
| 🎵 Música de todas las épocas | Unas 50 preguntas de canciones, cantantes, grupos, Eurovisión, letras famosas (contadas, sin copiar la letra) y música clásica. Además, 1 de cada 4 preguntas es «¿qué melodía suena?»: la pantalla toca la melodía con sonido sintetizado y hay un botón «Escuchar» para repetirla, también en los móviles. Solo se usan melodías de dominio público (clásica, tradicionales y populares antiguas). |
| 🔍 ¿Qué objeto es? | Se ve un trozo ampliado de una foto real (×2,5 en fácil, ×4 en avanzado) y hay que adivinar qué objeto es; en la solución aparece la foto entera con su autoría. Hay 91 fotos; las zonas ampliadas se han elegido para que caigan dentro del objeto y tengan detalle. Las fotos son del [Open Images Dataset](https://storage.googleapis.com/openimages/web/index.html) (Google), publicadas en Flickr con licencia [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es); la autoría de cada una está en `public/fotos/CREDITOS.txt`. |
| 💡 Inventos y tecnología · ⏳ Antes y ahora · 💬 ¿Quién lo dijo? | Unas 50 preguntas cada uno. «Antes y ahora» trata juguetes antiguos, tecnología de otras épocas y costumbres. En «¿Quién lo dijo?» solo hay frases de autoría documentada, y alguna pregunta sobre frases famosas mal atribuidas. |
| ⚖️ Leyes absurdas | Normas insólitas de distintos países, distinguiendo realidad y leyenda: muchas «leyes absurdas» que circulan por Internet no existen (llamar Napoleón a un cerdo, morir en el Parlamento…) y otras sí (el chicle en Singapur, las cobayas en Suiza…). Algunas son verdades a medias o normas ya derogadas. |
| 🏷️ Logos misteriosos | 3 de cada 4 preguntas muestran un trozo de un logotipo (algo más de la mitad en fácil, un trozo pequeño en avanzado) y hay que reconocer la marca; en la solución aparece entero. Hay 77 logos de apps, coches y otras marcas, elegidos para que el trozo no deje leer el nombre. La otra pregunta es sobre la historia y los secretos de los logotipos. Los iconos son de [Simple Icons](https://simpleicons.org) (CC0); las marcas pertenecen a sus propietarios. |
| 💶 El precio justo | 3 de cada 4 preguntas muestran la foto de un producto (64 productos: compra, hogar, ropa, tecnología, ocio y caprichos caros) y hay que elegir su precio entre 4. Cada producto tiene una horquilla de precio habitual en España y las opciones falsas quedan muy lejos de ella, así que solo una encaja con cualquier tienda; la solución da la horquilla. La otra pregunta es un precio curioso (pesetas, récords de subastas, historia). Fotos de Open Images (CC BY 2.0), con créditos en `public/fotos/CREDITOS.txt`. |
| 💖 Famosos y corazón | 50 preguntas de sociedad y del corazón, sobre todo de España y algunas internacionales: realeza (Casa Real española, familia real británica y otras monarquías), famosos y sus bodas, revistas y programas del corazón, galas y premios (Goya, Met Gala, campanadas), influencers y redes (Ibai, la Velada, Kings League, récords de Instagram) y realities (Gran Hermano, Supervivientes, La isla de las tentaciones). Solo hechos públicos y conocidos, sin rumores. |
| 😎 Adivina con emojis | 50 películas, series, libros, canciones y refranes contados solo con emojis. |
| 📈 ¿Cuál es más…? | Se generan al azar: cuatro cosas de la misma lista (alturas, montañas, habitantes, ciudades, peso y velocidad de animales, ríos, superficie, antigüedad) y hay que elegir la mayor o la menor. En avanzado los valores están más cerca. La solución muestra los cuatro valores. |
| 🕵️ ¿Verdad o bulo? | 50 mitos, cadenas de WhatsApp, estafas y «datos» de internet: ¿verdad o bulo? La explicación enseña a detectar la desinformación. |
| 📜 Refranes y expresiones | 50 preguntas: completar refranes, qué significa una expresión y de dónde viene («estar en Babia», «hacerse el sueco»…). |
| 🎮 Videojuegos | 50 preguntas de personajes, sagas, consolas, creadores, jerga y récords, de Pong a Fortnite. |
| 🗺️ Siluetas de países | Se ve la silueta de uno de 74 países y hay que adivinar cuál es. Fácil: las opciones son de otros continentes; avanzado: del mismo. Mapas de Natural Earth (dominio público). |
| 🗨️ Jerga de generaciones | 50 preguntas: palabras de padres y abuelos («guateque», «chachi», «carroza») y de ahora («crush», «cringe», «salseo»), y cómo se dice lo mismo en cada época. |
| 🕰️ ¿Qué fue antes? | Se generan al azar con 69 hechos con fecha: hay que elegir el más antiguo (o el más reciente) de cuatro. En avanzado las fechas están más cerca. La solución los ordena con su año. |
| 🔤 ¿Existe esta palabra? | 50 preguntas: ¿recoge el diccionario de la RAE «almóndiga», «haiga» o «cocreta»?, palabras correctas e incorrectas, significados de palabras raras y su origen. Comprobadas en dle.rae.es. |
| 🤠 Clint Eastwood | 50 preguntas sobre sus películas como actor (la trilogía del dólar rodada en Almería y Burgos, Harry el Sucio, La fuga de Alcatraz…) y como director (Sin perdón, Million Dollar Baby, Gran Torino, Invictus…), más curiosidades de su vida. |
| 📼 Música de los 80 | 50 preguntas de pop, rock y la Movida: Michael Jackson, Madonna, Live Aid, a-ha, U2, Hombres G, Radio Futura, Alaska… y curiosidades como el Walkman, el CD o el nacimiento de MTV. |
| 🎧 Música de 2010 a hoy | 50 preguntas de pop, urbano, K-pop y música en español: Billie Eilish, The Weeknd, BTS, BLACKPINK, Bad Bunny, Rosalía, Quevedo, Aitana, Eurovisión… |
| 🤯 Situaciones imposibles | Para que haya una respuesta correcta: dilemas y paradojas famosos (el tranvía, Teseo, Monty Hall…), situaciones extremas con lo que recomiendan los equipos de emergencias, y situaciones «imposibles» con explicación lógica. |
| 🧩 Retos de ingenio | Acertijos, series, trampas mentales y preguntas con truco, y retos visuales que se dibujan en cada partida: ilusiones ópticas (Müller-Lyer, Ebbinghaus, Ponzo, vertical-horizontal) en las que unas veces las medidas son iguales y otras no, contar cuadrados y el efecto Stroop. |
| 🚩 Banderas | 3 de cada 4 preguntas muestran una bandera (108 países) y hay que decir de qué país es; las opciones incorrectas son de la misma región. El resto son preguntas sobre banderas. Las banderas son imágenes SVG del paquete [flag-icons](https://github.com/lipis/flag-icons) (licencia MIT), que se ven igual en todos los sistemas. |

En esta edición el tiempo por pregunta propuesto es de 30 s. En lugar de la corona y el trono, el símbolo es un cerebro 🧠: se corre hacia la **meta** y quien llega antes es **la mente más sabia**. Los complementos de dinero del avatar y el confeti de billetes se cambian por birrete, libros y bombillas.

### Nivel de las preguntas y orden de los bloques
- **🟢 Fácil**, **🟡 Progresivas** o **🔴 Avanzada**: el nivel elegido se aplica a **todos** los bloques.
- En **Progresivas**, el nivel sube según los aciertos de quien va en cabeza, respecto al mínimo. Hasta un tercio del mínimo, todas son fáciles. En el tercio central son cada vez más avanzadas. A partir de dos tercios, todas son avanzadas. Por ejemplo, en un Sprint: hasta el 3.er acierto, fáciles; del 4.º al 6.º, mezcladas; desde el 7.º, avanzadas.
- Cada pregunta muestra su nivel en el proyector y en el móvil.
- **Rotación de bloques:** se hace una pregunta de cada bloque seleccionado, en orden aleatorio, sin repetir bloque hasta haber preguntado de todos. Después empieza otra vuelta, y nunca sale el mismo bloque dos veces seguidas.

### Desarrollo de cada pregunta
1. **Pregunta a pantalla completa**, sin la pista. La letra crece todo lo que permite el espacio, para que se lea desde el fondo del aula, sin que el texto quede apelotonado ni se corte.
2. Al acabar el tiempo, o cuando ha respondido todo el mundo: **aciertos y solución**.
3. **Siguiente** → **carrera a pantalla completa**: los avatares avanzan, y junto a cada uno se ve su puesto de acierto (1.º, 2.º…), sus metros y sus aciertos. Si no caben bien en una columna, los carriles se reparten en dos.
4. **Siguiente** → aviso grande de **"Siguiente pregunta en 3, 2, 1"**, en el proyector y en los móviles, y empieza la siguiente pregunta.

Si alguien llega al trono, se ve su llegada en la carrera y a los 5 segundos aparece el podio.

### Pantallas del alumnado
En el móvil y en el ordenador, la pregunta y el resultado aprovechan todo el espacio. La letra crece todo lo que cabe, con interlineado y separaciones proporcionales, y nunca baja del tamaño mínimo de lectura. Si una pregunta muy larga no cabe en un móvil pequeño, se puede desplazar en lugar de reducir la letra. En el ordenador, la pantalla se ensancha y las opciones se colocan en dos columnas.

### Modo automático
- Viene **activado por defecto**. Se elige en la configuración (**Manual / Automático**) y se puede activar o desactivar durante la partida con el botón **🤖 Auto**.
- Hay dos tiempos: el de la **solución** y el de la **carrera**, a elegir entre 5, 8, 10, 15, 20 y 30 s.
- El botón **Siguiente** muestra la cuenta atrás. Durante la carrera, la cuenta atrás para la siguiente pregunta se ve en grande en el proyector y en los móviles.
- **⏸️ Pausar / ▶️ Continuar** detiene y reanuda la cuenta atrás.
- Pulsar **Siguiente** a mano también funciona en automático, y el modo automático sigue activo para las pantallas siguientes.

### Aspecto: versión oscura o clara
En la configuración se elige el **aspecto de las pantallas**: **🌙 Oscuro** (por defecto) o **☀️ Claro**. Se aplica al proyector y también a los móviles del alumnado que entra en la partida. La versión clara se ve mejor en aulas con mucha luz o con proyectores poco potentes. La web recuerda la última elección.

### Uso desde el móvil del profesorado
Todas las pantallas del profesorado (configuración, sala de espera con el código QR, partida y podio) se adaptan al móvil. Así se puede crear y dirigir la partida desde un teléfono, por ejemplo mientras el proyector muestra otra cosa o si no hay ordenador a mano.

### Controles del profesorado
- **⏩ Cerrar tiempo**: termina la pregunta antes de tiempo.
- **Siguiente ▶** (o tecla Espacio / Intro): pasa a la siguiente pregunta, así puedes explicar la resolución con calma.
- **🏁 Terminar**: acaba la carrera y gana quien vaya primero.
- Pasando el ratón por un avatar en la sala de espera, puedes **expulsar** a un jugador (✕).
- Si un alumno recarga la página o se le va la conexión, **vuelve a entrar automáticamente** con su progreso.

---

## Opción A: en tu ordenador, con la wifi del aula (la más rápida)
Necesitas [Node.js](https://nodejs.org) 18 o superior.

```bash
cd capital-rush
```

```bash
npm install
```

```bash
npm start
```

- Abre en tu ordenador `http://localhost:3000/profe` y proyéctalo.
- La pantalla muestra automáticamente la dirección para el alumnado (algo como `192.168.1.25:3000`) y el QR.
- El alumnado debe estar **en la misma red wifi** que tu ordenador. Algunas redes de centros aíslan los dispositivos entre sí; si no conectan, usa la opción B.

## Opción B: publicarlo en Internet gratis (Render.com)
Así funciona desde cualquier red, incluidos los datos móviles.
1. Sube esta carpeta a un repositorio de GitHub.
2. En [render.com](https://render.com), crea un **New → Web Service** y conecta el repositorio. Render detecta `render.yaml` y lo configura solo:
   - Build: `npm install`
   - Start: `npm start`
3. Te dará una URL tipo `https://capital-rush.onrender.com`.
   - El profesorado entra en `https://capital-rush.onrender.com/profe`.
   - El alumnado entra en `https://capital-rush.onrender.com` o escanea el QR.

> En el plan gratuito, el servidor "se duerme" tras 15 minutos sin uso. Ábrelo un minuto antes de clase para despertarlo.

Para publicar también la edición de cultura general, crea **otro** Web Service con el mismo repositorio y añade en *Environment* la variable `EDICION` con el valor `cultura`. Cada servicio tendrá su propia URL.

También funciona en cualquier servicio que ejecute Node.js con WebSockets, como Railway, Fly.io o un VPS.

## Estructura
```
server.js        servidor en tiempo real (Express + Socket.IO)
questions.js     generador de preguntas de matemática financiera
content.js       bancos de preguntas: cuentas del PGC Pymes, masas patrimoniales e IVA
excel.js         bloque Funciones de Excel (teoría y cálculo con mini hoja)
rrhh.js          bloque Recursos Humanos (contratos y nóminas)
ipe1.js          bloque IPE I · Itinerario personal para la empleabilidad I
ipe2.js          bloque IPE II · Itinerario personal para la empleabilidad II
juridico.js      bloque Gestión de la documentación jurídica y empresarial
marketing.js     bloque Comunicación y Marketing
analisis.js      análisis patrimonial, financiero y económico del balance (bloque de masas patrimoniales)
compraventa.js   bloque Compraventa (márgenes, facturas, punto muerto, contrato y empresas)
logistica.js     bloque Logística (fichas de almacén, stocks, lote económico, ABC, costes)
bank-utils.js    utilidades comunes para bancos de preguntas y preguntas de clasificar
cultura/         edición Cultura general (EDICION=cultura): un archivo por tema e index.js
public/
  host.html      pantalla del profesorado (proyector)
  index.html     app del alumnado (móvil)
  css/, js/      estilos, lógica, avatares, sonidos y confeti
```
