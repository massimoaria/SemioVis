# Introducción {#introduction}

SemioVis es una aplicación de escritorio para el análisis sociosemiótico de
imágenes. Sigue la gramática visual de Gunther Kress y Theo van Leeuwen,
*Reading Images: The Grammar of Visual Design*, en su segunda (2006) y tercera
(2021) ediciones. Para cada imagen propone una codificación: un conjunto de
etiquetas, cada una derivada de una regla explícita del libro, y un breve texto
de interpretación. Después tú confirmas o cambias cada etiqueta y exportas el
resultado como informe o como tabla de datos.

La aplicación está pensada para investigadores y estudiantes que codifican
imágenes a mano y quieren una primera pasada coherente y documentada, tanto
para imágenes sueltas como para un corpus.

## Qué analiza SemioVis {#what-it-analyses}

El libro describe tres clases de significado que toda imagen construye a la
vez: las *metafunciones* (*metafunctions*). SemioVis analiza cada una por
separado y le asigna siempre el mismo color en la aplicación y en los
informes: ámbar para la representacional, azul para la interactiva y violeta
para la composicional.

- **Significado representacional** (*representational meaning*; capítulos
  2–3): quién y qué se muestra, y qué hacen. SemioVis detecta los
  participantes (*participants*), busca los vectores (*vectors*) que los
  conectan (un brazo, una mirada, una diagonal marcada) y decide si la
  estructura es *narrativa* (*narrative*: los participantes actúan o
  reaccionan) o *conceptual* (los participantes se muestran
  como lo que son: miembros de una clase, partes de un todo, portadores de un
  símbolo). Consulta [Significado representacional](#representational).
- **Significado interactivo** (*interactive meaning*; capítulos 4–5): cómo se
  dirige la imagen a quien la mira. La mirada dirigida al espectador
  (demanda, *demand*) o su ausencia (oferta, *offer*), la distancia social
  (*social distance*) según el encuadre del cuerpo, el ángulo vertical y
  horizontal, y la modalidad (*modality*), es decir, el grado en que la
  imagen pretende ser real. Consulta [Significado interactivo](#interactive).
- **Significado composicional** (*compositional meaning*; capítulo 6): cómo
  se disponen los elementos. Composición centrada o polarizada, valor de la
  información (*information value*) de cada zona, prominencia (*salience*),
  enmarcado (*framing*) y recorrido de lectura (*reading path*). Consulta
  [Significado composicional](#compositional).

Junto con el análisis composicional se obtienen otros tres:

- **Color** (capítulo 7): la paleta y los rasgos distintivos del color
  (*distinctive features of colour*: valor, saturación, pureza, modulación,
  diferenciación, tono y, en la 3.ª edición, luminosidad). Consulta
  [Color](#colour).
- **Materialidad** (*materiality*; capítulo 7): una tecnología de producción
  (*production technology*) sugerida (a mano, registro, síntesis) y la
  superficie, que registras tú. Consulta [Materialidad](#materiality).
- **Texto verbal** (capítulo 6): la escritura leída en la imagen y su lugar
  en la composición, y la relación entre imagen y texto, que codificas tú.
  Consulta [Texto e imagen](#text).

## Dos ediciones del libro {#editions}

La edición se elige en **Ajustes**; la 3.ª edición (2021) es la
predeterminada. La edición determina los términos que se usan en la
interfaz, en los textos de interpretación y en los informes, las referencias
de página y algunas reglas. Las diferencias que importan en la práctica:

| 2.ª edición (2006) | 3.ª edición (2021) |
|---|---|
| modalidad (*modality*) | validez (*validity*) |
| composición polarizada (*polarized*) | composición oposicional (*oppositional*) |
| proceso verbal (*verbal process*) | proceso de habla (*speech process*) |
| la circular es un tipo de composición centrada (2.ª ed., p. 209) | la circular es solo una forma del recorrido de lectura (3.ª ed., p. 215) |

Los resultados calculados con una edición se marcan como desactualizados
cuando cambias a la otra, porque su texto está redactado con los términos de
la otra edición. Consulta [Edición](#edition).

## Las etiquetas automáticas son una primera codificación {#first-coding}

Cada etiqueta que produce SemioVis es una propuesta. Las reglas proceden del
libro, pero las mediciones en que se basan son aproximaciones: la mirada se
estima a partir de la orientación de la cabeza, no de los ojos; la
prominencia procede de un modelo de prominencia, no de un espectador real.
Algunas categorías nunca se asignan automáticamente: los procesos mentales,
de habla (verbales) y de conversión, la superficie de la imagen y la
relación imagen–texto. En el conjunto de prueba anotado que acompaña al
código fuente, el 81 % de las etiquetas automáticas coincide con un valor
aceptable (un codificador, 24 imágenes).

Toma la codificación automática como punto de partida. La aplicación
registra qué etiquetas confirmaste, cuáles cambiaste y cuáles dejaste sin
tocar, y los informes y las exportaciones mantienen visible esa distinción.
Consulta [Revisar y corregir etiquetas](#review).

## Privacidad {#privacy}

Todo el análisis de imágenes se ejecuta en tu ordenador. No se necesita
cuenta, ni conexión a internet, ni clave API. Las imágenes, los resultados y
tu revisión se quedan en tu equipo.

Los datos solo salen de tu ordenador si tú decides:

- introducir en **Ajustes** una clave API de un modelo de lenguaje en la nube
  (Anthropic Claude, OpenAI, Google Gemini o Mistral). En ese caso, el texto
  de interpretación y la sugerencia para la relación imagen–texto los
  redacta ese proveedor, que recibe la imagen, las características medidas
  (o el texto leído en la imagen) y el contexto que hayas escrito para ella;
- descargar en **Modelos** el modelo de lenguaje local opcional, que
  requiere conexión a internet solo para la descarga. Después, el modelo se
  ejecuta en tu ordenador.

Las claves API se guardan en el almacén de credenciales del sistema
operativo (Llavero en macOS, Administrador de credenciales en Windows) y
nunca se escriben en los archivos de proyecto ni en las exportaciones.
Consulta [Texto de interpretación](#interpretation).

## Cómo leer este manual {#how-to-read}

- Si es la primera vez que usas SemioVis, lee [Instalar SemioVis](#install)
  y sigue [Un primer análisis, paso a paso](#first-analysis). Ese capítulo
  lleva una imagen desde la carga hasta el informe en quince pasos breves.
- [El espacio de trabajo](#workspace) describe cada panel de la pantalla
  principal.
- Los capítulos sobre el significado [representacional](#representational),
  [interactivo](#interactive) y [composicional](#compositional), el
  [color](#colour), la [materialidad](#materiality) y el [texto
  verbal](#text) explican qué significa cada etiqueta, cómo la calcula
  SemioVis y dónde la trata el libro.
- [Revisar y corregir etiquetas](#review), [Trabajar con un
  corpus](#corpus), [Proyectos y segundos codificadores](#projects) y
  [Fiabilidad](#reliability) cubren el flujo de codificación de un proyecto
  de investigación.
- [Informes](#reports), [Texto de interpretación](#interpretation),
  [Modelos](#models) y [Ajustes](#settings) son capítulos de consulta.
- [Solución de problemas y preguntas](#troubleshooting) responde a problemas
  prácticos; el [Glosario](#glossary) define los términos del libro.
- Todas las reglas, umbrales y referencias de página figuran en el documento
  de reglas, [*SemioVis and Reading Images: how each label is
  computed*](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
  para quien necesite citarlos o comprobarlos.

Dentro de la aplicación, los botones **?** y la tecla **F1** abren este
manual en la sección dedicada a la parte de la pantalla que estás usando
(consulta [La ayuda en la aplicación](#help)).

Los nombres de botones, pestañas y campos aparecen en negrita, exactamente
como los muestra la aplicación. Las referencias de página se dan para ambas
ediciones, como «2.ª ed., p. X; 3.ª ed., p. Y».
