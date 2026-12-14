# Texto de interpretación y modelos {#interpretation}

Cada una de las tres metafunctions viene con un breve texto de
interpretación, que se muestra en la tarjeta **Interpretación** al pie de
las pestañas **Representational**, **Interactive** y **Compositional**. El
texto pone en palabras las etiquetas y las mediciones, en los términos de la
edición que elegiste. Es un borrador que hay que leer con espíritu crítico:
está escrito a partir de los mismos indicios automáticos que las etiquetas,
y un modelo de lenguaje puede añadir cosas que la imagen no muestra.

Las etiquetas nunca dependen del texto. SemioVis calcula cada etiqueta con
sus propias reglas y modelos de visión; el texto solo las describe.

## La tarjeta Interpretación {#interpretation-card}

- El texto en sí.
- **Regenerar**: vuelve a escribir el texto. Antes de que hayas cambiado
  ninguna etiqueta, vuelve a ejecutar el análisis de la metafunction; después
  de un cambio, reescribe el texto a partir de tus etiquetas corregidas.
- *Reescrito tras tus cambios.* aparece cuando el texto sigue tu revisión;
  *No se pudo reescribir el texto tras tus cambios.*, cuando la reescritura
  ha fallado.
- Una línea que nombra el motor que escribió el texto, por ejemplo *Escrito
  en este ordenador por el modelo local · no se envía nada en línea.* o
  *Escrito por Google Gemini (nube): las características extraídas y la
  imagen se enviaron al proveedor.* Cuando se eligió un modelo de lenguaje
  pero ninguno respondió, la línea indica que el texto se escribió a partir
  de reglas y por qué, por ejemplo *Escrito a partir de reglas en este
  ordenador: Anthropic Claude, el motor elegido, no respondió.* Los textos
  de proyectos guardados con SemioVis 2.1 o anterior no registran el motor:
  para ellos, la línea describe el ajuste.

