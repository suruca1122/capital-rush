# 👑 SKILLS REY DON GARCÍA · Familia de Administración y Gestión · IES Rey Don García

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/suruca1122/capital-rush)

> **Publicarlo gratis:** pulsa el botón de arriba, entra en Render con tu cuenta de GitHub y pulsa **Deploy Blueprint**. En unos minutos tendrás una dirección tipo `https://capital-rush-xxxx.onrender.com`.
> - Profesor: `…onrender.com/profe`
> - Alumnos: `…onrender.com` (o escanean el QR)

Juego multijugador en tiempo real para repasar **matemática financiera** (interés simple y compuesto, descuento simple y compuesto) y **contabilidad e IVA** (cuentas del PGC de Pymes, masas patrimoniales y calificación de operaciones de IVA).
Juegan de 2 a 14 alumnos a la vez desde el móvil o el ordenador. El profesor proyecta la carrera en la pantalla grande.

## Cómo se juega
1. El profesor abre **`/profe`**, elige temas, tiempo por pregunta, longitud de la carrera y dificultad, y pulsa **Crear partida**.
2. En pantalla aparecen un **código de 4 letras** y un **QR**. Los alumnos entran desde el móvil, escriben su nombre y eligen un **avatar gracioso** con un complemento (gafas, corona, chistera…).
3. Cuando están todos, el profesor pulsa **¡Empezar carrera!**: cuenta atrás 3, 2, 1, ¡YA!
4. Cada pregunta aparece a la vez en el proyector y en los móviles, con 4 opciones y **tiempo límite**.
5. Al acabar el tiempo (o cuando han respondido todos):
   - se muestra la respuesta correcta con la **fórmula y la resolución paso a paso**;
   - los que aciertan **avanzan en la pista**. **Cuanto más rápido responden, más avanzan**, y el más rápido recibe un **bonus ⚡**;
   - los que fallan se quedan en el sitio.
6. **Gana quien llega antes al trono 👑.** Si varios la cruzan en la misma pregunta, gana el que ha llegado más lejos. Al final hay podio, confeti y opción de revancha.

**Duración de la carrera**, que es el **mínimo de aciertos para poder ganar**: Super Sprint (5), **Sprint (10, por defecto)**, Media distancia (15), Larga distancia (20), Maratón (25) y Super Maratón (30). No hay límite de preguntas.

**Puntuación por orden de acierto.** En cada pregunta, el primero en pulsar la respuesta correcta avanza el valor completo de la pregunta. El segundo avanza el 90 %, el tercero el 80 %, y así sucesivamente, con un mínimo del 50 %. El orden cuenta solo entre los que aciertan. Fallar o no responder deja al alumno en el sitio. No hay bonus ni premio por rachas.

Llegar al trono exige, como mínimo, los aciertos elegidos, y solo se consigue con ese mínimo siendo el primero en acertar todas las veces. Por ejemplo, en un Sprint quien sea el primero en acertar 10 preguntas gana. Quien acierta más tarde necesita más aciertos.

**Fin de la carrera.** Gana el primero en llegar al trono, y el resto queda en la posición en que esté. Si llegan varios en la misma pregunta, gana el que más ha avanzado y, si siguen empatados, el que respondió antes esa última pregunta. El botón *Terminar* cierra la carrera con las posiciones de ese momento y muestra el podio.

**En pantalla:**
- Cada carril muestra los metros recorridos y los aciertos ("7/10 ✔").
- Al resolver cada pregunta, el proyector muestra el orden de acierto (1.º, 2.º, 3.º…).
- Cada alumno ve en su móvil en qué puesto ha acertado.

### Contenido de las preguntas

En la configuración puedes elegir cualquier combinación de temas. Los botones rápidos marcan solo un grupo (*Matemática financiera*, *Contabilidad e IVA*, *Recursos Humanos*, *Comunicación y Marketing* u *Ofimática*) o *Todos*.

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
| ⚖️ Masas patrimoniales | Decidir si una cuenta es activo no corriente, activo corriente, patrimonio neto, pasivo no corriente o pasivo corriente. Incluye casos con trampa: amortizaciones y deterioros, anticipos a proveedores y de clientes, activos y pasivos por impuesto diferido, dividendo a cuenta… |
| 🧾 Operaciones de IVA | 45 operaciones para calificar como sujeta (y no exenta), no sujeta, exenta limitada, exenta plena o IVA no deducible, con el artículo de la Ley 37/1992 en la solución. |

Niveles en contabilidad e IVA:
- **Cuentas:** en fácil salen las cuentas más habituales y las opciones incorrectas son de otros subgrupos. En avanzada sale el resto de cuentas y las opciones incorrectas son del mismo subgrupo, muy parecidas.
- **Masas patrimoniales:** en fácil salen las cuentas evidentes. En avanzada salen las cuentas trampa (compensadoras, anticipos, impuestos diferidos, partidas con signo negativo) y las que solo se distinguen por el plazo.
- **IVA:** en fácil salen los casos de manual. En avanzada, los que requieren conocer un artículo concreto: autoconsumo, unidad económica, muestras, operaciones asimiladas a exportaciones, tique sin datos…

