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
| **Estructura** | narrative o conceptual, y el subtipo |
| **Contact** | demand u offer |
| **Distancia** | social distance de la figura principal |
| **Ángulo** | vertical angle y horizontal angle |
| **Composición** | centred o polarized (oppositional en la 3.ª edición), y el subtipo o los ejes |
| **Reading path** | la forma del reading path |
| **Revisión** | *Automática*, *Confirmada* o *Modificada por ti*; *Analizando…* o *Error* mientras ese sea el estado |

**Revisión** resume la imagen entera: *Modificada por ti* si cambiaste al
menos una etiqueta o editaste los participants y vectors, *Confirmada* si
confirmaste etiquetas sin cambiar ninguna, *Automática* en los demás casos.

Haz clic en una fila para abrir esa imagen en **Análisis**.

### Filtros {#corpus-filters}

Encima de la tabla, una lista por cada faceta filtra las filas:
**Estructura**, **Contact**, **Distancia**, **Vertical angle**,
**Composición**, **Reading path** y **Revisión**. Cada lista ofrece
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

La comparación enumera la estructura, el número de participants,
el contact, la social distance, el ángulo, la validity (modality en la 2.ª edición)
con su puntuación y la coding orientation,
la composición, el reading path, una breve
descripción del color (por ejemplo *Oscuro, saturado, warm*) y la
production technology, todo tras tu revisión.

## Exportaciones {#exports}

La vista Corpus ofrece cuatro exportaciones de las imágenes mostradas en la
tabla:

| Botón | Archivo | Una fila por |
|---|---|---|
| **Exportar CSV** | `semiovis_corpus_<date>.csv` | imagen (48 columnas) |
| **CSV de participants** | `semiovis_participants_<date>.csv` | participant (11 columnas) |
| **CSV de zonas** | `semiovis_zones_<date>.csv` | zona de la cuadrícula semiótica (14 columnas) |
| **JSON** | `semiovis_corpus_<date>.json` | imagen, con todos los resultados |