Cuando cambias una etiqueta con **Cambiar…**, el texto de esa metafunction se
reescribe automáticamente (consulta [Confirmar o cambiar una
etiqueta](#confirm-change)). Los campos de materiality y la relación
imagen–texto no entran en ningún texto, así que cambiarlos no reescribe
nada.

![La tarjeta Interpretación después de cambiar una etiqueta, con la nota de texto reescrito y la línea del motor.](img/16-interpretation-card.png)

## Los motores {#engines}

SemioVis puede escribir el texto con tres tipos de motor. Con el ajuste
predeterminado, los prueba en este orden y usa el primero que responde:

1. **El modelo local**: un modelo de visión y lenguaje (Qwen3.5) que se
   ejecuta en tu ordenador, si lo has descargado en **Modelos**. Nada sale de
   tu ordenador.
2. **Un modelo en la nube**, si has introducido tu propia clave API en
   Ajustes: Anthropic Claude, OpenAI, Google Gemini o Mistral, probados en
   ese orden entre los que tienen clave. La imagen y las características
   medidas se envían a ese proveedor (consulta [Qué se
   envía](#interpretation-sent)).
3. **Reglas**: un texto estructurado que el propio SemioVis compone a partir
   de las etiquetas, siempre disponible, en tu ordenador.

Si un motor falla (sin respuesta, un error, un tiempo de espera agotado), se
prueba el siguiente; siempre obtienes un texto.

La cabecera de la ventana muestra el estado del modelo local en un pequeño
botón: *Modelo local listo*, *Iniciando el modelo local*, *Descargando el
modelo … %*, *Sin modelo local* o *Texto basado en reglas* cuando el motor
está configurado en reglas. Haz clic en él para abrir **Modelos**.

### Elegir el motor {#interpretation-engine}

En **Ajustes**, bajo **Interpretación**, el menú **Motor** ofrece:

- **El mejor disponible (modelo local, luego nube, luego reglas)**: el orden
  predeterminado descrito arriba.
- **Solo modelo local**.
- **Solo reglas (rápido, sin modelo)**.
- **Anthropic Claude (nube, requiere clave)**, **Google Gemini (nube,
  requiere clave)**, **OpenAI (nube, requiere clave)**, **Mistral (nube,
  requiere clave)**: un único proveedor.

Con un único motor elegido, el texto basado en reglas sigue siendo la
alternativa si ese motor no puede responder; en ese caso la tarjeta lo
indica. Elige **Solo reglas** cuando necesites textos idénticos cada vez, o
cuando la imagen no deba ser procesada por ningún modelo de lenguaje.

El mismo ajuste de motor sirve para el botón **Sugerir** de la pestaña
**Text** (consulta [El botón Sugerir](#text-suggest)). Con **Solo reglas**
no hay sugerencia.

### El texto basado en reglas {#interpretation-rules}

Las reglas convierten cada etiqueta en una o varias frases en los términos
del libro, por ejemplo la estructura y los roles, el contact y
la distancia, o la composición y el reading path, y
añaden el texto verbal cuando lo hay. Están escritas en los términos de la
2.ª edición y se reescriben para la 3.ª edición cuando esta está
seleccionada. No miran la imagen más allá de las mediciones y no pueden
advertir nada que las etiquetas pasen por alto.

### Qué se le pide a un modelo de lenguaje {#interpretation-prompt}

Los modelos locales y en la nube reciben la misma solicitud: las
características medidas de la metafunction como datos estructurados, el
texto que escribiste en **Contexto para el intérprete** (consulta
[Contexto](#context)), una nota sobre qué términos de edición usar, e
instrucciones para escribir entre 150 y 200 palabras de prosa académica en el idioma de la interfaz (consulta
[Idioma](#language)),
tratando las características como indicios que pueden ser erróneos. La
solicitud del análisis incluye también la imagen.

## Qué se envía a un proveedor en la nube {#interpretation-sent}

Solo cuando un motor en la nube escribe el texto sale algo de tu ordenador.
Para cada metafunction, se envía al proveedor una solicitud con:

- **durante el análisis**: la imagen, como JPEG de la copia que analiza
  SemioVis (como máximo 1600 px en el lado largo), las características
  medidas de esa metafunction (etiquetas, nombres y recuadros de los
  participants, recuentos de vectors, salience de las zonas, recuentos
  de framing; para el texto compositional también los primeros bloques de
  texto verbal, hasta 600 caracteres), tu texto de contexto y las
  instrucciones;
- **después de que cambies una etiqueta**: las características corregidas,
  tu texto de contexto y las instrucciones, sin la imagen.

Por tanto, analizar una imagen con un motor en la nube envía la imagen hasta
tres veces, una por metafunction. **Sugerir** en la pestaña **Text** envía
una solicitud más (consulta [Qué se envía cuando responde un modelo en la
nube](#text-suggest-privacy)).

No se envían el nombre del archivo, el archivo de proyecto, tus otras
imágenes ni tus claves API de otros proveedores. A lo que recibe cada
proveedor se aplican sus propias condiciones.

> **Nota.** En el modo predeterminado, la línea del motor de la tarjeta dice
> *Escrito por el mejor motor disponible: …* cuando el modelo local no está
> en marcha. Si has introducido una clave de nube, eso significa que se usa
> el modelo en la nube. Elige **Solo modelo local** o **Solo reglas** si las
> imágenes deben quedarse en tu ordenador.

## Añadir una clave de nube {#interpretation-keys}

1. Abre **Ajustes** (el engranaje al pie de la barra lateral izquierda).
2. Bajo **Interpretación**, busca el campo del proveedor: **Anthropic**,
   **Google Gemini**, **OpenAI** o **Mistral**. El enlace **obtener una
   clave** junto a cada uno abre la página del proveedor para crearla.
3. Pega la clave y haz clic en **Guardar**.

Las claves se guardan en el almacén de credenciales del sistema operativo
(Llavero en macOS, Administrador de credenciales en Windows), no en un
archivo, y solo se entregan al propio motor de análisis de SemioVis en tu
ordenador, que las usa para llamar al proveedor. Nunca se escriben en los
archivos de proyecto ni en las exportaciones. Para eliminar una clave,
vacía su campo y haz clic en **Guardar**.

Si el almacén de credenciales rechaza la clave, el cuadro de diálogo dice
*No se pudieron guardar las claves API en el llavero del sistema.*

Los modelos en la nube que usa esta versión son Claude Opus 5.5 (Anthropic),
GPT-4o (OpenAI), Gemini 2.5 Flash (Google) y Mistral Small (Mistral). El uso
de un proveedor lo factura ese proveedor a tu clave.

## Modelos {#models}

La vista **Modelos** enumera los modelos que SemioVis ejecuta en tu
ordenador. Su primera línea enuncia el principio: las imágenes nunca salen
del ordenador, salvo que elijas un intérprete en la nube.

![La vista Modelos con el modelo 4B recomendado para este ordenador y los modelos de análisis de imagen cargados.](img/16-models-view.png)

### El modelo de lenguaje local {#models-local}

La tarjeta **Interpretación · modelo de lenguaje local** muestra el estado
del modelo (*Detenido*, *Descargando*, *Iniciando*, *Listo* o *Error*) y
cuánta memoria tiene el ordenador. Se ofrecen dos variantes:

| Variante | Descarga | Uso |
|---|---|---|
| **Qwen3.5 4B (mejor calidad, se recomiendan 16 GB de RAM)** | 3,4 GB | Textos mejores; necesita más memoria |
| **Qwen3.5 2B (más rápido, para 8 GB de RAM)** | 1,9 GB | Más rápida, para ordenadores con menos memoria |

La variante adecuada para tu ordenador está marcada *recomendado aquí*: el
modelo 4B en ordenadores con 16 GB de memoria o más, el modelo 2B por
debajo. La memoria mostrada es la memoria instalada, tal como la declara el
fabricante del ordenador. Ambos los publica el equipo de Qwen con la
licencia Apache-2.0.

Para instalar uno:

1. Abre **Modelos** y haz clic en **Descargar** junto a la variante.
2. Una barra de progreso muestra la descarga. **Cancelar** la detiene; un
   **Descargar** posterior la reanuda desde donde se detuvo.
3. Cuando la descarga termina, se comprueba su integridad, el modelo se
   inicia (*Iniciando*) y, tras una breve espera, queda *Listo*. La variante
   se marca como *Instalado* y *en uso*.

A partir de entonces, el modelo se inicia en segundo plano cada vez que se
inicia SemioVis. Los archivos se descargan de Hugging Face, solo cuando
haces clic en **Descargar**.

Para liberar espacio en el disco, haz clic en **Eliminar** junto a una
variante instalada y confirma: sus archivos se borran del ordenador. Si era
el modelo en uso, pasa a estar en uso la otra variante, si está instalada; si
no, los textos proceden de un motor en la nube o de las reglas. Puedes
descargarla de nuevo en cualquier momento.

Si la vista dice *El ejecutor del modelo no forma parte de esta
compilación*, esta copia de SemioVis no puede ejecutar un modelo local: los
textos proceden de las reglas o de un motor en la nube.

Un modelo local necesita tiempo y memoria: escribir los tres textos de una
imagen puede llevar desde unos segundos hasta un minuto o más, según el
ordenador.

### Los modelos de visión {#models-vision}

La tarjeta **Análisis de imagen** enumera los modelos que hay detrás de las
etiquetas, con un punto que indica si cada uno está cargado. Todos vienen
con la aplicación y se ejecutan en tu ordenador.

| Línea en Modelos | Modelo | Licencia | Se usa para |
|---|---|---|---|
| **Objetos y participants** | YOLOX-s | Apache-2.0 | Participants (80 clases de objetos) |
| **Personas y postura corporal** | RTMO-s | Apache-2.0 | Cuerpos y puntos clave: vectors de los brazos, planos, rotación del torso |
| **Rostros y orientación de la cabeza** | YuNet | MIT | Rostros y orientación de la cabeza: mirada, eyelines, ángulos |
| **Expresiones faciales** | FER+ | MIT | La expresión mostrada para cada rostro |
| **Profundidad** | MiDaS v2.1 small | MIT | Proporción de primer plano en la salience |
| **Texto verbal (OCR)** | PP-OCRv6 small | Apache-2.0 | La pestaña **Text** |
| **Saliency aprendida (opcional)** | UNISAL | Apache-2.0 | El método de saliency aprendida |

UNISAL es opcional y puede faltar en una compilación; los demás métodos de
saliency no lo necesitan (consulta [La salience y el mapa de
saliency](#compositional-salience)). Las líneas, el color y los demás
métodos de saliency se calculan directamente a partir de los píxeles, sin
ningún modelo.

SemioVis se publica con la licencia MIT; todos los modelos incluidos tienen
licencia Apache-2.0 o MIT.