#### Recursos Humanos
| Tema | Preguntas |
|---|---|
| 👥 Recursos Humanos | **Teoría** sobre contratos (modalidades tras la reforma laboral de 2021, período de prueba, indemnizaciones, descansos, vacaciones, encadenamiento) y nóminas (estructura, devengos, deducciones, bases y tipos de cotización). **Casos prácticos:** elegir el contrato adecuado y clasificar conceptos de la nómina (percepción salarial, no salarial, deducción o cotización de la empresa). **Cálculos de nómina** con datos aleatorios: líquido, prorrata de pagas extra, IRPF, bases de cotización, cuota por contingencias comunes y desempleo. |

#### Comunicación y Marketing
| Tema | Preguntas |
|---|---|
| 📣 Comunicación y Marketing | **Teoría** sobre los elementos y flujos de la comunicación, la escucha activa, la kinésica, la proxémica y la paralingüística, las distancias de Hall, los documentos de la comunicación empresarial (circular, acta, convocatoria, certificado, saluda, oficio, instancia, burofax, carta comercial…) y conceptos de marketing (4 P, segmentación, ciclo de vida, matriz BCG, precios, posicionamiento, canales, CAME). **Casos prácticos:** clasificar en el DAFO, en el marketing mix y como comunicación verbal o no verbal. |

#### Ofimática
| Tema | Preguntas |
|---|---|
| 📊 Funciones de Excel | Preguntas básicas (celdas, rangos, operadores, errores) y sobre las funciones SI, Y, O, SUMAR.SI, SUMAR.SI.CONJUNTO, CONTAR, CONTARA, MAX, MIN, PROMEDIO y BUSCARV. También referencias absolutas y mixtas, formato condicional y tablas dinámicas. Hay preguntas de teoría y de cálculo: se muestra una mini hoja con datos aleatorios y hay que decir qué devuelve la fórmula o cómo queda al copiarla. Se usa la sintaxis de Excel en español (separador «;»). |

Dentro de una misma partida no se repite ninguna cuenta, operación ni pregunta de teoría.

### Nivel de las preguntas y orden de los bloques
- **🟢 Fácil**, **🟡 Progresivas** o **🔴 Avanzada**: el nivel elegido se aplica a **todos** los bloques.
- En **Progresivas**, el nivel sube según los aciertos del alumno que más lleva, respecto al mínimo. Hasta un tercio del mínimo, todas son fáciles. En el tercio central son cada vez más avanzadas. A partir de dos tercios, todas son avanzadas. Por ejemplo, en un Sprint: hasta el 3.er acierto, fáciles; del 4.º al 6.º, mezcladas; desde el 7.º, avanzadas.
- Cada pregunta muestra su nivel en el proyector y en el móvil.
- **Rotación de bloques:** se hace una pregunta de cada bloque seleccionado, en orden aleatorio, sin repetir bloque hasta haber preguntado de todos. Después empieza otra vuelta, y nunca sale el mismo bloque dos veces seguidas.

### Controles del profesor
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
- La pantalla muestra automáticamente la dirección para los alumnos (algo como `192.168.1.25:3000`) y el QR.
- Los alumnos deben estar **en la misma red wifi** que tu ordenador. Algunas redes de centros aíslan los dispositivos entre sí; si no conectan, usa la opción B.

## Opción B: publicarlo en Internet gratis (Render.com)
Así funciona desde cualquier red, incluidos los datos móviles.
1. Sube esta carpeta a un repositorio de GitHub.
2. En [render.com](https://render.com), crea un **New → Web Service** y conecta el repositorio. Render detecta `render.yaml` y lo configura solo:
   - Build: `npm install`
   - Start: `npm start`
3. Te dará una URL tipo `https://capital-rush.onrender.com`.
   - El profesor entra en `https://capital-rush.onrender.com/profe`.
   - Los alumnos entran en `https://capital-rush.onrender.com` o escanean el QR.

> En el plan gratuito, el servidor "se duerme" tras 15 minutos sin uso. Ábrelo un minuto antes de clase para despertarlo.

También funciona en cualquier servicio que ejecute Node.js con WebSockets, como Railway, Fly.io o un VPS.

## Estructura
```
server.js        servidor en tiempo real (Express + Socket.IO)
questions.js     generador de preguntas de matemática financiera
content.js       bancos de preguntas: cuentas del PGC Pymes, masas patrimoniales e IVA
excel.js         bloque Funciones de Excel (teoría y cálculo con mini hoja)
rrhh.js          bloque Recursos Humanos (contratos y nóminas)
marketing.js     bloque Comunicación y Marketing
bank-utils.js    utilidades comunes para bancos de preguntas y preguntas de clasificar
public/
  host.html      pantalla del profesor (proyector)
  index.html     app del alumno (móvil)
  css/, js/      estilos, lógica, avatares, sonidos y confeti
```
