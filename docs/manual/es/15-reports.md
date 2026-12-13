# Informes {#reports}

La vista **Informe** convierte el análisis de una imagen en un documento que
puedes leer, imprimir, editar o publicar en línea. Informa sobre la imagen
seleccionada: elígela antes en la tira de imágenes de **Análisis**. El botón
**Exportar informe**, arriba a la derecha de la ventana, abre la misma
vista. Para obtener datos de todo el corpus, usa en cambio las
exportaciones de la vista **Corpus** (consulta [Exportaciones](#exports)).

![La vista Informe con el formato PDF seleccionado y el resumen de la revisión.](img/15-report-view.png)

## Crear un informe {#reports-making}

1. Selecciona la imagen en **Análisis** y termina tu revisión.
2. Abre **Informe**. La tarjeta **Contenido** enumera **Representacional**,
   **Interactiva** y **Composicional**, cada una *lista* o *sin analizar*, y
   resume tu revisión: cuántas etiquetas cambiaste y confirmaste, y qué
   editaste entre participantes y vectores.
3. Elige un **Formato**: **PDF** (*Para leer e imprimir*), **Word** (*Para
   editar y citar*) o **HTML** (*Una página autónoma*).
4. Haz clic en **Guardar el informe**. El archivo se guarda en tu carpeta
   Descargas con el nombre de la imagen seguido de `_semiovis` y la
   extensión, por ejemplo `poster_semiovis.pdf`.

Una metafunción que no se ha analizado queda fuera del informe. El botón
está desactivado hasta que al menos una esté lista.

El informe usa la edición seleccionada en Ajustes para sus términos
(modalidad o validez, polarizada u oposicional) y para su referencia a
*Reading Images*.

## Formatos {#reports-formats}

- **PDF**: A4, con portada, secciones numeradas, tablas y figuras. Úsalo
  para leer, imprimir o archivar.
- **Word** (`.docx`): el mismo contenido como texto editable, con
  encabezados y tablas reales, para citarlo o reelaborarlo en un artículo.
- **HTML**: un único archivo con las figuras incrustadas, que se abre en
  cualquier navegador y se puede publicar en línea tal cual.

## Secciones {#reports-sections}

Los tres formatos comparten la misma estructura:

1. **Portada** (un encabezado en HTML): el identificador de la imagen, la
   fecha y la hora de generación (UTC) y una miniatura.
2. **Metadatos de la imagen**: identificador, ancho, alto, formato y la
   miniatura.
3. **Análisis representacional**: tipo y subtipo de estructura, número de
   vectores, dirección dominante, los participantes con sus roles, la figura
   y el texto de interpretación.
4. **Análisis interactivo**: contacto, distancia social, ángulo vertical y
   horizontal, la puntuación de modalidad (*modality*; o validez,
   *validity*) y la orientación de codificación, una tabla de los rostros,
   el perfil de los ocho marcadores, las figuras y la interpretación.
5. **Análisis composicional**: tipo de composición, subtipo o ejes,
   tríptico, estructura dominante, una tabla de las zonas, la paleta de
   colores, el enmarcado (*framing*; puntuaciones de conexión y desconexión y
   sus recuentos), el recorrido de lectura, las figuras y la interpretación.
6. **Color y materialidad**: los rasgos distintivos del color como tabla
   (cada valor con sus dos polos; la luminosidad solo en la 3.ª edición),
   una franja con los colores dominantes, y la tecnología de producción con
   sus indicios y la superficie.
7. **Texto verbal e imagen**, cuando la imagen tiene texto o codificaste la
   relación: el texto encontrado (entre comillas, abreviado si es largo),
   las cuatro etiquetas de composición, y la relación imagen–texto con una
   nota que indica que sigue a Martinec & Salway (2005) y a Barthes, no a
   *Reading Images*.
8. **Revisión del analista** (consulta más abajo).
9. **Referencias**: *Reading Images* en la edición seleccionada, Martinec &
   Salway (2005) cuando se codificó la relación imagen–texto, y SemioVis.

## Figuras {#reports-figures}

El informe dibuja sus propias figuras; no depende de qué capas estén
activadas en el área de trabajo.

- **Superposición representacional**: los participantes con sus roles y los
  vectores de proceso.
- **Superposición interactiva**: los rostros, la demanda (*demand*) en azul
  y la oferta (*offer*) en gris.
- **Superposición composicional**: la cuadrícula semiótica con las etiquetas
  de las zonas y el recorrido de lectura, numerado desde el punto más
  prominente.
- **Superposición del texto verbal**: los bloques de texto, numerados en
  orden de lectura.
- **Diagrama interactivo**: las opciones de cada sistema interactivo, con la
  elección de esta imagen resaltada.
- **Diagrama de la composición**: las dimensiones del espacio visual, con la
  estructura de esta imagen resaltada.
- **Franja de color**: los colores dominantes en proporción.

Los dos diagramas son dibujos propios de SemioVis basados en los capítulos 4
y 6, no reproducciones de las figuras del libro, y sus pies de figura lo
indican. Si el archivo de la imagen ya no está disponible, las
superposiciones quedan fuera y solo quedan los diagramas y la franja de
color.

## Cómo aparece tu revisión {#reports-review}

El informe muestra la codificación tras tu revisión. Cada etiqueta que
cambiaste sustituye a la automática en su sección, y la interpretación es el
texto reescrito tras tus cambios, si lo hubo.

La sección **Revisión del analista** enumera después, en una tabla con las
columnas *Etiqueta*, *Valor* y *Estado*:

- cada etiqueta que cambiaste, con su nuevo valor, marcada *modificada por
  el analista*;
- cada etiqueta que confirmaste, marcada *confirmada por el analista*;
- tus ediciones de la representación, en una línea bajo *Participantes y
  vectores* (por ejemplo «1 participante añadido, 1 vector dibujado»);
- la mirada de cada rostro, como *Mirada, rostro 1*, *Mirada, rostro 2*,
  etc.

Una nota explica que las etiquetas no enumeradas no se cambiaron ni se
confirmaron. La sección se omite cuando no revisaste nada.

Algunas secciones indican también, en el propio texto, quién fijó una
etiqueta:

- la tecnología de producción está *indicada por el analista* o *sugerida a
  partir del archivo*, con su confianza;
- cada etiqueta de texto e imagen está *indicado por el analista*,
  *confirmado por el analista* o es *automático*;
- la relación imagen–texto termina con *Codificada por el analista.* o, si
  aceptaste la sugerencia de un modelo, *Sugerida por* el modelo *y aceptada
  por el analista*.

> **Nota.** El informe registra si una etiqueta la fijaste tú o SemioVis,
> pero no el valor automático que sustituiste. Para conservar ambos, guarda
> el proyecto, que almacena por separado los resultados automáticos y tu
> revisión (consulta [Proyectos](#projects)), o exporta el **CSV de
> codificaciones** de la vista Fiabilidad con SemioVis como uno de los
> codificadores (consulta [Fiabilidad](#reliability-exports)).

## Problemas habituales {#reports-problems}

- **Falta una sección.** Su metafunción no se analizó, o el análisis falló.
  Ejecútalo desde el inspector y vuelve a guardar el informe.
- **Los términos son de la otra edición.** El informe sigue la edición
  configurada en Ajustes en el momento de guardarlo. Cambia la edición,
  actualiza los resultados y vuelve a guardar.
- **La interpretación no coincide con una etiqueta cambiada.** El texto se
  reescribe tras cada cambio; si la reescritura falló, el inspector muestra
  *No se pudo reescribir el texto tras tus cambios*. Haz clic en
  **Regenerar** en la tarjeta **Interpretación** antes de guardar el
  informe.
