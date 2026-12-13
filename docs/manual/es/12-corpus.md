# Trabajar con un corpus {#corpus}

Una *sesión* es el conjunto de imágenes que has añadido desde que se inició
SemioVis. Todas aparecen en la tira de imágenes y en la vista **Corpus**, que
las reúne en una tabla con sus etiquetas tras tu revisión, te permite
filtrarlas y compararlas, y exporta la codificación como datos para R,
Python o una hoja de cálculo.

## Añadir muchas imágenes {#adding-images}

Hay tres maneras de añadir imágenes:

- **Elegir imágenes** (en la pantalla de inicio) o el botón **+** de la tira
  de imágenes (**Añadir imágenes**): selecciona uno o varios archivos.
- **Una carpeta entera** (en la pantalla de inicio) o el botón de carpeta de
  la tira de imágenes (**Añadir una carpeta de imágenes**): selecciona una
  carpeta. Se añaden todas las imágenes que contiene, subcarpetas incluidas,
  por orden de nombre de archivo, con los números ordenados como números
  (`img2` antes que `img10`). Los archivos que no son imágenes se omiten y se
  cuentan en un breve mensaje, por ejemplo *3 archivos más de la carpeta
  omitidos*.
- Arrastra archivos sobre la vista **Análisis**.

Los formatos admitidos son JPEG, PNG, WebP, TIFF y BMP. El formato se
reconoce por el contenido del archivo, no por su extensión. Un archivo se
rechaza si pesa más de 50 MB o supera los 100 megapíxeles; el motivo se
muestra junto a la tira de imágenes.

Cómo empiezan los análisis depende de cómo hayas añadido las imágenes:

- Archivos elegidos o soltados: la primera imagen nueva se abre y se analiza
  de inmediato. Las demás se analizan cuando las abres, o todas a la vez con
  **Analizar todas** en la vista Corpus.
- Una carpeta: se abre la primera imagen y todas las imágenes de la carpeta
  se analizan en segundo plano, de dos en dos.

> **Nota.** Para cada imagen, los análisis se ejecutan sobre una copia
> reducida a un máximo de 1600 píxeles en el lado más largo. La imagen en
> pantalla y la exportación PNG conservan la resolución original.

## La tabla del corpus {#corpus-table}

Abre **Corpus** en la barra lateral. El encabezado cuenta las imágenes de la
sesión y cuántas están sin analizar o desactualizadas. Las etiquetas de la
tabla incluyen tus cambios.

![La vista Corpus con ocho imágenes, dos de ellas marcadas y comparadas lado a lado.](img/12-corpus.png)

### Columnas {#corpus-columns}

