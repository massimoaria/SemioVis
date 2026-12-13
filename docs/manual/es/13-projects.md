# Proyectos y segundos codificadores {#projects}

SemioVis no conserva la sesión al salir. Para guardar tu trabajo, o para
pasar un corpus a otro analista, guárdalo como *proyecto*: un único archivo
con la extensión `.semiovis.json`.

## Qué contiene un proyecto {#project-contents}

Un archivo de proyecto contiene, para cada imagen de la sesión:

- la propia imagen, incrustada en el archivo;
- el **Contexto para el intérprete**;
- los resultados terminados de los tres análisis (los análisis todavía en
  curso, o que han fallado, no se guardan);
- tu revisión: las etiquetas que confirmaste, las que cambiaste y tus
  ediciones de participantes y vectores;
- los textos de interpretación reescritos tras tus cambios.

También registra los ajustes de análisis con los que se calcularon los
resultados: edición, método de prominencia, cuadrícula, orientación de
codificación y dirección de lectura.

Un archivo de proyecto nunca contiene claves API ni la elección del motor de
interpretación. Como las imágenes van incrustadas, un archivo de proyecto
ocupa más que los archivos de imagen que contiene.

## Guardar un proyecto {#save-project}

1. Abre **Corpus** en la barra lateral.
2. Haz clic en **Guardar proyecto**. El botón está disponible en cuanto la
   sesión tiene al menos una imagen.
3. El archivo se guarda en tu carpeta Descargas como
   `semiovis_project_<date>.semiovis.json`. Cámbiale el nombre y muévelo
   adonde guardes tus datos de investigación.

Vuelve a guardar siempre que quieras una copia nueva: cada guardado escribe
un archivo nuevo con toda la sesión.

## Abrir un proyecto {#open-project}

1. Haz clic en **Abrir proyecto**, en la pantalla de inicio de **Análisis**
   o en la vista **Corpus**.
2. Elige un archivo `.semiovis.json`.
3. SemioVis añade las imágenes del proyecto a la sesión, restablece sus
   resultados, su revisión y sus ediciones, y abre la primera en
   **Análisis**. No se vuelve a analizar nada.

Si el proyecto se guardó con otros ajustes de análisis, SemioVis adopta los
ajustes del proyecto para que sus resultados sigan vigentes, y lo indica en
un breve mensaje, por ejemplo *Ajustes de análisis tomados del proyecto:
edición: 2.ª edición, cuadrícula: 2 × 2*. Estos pasan a ser tus ajustes para
el resto de la sesión y después: revísalos en **Ajustes** antes de analizar
imágenes nuevas.

> **Nota.** Abrir un proyecto añade imágenes a la sesión; no la sustituye.
> Una imagen que ya está en la sesión (el mismo archivo) no se vuelve a
> añadir: se queda como está, con tu revisión actual, y el mensaje la
> enumera bajo *Ya en esta sesión, no se añaden de nuevo*. Para trabajar
> solo con un proyecto, ábrelo justo después de iniciar SemioVis, o quita
> antes las demás imágenes de la tira de imágenes.

Si una imagen no se puede restablecer, su nombre y el motivo aparecen bajo
los botones; las demás imágenes se abren. Un archivo que no es un proyecto
produce *Este no es un archivo de proyecto de SemioVis*. Un proyecto
guardado con una versión más reciente de SemioVis produce *Este proyecto se
guardó con una versión más reciente de SemioVis*: actualiza la aplicación
para abrirlo.

## Pasar un corpus a un segundo codificador {#second-coder}

Un archivo de proyecto es la manera de compartir un corpus: el segundo
codificador solo necesita SemioVis y el archivo, no las imágenes originales.

Lo que ve el segundo codificador depende de cuándo guardes. Un proyecto
lleva tu revisión, así que un codificador que abre un proyecto que ya has
revisado ve tus etiquetas marcadas *Modificado por ti* y *Confirmado por
ti*, y su codificación ya no sería independiente. Para una segunda
codificación ciega:

1. Añade las imágenes y deja que terminen todos los análisis. **Analizar
   todas** en la vista Corpus ejecuta los que falten.
2. Antes de revisar nada, haz clic en **Guardar proyecto**. Este archivo
   solo contiene las etiquetas automáticas. Dáselo al segundo codificador.
3. Revisa las etiquetas en tu propia sesión y guarda tu proyecto como un
   archivo aparte.
4. El segundo codificador abre el archivo que le diste, justo después de
   iniciar SemioVis, confirma o cambia cada etiqueta sin ver tu revisión y
   guarda su propio proyecto.
5. Compara las codificaciones en [Fiabilidad](#reliability): con tu proyecto
   revisado abierto, mantén *SemioVis, etiquetas automáticas* y *Esta
   sesión*, y haz clic en **Añadir el archivo de proyecto de un
   codificador** para añadir el archivo del segundo codificador.

Poneos de acuerdo de antemano sobre la edición y los demás ajustes de
análisis. Viajan con el proyecto, y la vista Fiabilidad avisa cuando los
ajustes de los codificadores difieren.

Pide al segundo codificador que confirme las etiquetas con las que esté de
acuerdo en lugar de dejarlas sin tocar. Por defecto, las estadísticas de
fiabilidad cuentan solo las etiquetas que un codificador confirmó o cambió:
una etiqueta sin tocar no es un juicio.

> **Nota.** Un segundo codificador también puede partir de las propias
> imágenes, sin ningún proyecto, y analizarlas en su propia sesión. La vista
> Fiabilidad empareja las imágenes por su contenido, o por el nombre del
> archivo cuando el contenido difiere.