Los archivos se guardan en tu carpeta Descargas. El botón **PNG** situado
sobre la imagen, en **Análisis**, guarda la imagen en pantalla con sus
superposiciones visibles (consulta [La imagen](#stage)).

### Cómo se escriben los valores {#csv-values}

- Los valores son códigos legibles por máquina, no etiquetas de
  visualización: `non_transactional`, `given_new+ideal_real`, `eye_level`.
  Los códigos son los mismos con cualquier edición: la composición
  *oppositional* de la 3.ª edición se sigue escribiendo
  `polarized`, su process *speech* `verbal`, y la puntuación de
  validity está en `validity_score` en ambas ediciones. El campo `edition` de
  la exportación JSON registra la edición.
- Las etiquetas incluyen tu revisión: una etiqueta cambiada se exporta con
  tu valor.
- Una celda vacía significa que el valor no está disponible, por ejemplo
  porque un análisis no se ha ejecutado. **Contact** es *offer* cuando no se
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
| Representational | `structure_type` | `narrative` o `conceptual` |
| | `structure_subtype` | por ejemplo `transactional`, `reactional`, `event`, `analytical`, `symbolic` |
| | `participants` | número de participants |
| | `humans` | número de participants que son personas |
| | `process_vectors` | número de vectors que realizan un process |
| | `roles` | roles por participant, como `label: Actor+Goal; label: Phenomenon` |
| Interactive | `contact` | `demand` u `offer` |
| | `faces` | número de rostros |
| | `demand_faces` | número de rostros cuya mirada es de demand |
| | `social_distance` | `intimate`, `personal`, `social`, `public` o `very_public` |
| | `vertical_angle` | `high`, `eye_level` o `low` |
| | `power` | `viewer_power`, `equality` o `subject_power` |
| | `horizontal_angle` | `frontal` u `oblique` |
| | `involvement` | `high` o `low` |
| | `validity_score` | puntuación de validity (modality) |
| | `coding_orientation` | `naturalistic`, `sensory`, `technological` o `abstract` |
| Compositional | `composition_type` | `centred` o `polarized` |
| | `composition_subtype` | `centre_margin`, `triptych`, `circular` o los ejes de la composición polarized (`given_new`, `ideal_real`, `given_new+ideal_real`) |
| | `reading_path` | `linear_lr`, `linear_rl`, `linear_tb`, `z_pattern`, `circular`, `spiral` o `irregular` |
| | `framing_disconnection`, `framing_connection` | puntuaciones de framing |
| Colour | `colour_value`, `colour_saturation`, `colour_purity`, `colour_modulation`, `colour_differentiation`, `colour_hue`, `colour_luminosity` | posición de la imagen en cada rasgo distintivo del color, de 0 a 1; `colour_purity` y `colour_hue` pueden estar vacíos (consulta [Colour](#colour)) |
| Materiality | `technology` | `hand`, `recording` o `synthesizing` |
| | `surface` | la surface que registraste, si la hay |
| Texto verbal | `has_text` | 1 si se encontró texto, 0 si no; vacío si el lector de texto no está disponible |
| | `text_share` | proporción de la imagen cubierta por texto |
| | `text_ideal_real`, `text_given_new`, `text_framing`, `text_salience` | las cuatro etiquetas de posición del texto respecto a la imagen |
| | `text_status`, `text_logic`, `text_barthes` | la relación imagen–texto que codificaste |
| | `text_suggested_by` | el modelo cuya sugerencia aceptaste, si lo hay |
| | `verbal_text` | el texto leído, con los bloques separados por ` / ` |
| Revisión | `review` | `automatic`, `confirmed` o `edited` |
| | `changed_fields` | identificadores de los campos que cambiaste, separados por espacios (por ejemplo `rep.structure int.vertical`) |
| | `editor_changes` | resumen de tus ediciones de participants y vectors |
| | `context` | el texto de **Contexto para el intérprete** |

### Columnas del CSV de participants {#csv-participants}

| Columna | Contenido |
|---|---|
| `filename` | nombre del archivo de la imagen |
| `participant` | número del participant en la imagen, desde 1 |
| `label` | nombre del participant |
| `kind` | `human`, `animal` u `object` |
| `roles` | roles, unidos con `+` |
| `confidence` | confianza de la detección (1 para los participants que dibujaste) |
| `x1`, `y1`, `x2`, `y2` | el recuadro del participant, normalizado en 0–1 |
| `added_by_analyst` | 1 si lo dibujaste tú, 0 en caso contrario |

### Columnas del CSV de zonas {#csv-zones}

| Columna | Contenido |
|---|---|
| `filename` | nombre del archivo de la imagen |
| `zone` | identificador de la zona, como fila y columna |
| `position` | posición de la zona en la cuadrícula |
| `semiotic_label` | etiqueta de la zona (por ejemplo Given, New, Ideal, Real, Centre) |
| `mean_saliency` | saliency media en la zona |
| `visual_weight` | peso visual |
| `information_value` | puntuación de information value |
| `colour_temperature` | `warm`, `neutral` o `cool` |
| `tonal_contrast`, `colour_contrast` | medidas de contraste |
| `sharpness` | nitidez |
| `foreground_ratio` | proporción de la zona en primer plano, según el mapa de profundidad |
| `objects` | número de objetos en la zona |
| `human_figure` | 1 si hay una persona en la zona, 0 en caso contrario |

### La exportación JSON {#json-export}

El archivo JSON contiene, para cada imagen, su nombre de archivo y su tamaño,
el contexto, el estado de la revisión, los campos que cambiaste (con tus
valores), los campos que confirmaste y los resultados representational,
interactive y compositional completos tras tu revisión. Los mapas de
saliency quedan fuera. Úsalo cuando necesites mediciones que los archivos
CSV no incluyen.

Para volver a abrir un corpus en SemioVis, usa un archivo de proyecto: las
exportaciones no se pueden volver a abrir. Consulta
[Proyectos y segundos codificadores](#projects).
