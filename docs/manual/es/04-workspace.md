# El espacio de trabajo {#workspace}

La ventana de SemioVis tiene tres partes fijas: la **cabecera**, en la parte
superior; la **barra lateral**, a lo largo del borde izquierdo; y el área
principal, que muestra la vista elegida en la barra lateral. Casi todo el
trabajo se hace en la vista **Análisis**, dividida en tres columnas:
**Capas** a la izquierda, la imagen en el centro con la tira de miniaturas
debajo, y el **Inspector** a la derecha.

![La vista Análisis con una imagen cargada: cabecera, barra lateral, panel Capas, imagen con superposiciones, tira de miniaturas e Inspector.](img/04-workspace.png)

## La cabecera {#header}

De izquierda a derecha, la cabecera muestra:

- el nombre SemioVis y el nombre de archivo de la imagen en pantalla;
- seis pestañas, **Representacional**, **Interactiva**, **Composicional**,
  **Color**, **Materialidad** y **Texto**, que eligen lo que muestra el
  [Inspector](#inspector). Al hacer clic en una pestaña desde otra vista
  vuelves a **Análisis**. Un icono giratorio en una pestaña indica que su
  análisis está en curso; un punto rojo, que ha fallado. Color, Materialidad
  y Texto los calcula el análisis composicional, así que comparten su
  estado;
- un botón de estado del motor de interpretación. Muestra **Sin modelo
  local**, **Iniciando el modelo local**, **Descargando el modelo** con un
  porcentaje, **Modelo local listo** o **Texto basado en reglas** si en
  Ajustes elegiste usar solo reglas. Haz clic en él para abrir la vista
  **Modelos**;
- **Exportar informe**, que abre la vista **Informe** para la imagen en
  pantalla (consulta [Informes](#reports)).

## La barra lateral {#rail}

La barra lateral contiene un icono por vista. Señala un icono para ver su
nombre.

| Icono | Abre |
|---|---|
| **Análisis** | la imagen, sus superposiciones y el Inspector (este capítulo) |
| **Corpus** | todas las imágenes de la sesión en una tabla, con filtros, comparación y exportaciones ([Trabajar con un corpus](#corpus)) |
| **Fiabilidad** | el acuerdo entre codificadores ([Fiabilidad](#reliability)) |
| **Informe** | el informe de la imagen en pantalla ([Informes](#reports)) |
| **Modelos** | el modelo de lenguaje local y el estado de los modelos de visión ([Modelos](#models)) |
| **Guía** | este manual, con su índice y un campo de búsqueda ([La ayuda en la aplicación](#help)) |
| **Ajustes** (abajo) | el cuadro de diálogo Ajustes ([Ajustes](#settings)) |

**Ajustes** es un cuadro de diálogo que se abre sobre la vista actual, no
una vista aparte.

## Capas {#layers}

El panel **Capas** activa y desactiva las superposiciones dibujadas sobre la
imagen. Cada capa tiene una casilla y un pequeño cuadrado del color de su
metafunción. Las capas solo cambian lo que ves en pantalla y en la
exportación **PNG**; no cambian el análisis.

| Capa | Metafunción | Activa al inicio | Qué dibuja |
|---|---|---|---|
| **Participantes** | representacional | sí | un recuadro alrededor de cada participante (*participant*), con su nombre y sus roles |
| **Vectores de proceso** | representacional | sí | los vectores (*vectors*) que realizan un proceso: acciones, líneas de la mirada (*eyelines*), líneas que unen participantes |
| **Líneas diagonales** | representacional | no | las demás líneas marcadas de la imagen, que no unen participantes |
| **Caras y mirada** | interactiva | sí | un recuadro alrededor de cada rostro, con la etiqueta *Demanda* u *Oferta* y el giro de la cabeza en grados, y una flecha que indica la dirección de la cabeza |
| **Punto de fuga** | interactiva | no | una cruz en el punto de fuga, cuando cae dentro de la imagen |
| **Cuadrícula semiótica** | composicional | sí | la cuadrícula de 3 × 3 o 2 × 2, con la etiqueta de cada zona (por ejemplo *Centro*, *Dado*, *Ideal*) |
| **Recorrido de lectura** | composicional | sí | los puntos prominentes, numerados desde el más prominente |
| **Líneas de marco** | composicional | no | las líneas que dividen la imagen en regiones separadas |
| **Mapa de prominencia** | composicional | no | el mapa de prominencia como superposición de color |
| **Texto verbal** | composicional | sí | un contorno discontinuo alrededor de cada bloque de texto leído en la imagen |

El control deslizante **Opacidad del mapa**, debajo de la lista, regula con
qué intensidad cubre la imagen el mapa de prominencia (60 % al inicio).

Cuando está seleccionada la pestaña Representacional, Interactiva o
Composicional, las superposiciones de las otras dos metafunciones se
atenúan, para que destaque la que estás leyendo.

## La imagen {#stage}

La columna central muestra la imagen a resolución completa con las
superposiciones encima.

- **Ampliar**: desplaza la rueda sobre la imagen para ampliarla, hasta el
  800 %. El nivel de ampliación aparece abajo a la derecha con la indicación
  *doble clic para ajustar*.
- **Mover**: con la imagen ampliada, arrástrala para desplazarla.
- **Ajustar**: haz doble clic en la imagen para volver a la vista completa.
- **Resaltar**: al señalar un participante, un vector, un rostro o una zona
  en el Inspector, se resalta en la imagen.
- **PNG** (arriba a la derecha) guarda la imagen a tamaño completo con las
  superposiciones visibles en ese momento, como `<image name>_semiovis.png`.
  Activa o desactiva antes las capas para elegir lo que muestra la imagen.

Cuando está seleccionada la pestaña Representacional, una barra de
herramientas arriba a la izquierda ofrece **Observar**, **Participante**,
**Acción** y **Mirada**. **Observar** es el modo normal; las otras tres
dibujan sobre la imagen para corregir la lectura representacional. Consulta
[El editor](#editor).

Puedes soltar archivos de imagen en cualquier punto de la vista Análisis
para añadirlos a la sesión: el mensaje *Suelta para añadir las imágenes*
confirma la zona de destino.

## La tira de miniaturas {#filmstrip}

Debajo de la imagen, la tira de miniaturas muestra una miniatura de cada
imagen de la sesión, en el orden en que se añadieron.

- Haz clic en una miniatura para abrir esa imagen. Cualquier análisis que le
  falte, o cuyos ajustes hayan cambiado desde que se ejecutó, se inicia de
  inmediato.
- Un icono giratorio en una miniatura indica que hay un análisis en curso;
  un icono rojo de advertencia, que uno ha fallado. Abre la imagen para ver
  el error y pulsa **Reintentar**.
- Señala una miniatura y haz clic en la pequeña cruz de su esquina para
  quitar la imagen de la sesión. Sus análisis en curso se cancelan. No se
  puede deshacer.
- El botón **+** (**Añadir imágenes**) añade archivos; el botón de carpeta
  que está a su lado (**Añadir una carpeta de imágenes**) añade todas las
  imágenes de una carpeta. Consulta [Añadir muchas
  imágenes](#adding-images).

Los problemas de carga (un archivo que no es una imagen, un archivo de más
de 50 MB) se enumeran junto a los botones; haz clic en la cruz para
descartarlos.

## Ajustes de análisis {#analysis-settings}

El bloque **Ajustes de análisis** del panel Capas muestra los ajustes de los
que dependen los resultados actuales:

- **Lectura**: *Izquierda → derecha* o *Derecha → izquierda*;
- **Codificación**: la orientación de codificación (*coding orientation*:
  Naturalista, Sensorial, Tecnológico, Abstracto);
- **Cuadrícula**: 3 × 3 o 2 × 2;
- **Prominencia**: el método de prominencia (Residuo espectral, Itti–Koch o
  Aprendida (UNISAL)).

**Cambiar…** abre el cuadro de diálogo Ajustes. La edición del libro no
aparece aquí; está en ese mismo cuadro de diálogo. Lo que hace cada ajuste
se describe en [Ajustes](#settings).

## Contexto para el intérprete {#context}

Con una imagen abierta, el panel Capas termina con un cuadro de texto,
**Contexto para el intérprete**. Escribe en él lo que la imagen por sí sola
no puede decir: dónde se publicó, quién la hizo, para quién, cuándo. Por
ejemplo: *Portada de un diario nacional, marzo de 2020, durante el primer
confinamiento.*

- El contexto se pasa al motor de interpretación junto con las
  características medidas, para que el texto pueda situar la imagen en su
  entorno. No cambia ninguna etiqueta.
- Se envía con cada análisis nuevo y con cada texto reescrito. Para
  aplicarlo a textos ya escritos, haz clic en **Regenerar** en sus tarjetas
  **Interpretación**.
- Se guarda en los archivos de proyecto y en la columna `context` de la
  exportación CSV.
- Si usas un motor en la nube, el contexto se envía al proveedor junto con
  la imagen.

## La ayuda en la aplicación {#help}

Este manual forma parte de la aplicación. Hay tres formas de acceder a él:

- el botón **?** junto al título de cada pestaña del Inspector, del panel
  **Capas**, de la barra de herramientas de edición y de cada vista
  (**Corpus**, **Fiabilidad**, **Informe**, **Modelos**, **Ajustes**) abre
  el manual en un panel a la derecha, en la sección dedicada a esa parte de
  la pantalla;
- **F1**, o **Cmd+?** en macOS y **Ctrl+?** en Windows, hace lo mismo para
  el lugar donde te encuentres: la pestaña en pantalla en **Análisis**, la
  vista, o el cuadro de diálogo Ajustes cuando está abierto;
- la vista **Guía** de la barra lateral muestra el manual completo con su
  índice y un campo de búsqueda.

En el panel de ayuda, los enlaces a otras secciones las abren en el propio
panel, y la flecha de la parte superior vuelve atrás. **Abrir el manual**
muestra la misma sección en la vista **Guía**; **Esc** cierra el panel. Cada
versión publicada en la página de GitHub del proyecto incluye un PDF del
manual; la vista **Guía** enlaza con él.

![El panel de ayuda abierto desde el botón **?** de la pestaña Texto.](img/04-help.png)

## El Inspector {#inspector}

El Inspector, a la derecha, muestra los resultados de la pestaña
seleccionada en la cabecera. Su primera línea indica la pestaña y los
capítulos del libro en los que se basa, por ejemplo *Representacional ·
Cap. 2–3*.

| Pestaña | Capítulos | Contenido principal |
|---|---|---|
| **Representacional** | 2–3 | Estructura, Participantes, Vectores, Interpretación |
| **Interactiva** | 4–5 | Contacto, Rostros y su Mirada, Distancia social, Ángulo vertical y horizontal, Validez (Modalidad) con la Orientación de codificación, Interpretación |
| **Composicional** | 6 | Composición, Valor de la información por zona, Recorrido de lectura, Enmarcado, Interpretación |
| **Color** | 5–7 | Colores dominantes, Rasgos distintivos del color, Temperatura por zona |
| **Materialidad** | 7 | Tecnología de producción, Lo que muestra el archivo, Superficie |
| **Texto** | 6 | Texto en la composición, sus cuatro etiquetas de ubicación, Relación imagen–texto |

Las tres primeras pestañas terminan además con una tarjeta **Entre
metafunciones**: una línea para la estructura, el contacto, la distancia, el
ángulo, la composición y el recorrido de lectura, tras tu revisión. Haz clic
en una línea para ir a su pestaña.

### Progreso, errores y resultados desactualizados {#run-states}

La parte superior del Inspector informa del estado del análisis que hay
detrás de la pestaña:

- *Analizando la metafunción …* con **Cancelar** mientras se ejecuta por
  primera vez; *Actualizando…* con **Cancelar** cuando se ejecuta de nuevo
  sobre un resultado anterior.
- *En espera…* con un botón **Analizar** cuando el análisis no se ha
  iniciado, por ejemplo después de cancelarlo.
- **El análisis ha fallado**, el motivo y **Reintentar**.
- *Los ajustes han cambiado desde este análisis.* con un botón
  **Actualizar** cuando el resultado se calculó con otros ajustes o con otra
  edición. El resultado anterior sigue en pantalla hasta que lo actualizas.

Tus confirmaciones y cambios se conservan cuando un análisis se ejecuta de
nuevo: se aplican al nuevo resultado, y su texto se reescribe en
consecuencia. Consulta [Revisar y corregir etiquetas](#review).

### La tarjeta Interpretación {#inspector-interpretation}

La tarjeta **Interpretación** muestra el texto de la metafunción. Una línea
bajo el texto indica qué motor lo redactó: el modelo local, las reglas, un
proveedor en la nube o *el mejor motor disponible* cuando el motor está
configurado para elegir por sí mismo. Después de cambiar una etiqueta, la
tarjeta muestra *Reescrito tras tus cambios.* **Regenerar** vuelve a
redactar el texto: lo reescribe a partir de tus etiquetas corregidas si has
cambiado alguna; si no, vuelve a ejecutar el análisis. Consulta [La tarjeta
Interpretación](#interpretation-card) en el capítulo [Texto de
interpretación](#interpretation).