| Columna | Contenido |
|---|---|
| (casilla) | márcala para comparar; consulta [Comparar dos imágenes](#compare) |
| **Imagen** | miniatura y nombre del archivo |
| **Estructura** | narrativa o conceptual, y el subtipo |
| **Contacto** | demanda u oferta |
| **Distancia** | distancia social de la figura principal |
| **Ángulo** | ángulo vertical y ángulo horizontal |
| **Composición** | centrada o polarizada (oposicional en la 3.ª edición), y el subtipo o los ejes |
| **Recorrido de lectura** | la forma del recorrido de lectura |
| **Revisión** | *Automática*, *Confirmada* o *Modificada por ti*; *Analizando…* o *Error* mientras ese sea el estado |

**Revisión** resume la imagen entera: *Modificada por ti* si cambiaste al
menos una etiqueta o editaste los participantes y vectores, *Confirmada* si
confirmaste etiquetas sin cambiar ninguna, *Automática* en los demás casos.

Haz clic en una fila para abrir esa imagen en **Análisis**.

### Filtros {#corpus-filters}

Encima de la tabla, una lista por cada faceta filtra las filas:
**Estructura**, **Contacto**, **Distancia**, **Ángulo vertical**,
**Composición**, **Recorrido de lectura** y **Revisión**. Cada lista ofrece
solo los valores presentes en la sesión, más **Todas**. Los filtros se
combinan: una fila solo se muestra si cumple todos. **Quitar los filtros**
los restablece.

Las exportaciones se aplican a las filas mostradas: con un filtro activo,
**Exportar CSV** indica el número de filas que escribirá, por ejemplo
**Exportar CSV (7)**.

### Analizar todas {#analyse-all}

**Analizar todas** ejecuta, de dos imágenes en dos, todos los análisis que
aún no se han ejecutado, que han fallado o que se calcularon con ajustes que
han cambiado después. El botón está disponible mientras al menos una imagen
de la sesión tenga un análisis en esa situación. Abrir una imagen (su fila,
o su miniatura en la tira de imágenes) también pone al día sus resultados
desactualizados.

## Comparar dos imágenes {#compare}

1. Marca las casillas de dos imágenes en la tabla. Si marcas una tercera, se
   desmarca la primera que marcaste.
2. Encima de la tabla se abre una tarjeta **Lado a lado**, con las dos
   imágenes y sus etiquetas en dos columnas. Su título cuenta las etiquetas
   que difieren, por ejemplo *Lado a lado · 4 de 10 etiquetas difieren*.
3. Las etiquetas que difieren están en negrita; las que comparten las dos
   imágenes aparecen atenuadas.
4. Cierra la tarjeta con la cruz de su esquina superior derecha.

La comparación enumera la estructura, el número de participantes
(*participants*), el contacto (*contact*), la distancia social (*social
distance*), el ángulo, la validez (*validity*; modalidad en la 2.ª edición)
con su puntuación y la orientación de codificación (*coding orientation*),
la composición, el recorrido de lectura (*reading path*), una breve
descripción del color (por ejemplo *Oscuro, saturado, cálido*) y la
tecnología de producción (*production technology*), todo tras tu revisión.

## Exportaciones {#exports}

La vista Corpus ofrece cuatro exportaciones de las imágenes mostradas en la
tabla:

| Botón | Archivo | Una fila por |
|---|---|---|
| **Exportar CSV** | `semiovis_corpus_<date>.csv` | imagen (48 columnas) |
| **CSV de participantes** | `semiovis_participants_<date>.csv` | participante (11 columnas) |
| **CSV de zonas** | `semiovis_zones_<date>.csv` | zona de la cuadrícula semiótica (14 columnas) |
| **JSON** | `semiovis_corpus_<date>.json` | imagen, con todos los resultados |

Los archivos se guardan en tu carpeta Descargas. El botón **PNG** situado
sobre la imagen, en **Análisis**, guarda la imagen en pantalla con sus
superposiciones visibles (consulta [La imagen](#stage)).

### Cómo se escriben los valores {#csv-values}

- Los valores son códigos legibles por máquina, no etiquetas de
  visualización: `non_transactional`, `given_new+ideal_real`, `eye_level`.
  Los códigos son los mismos con cualquier edición: la composición
  *oposicional* (*oppositional*) de la 3.ª edición se sigue escribiendo
  `polarized`, su proceso *de habla* (*speech*) `verbal`, y la puntuación de
  validez está en `validity_score` en ambas ediciones. El campo `edition` de
  la exportación JSON registra la edición.
- Las etiquetas incluyen tu revisión: una etiqueta cambiada se exporta con
  tu valor.
- Una celda vacía significa que el valor no está disponible, por ejemplo
  porque un análisis no se ha ejecutado. **Contacto** es *offer* cuando no se
  encontró ningún rostro.
- La mayoría de las puntuaciones y todas las coordenadas se redondean a tres
  decimales; los rasgos del color se escriben sin redondear. Las coordenadas
  están normalizadas en el intervalo 0–1, desde la esquina superior
  izquierda.
- Los archivos están en UTF-8, separados por comas, con una fila de
  encabezado. Una celda de texto que empieza por `=`, `+`, `-` o `@` lleva
  delante un apóstrofo para que las hojas de cálculo no la ejecuten como
  fórmula.

### Columnas del CSV de imágenes {#csv-image}

| Grupo | Columna | Contenido |
|---|---|---|
| Imagen | `filename` | nombre del archivo |
| | `width`, `height` | tamaño en píxeles |
| Representacional | `structure_type` | `narrative` o `conceptual` |
| | `structure_subtype` | por ejemplo `transactional`, `reactional`, `event`, `analytical`, `symbolic` |
| | `participants` | número de participantes |
| | `humans` | número de participantes que son personas |
| | `process_vectors` | número de vectores que realizan un proceso |
| | `roles` | roles por participante, como `label: Actor+Goal; label: Phenomenon` |
| Interactiva | `contact` | `demand` u `offer` |
| | `faces` | número de rostros |
| | `demand_faces` | número de rostros cuya mirada es de demanda |
| | `social_distance` | `intimate`, `personal`, `social`, `public` o `very_public` |
| | `vertical_angle` | `high`, `eye_level` o `low` |
| | `power` | `viewer_power`, `equality` o `subject_power` |
| | `horizontal_angle` | `frontal` u `oblique` |
| | `involvement` | `high` o `low` |
| | `validity_score` | puntuación de validez (modalidad) |
| | `coding_orientation` | `naturalistic`, `sensory`, `technological` o `abstract` |
| Composicional | `composition_type` | `centred` o `polarized` |
| | `composition_subtype` | `centre_margin`, `triptych`, `circular` o los ejes de la composición polarizada (`given_new`, `ideal_real`, `given_new+ideal_real`) |
| | `reading_path` | `linear_lr`, `linear_rl`, `linear_tb`, `z_pattern`, `circular`, `spiral` o `irregular` |
| | `framing_disconnection`, `framing_connection` | puntuaciones de enmarcado |
| Color | `colour_value`, `colour_saturation`, `colour_purity`, `colour_modulation`, `colour_differentiation`, `colour_hue`, `colour_luminosity` | posición de la imagen en cada rasgo distintivo del color, de 0 a 1; `colour_purity` y `colour_hue` pueden estar vacíos (consulta [Color](#colour)) |
| Materialidad | `technology` | `hand`, `recording` o `synthesizing` |
| | `surface` | la superficie que registraste, si la hay |
| Texto verbal | `has_text` | 1 si se encontró texto, 0 si no; vacío si el lector de texto no está disponible |
| | `text_share` | proporción de la imagen cubierta por texto |
| | `text_ideal_real`, `text_given_new`, `text_framing`, `text_salience` | las cuatro etiquetas de posición del texto respecto a la imagen |
| | `text_status`, `text_logic`, `text_barthes` | la relación imagen–texto que codificaste |
| | `text_suggested_by` | el modelo cuya sugerencia aceptaste, si lo hay |
| | `verbal_text` | el texto leído, con los bloques separados por ` / ` |
| Revisión | `review` | `automatic`, `confirmed` o `edited` |
| | `changed_fields` | identificadores de los campos que cambiaste, separados por espacios (por ejemplo `rep.structure int.vertical`) |
| | `editor_changes` | resumen de tus ediciones de participantes y vectores |
| | `context` | el texto de **Contexto para el intérprete** |

### Columnas del CSV de participantes {#csv-participants}

| Columna | Contenido |
|---|---|
| `filename` | nombre del archivo de la imagen |
| `participant` | número del participante en la imagen, desde 1 |
| `label` | nombre del participante |
| `kind` | `human`, `animal` u `object` |
| `roles` | roles, unidos con `+` |
| `confidence` | confianza de la detección (1 para los participantes que dibujaste) |
| `x1`, `y1`, `x2`, `y2` | el recuadro del participante, normalizado en 0–1 |
| `added_by_analyst` | 1 si lo dibujaste tú, 0 en caso contrario |

### Columnas del CSV de zonas {#csv-zones}

| Columna | Contenido |
|---|---|
| `filename` | nombre del archivo de la imagen |
| `zone` | identificador de la zona, como fila y columna |
| `position` | posición de la zona en la cuadrícula |
| `semiotic_label` | etiqueta de la zona (por ejemplo Given, New, Ideal, Real, Centre) |
| `mean_saliency` | prominencia media en la zona |
| `visual_weight` | peso visual |
| `information_value` | puntuación de valor de la información |
| `colour_temperature` | `warm`, `neutral` o `cool` |
| `tonal_contrast`, `colour_contrast` | medidas de contraste |
| `sharpness` | nitidez |
| `foreground_ratio` | proporción de la zona en primer plano, según el mapa de profundidad |
| `objects` | número de objetos en la zona |
| `human_figure` | 1 si hay una persona en la zona, 0 en caso contrario |

### La exportación JSON {#json-export}

El archivo JSON contiene, para cada imagen, su nombre de archivo y su tamaño,
el contexto, el estado de la revisión, los campos que cambiaste (con tus
valores), los campos que confirmaste y los resultados representacionales,
interactivos y composicionales completos tras tu revisión. Los mapas de
prominencia quedan fuera. Úsalo cuando necesites mediciones que los archivos
CSV no incluyen.

Para volver a abrir un corpus en SemioVis, usa un archivo de proyecto: las
exportaciones no se pueden volver a abrir. Consulta
[Proyectos y segundos codificadores](#projects).
