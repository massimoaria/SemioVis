# Un primer análisis, paso a paso {#first-analysis}

Este capítulo lleva una imagen desde la carga hasta un informe terminado. Se
limita a lo esencial; cada paso remite al capítulo que lo explica a fondo.
Elige una imagen con personas, por ejemplo un anuncio o una fotografía de
prensa: así casi todo el análisis tendrá algo que mostrar.

## Cargar la imagen {#load-image}

1. Inicia SemioVis. Cuando el motor está listo, la vista **Análisis** muestra
   **Lee una imagen**, con una breve descripción de las tres metafunciones.
2. Haz clic en **Elegir imágenes** y selecciona un archivo, o arrastra el
   archivo a la ventana. Se aceptan archivos JPEG, PNG, WebP, TIFF y BMP.
3. La imagen aparece en el centro, con el panel **Capas** a la izquierda y
   el **Inspector** a la derecha. Su nombre de archivo se muestra en la
   cabecera.

![La vista Análisis antes de cargar ninguna imagen, con Elegir imágenes, Una carpeta entera y Abrir proyecto.](img/03-empty.png)

## Dejar que se ejecuten los análisis {#analyses-run}

4. SemioVis inicia a la vez los análisis representacional, interactivo y
   composicional. Mientras uno está en curso, su pestaña de la cabecera
   muestra un icono giratorio y el Inspector muestra *Analizando la
   metafunción representacional…* (o interactiva, composicional) con un
   botón **Cancelar**. Cada análisis tarda unos segundos; el primero tras el
   arranque puede tardar más mientras los modelos terminan de cargarse.
5. Si quieres, escribe una frase sobre la imagen en **Contexto para el
   intérprete**, en el panel Capas: de dónde viene, quién la hizo, para
   quién. Los textos de interpretación usan ese contexto. Para aplicarlo a un
   texto ya escrito, haz clic en **Regenerar** en la tarjeta
   **Interpretación** de ese texto.

## Leer el Inspector, pestaña por pestaña {#read-tabs}

Las seis pestañas de la cabecera eligen lo que muestra el Inspector. Las
superposiciones de la imagen las acompañan: en las pestañas
**Representacional**, **Interactiva** y **Composicional**, las
superposiciones de esa metafunción se ven intensas y las demás, atenuadas.

6. **Representacional.** Arriba está la **Estructura**, por ejemplo
   *Narrativo · transaccional*, con una definición de una línea y su página
   en el libro. Debajo aparecen los **Participantes** (*participants*)
   encontrados, cada uno con su confianza de detección y sus roles (Actor,
   Meta, Reactor…), y los **Vectores** (*vectors*) que los unen. Señala un
   participante o un vector de la lista para resaltarlo en la imagen.
   Consulta [Significado representacional](#representational).
7. **Interactiva.** **Contacto** (*contact*) indica si los participantes te
   miran (demanda, *demand*) o no (oferta, *offer*), con una etiqueta
   **Mirada** para cada rostro. Después vienen **Distancia social (figura
   principal)**, **Ángulo vertical** y **Ángulo horizontal**, y el perfil de
   **Validez** (*validity*; **Modalidad** en la 2.ª edición) con su
   puntuación y la **Orientación de codificación**. Consulta [Significado
   interactivo](#interactive).
8. **Composicional.** **Composición** da el tipo, por ejemplo *Centrada ·
   centro–margen* u *Oposicional · Dado–Nuevo*. Debajo están **Valor de la
   información por zona**, el **Recorrido de lectura** (sus puntos aparecen
   numerados en la imagen) y el **Enmarcado**. Consulta [Significado
   composicional](#compositional).
9. **Color**, **Materialidad** y **Texto** proceden del análisis
   composicional: la paleta y los rasgos distintivos del color, la
   tecnología de producción sugerida y la superficie, y el texto verbal
   leído en la imagen. Consulta [Color](#colour),
   [Materialidad](#materiality) y [Texto e imagen](#text).

Cada una de las tres primeras pestañas termina con una tarjeta
**Interpretación**, el texto redactado a partir de las etiquetas, y una
tarjeta **Entre metafunciones**, que mantiene a la vista la etiqueta
principal de cada metafunción. Haz clic en una línea de esa tarjeta para
saltar a su pestaña.

![La pestaña Representacional del Inspector para la fotografía de un apretón de manos, con la estructura y el comienzo de la lista de participantes.](img/03-representational.png)

## Confirmar o cambiar una etiqueta {#confirm-or-change}

10. Debajo de cada etiqueta hay dos botones. Haz clic en **Confirmar** si
    estás de acuerdo: el estado junto a la etiqueta pasa de *Automático* a
    *Confirmado por ti*.
11. Si no estás de acuerdo, haz clic en **Cambiar…** y elige otro valor de
    la lista. El estado pasa a *Modificado por ti*, el valor automático se
    muestra debajo y el texto de interpretación de esa metafunción se
    reescribe para ajustarse a tu elección (*Reescrito tras tus cambios.*).
    El botón de flecha circular junto a **Cambiar…** devuelve la etiqueta al
    valor automático.

Las etiquetas que no tocas siguen como *Automático*. Los informes y las
exportaciones registran el estado de cada etiqueta. Consulta [Revisar y
corregir etiquetas](#review).

## Exportar un informe {#export-report}

12. Haz clic en **Exportar informe**, arriba a la derecha. Se abre la vista
    **Informe**, que enumera bajo **Contenido** qué análisis están listos y
    cuántas etiquetas cambiaste o confirmaste.
13. Elige un **Formato**: **PDF** para leer e imprimir, **Word** para editar
    y citar, **HTML** para una página autónoma.
14. Haz clic en **Guardar el informe**. Cuando el archivo está escrito, la
    vista indica *Guardado en tu carpeta Descargas.* El archivo lleva el
    nombre de la imagen, por ejemplo `poster_semiovis.pdf`.

Consulta [Informes](#reports) para saber qué contiene un informe.

## Conservar tu trabajo {#keep-work}

15. La sesión no se guarda al salir. Para conservar la imagen, sus
    resultados y tu revisión, abre la vista **Corpus** y haz clic en
    **Guardar proyecto**. Consulta [Proyectos y segundos
    codificadores](#projects).
