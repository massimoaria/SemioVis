# Solución de problemas y preguntas {#troubleshooting}

La mayoría de los problemas dejan un rastro en el archivo de registro
`backend.log`. Su carpeta se muestra en la pantalla de error cuando SemioVis
no puede iniciarse, y figura en
[Dónde guarda SemioVis sus archivos](#data-locations): en macOS
`~/Library/Logs/com.semiovis.desktop`, en Windows
`%LOCALAPPDATA%\com.semiovis.desktop\logs`. Adjúntalo cuando informes de un
problema.

## Instalación e inicio {#trouble-start}

### macOS dice que SemioVis «está dañado» o que «no se puede abrir» {#macos-says-semiovis-is-damaged-or-cannot-be-opened}

La aplicación no está firmada, y macOS bloquea las aplicaciones sin firmar
que proceden de internet. Quita el atributo de cuarentena: haz doble clic en
**Install SemioVis.command** en la imagen de disco, o abre Terminal y
ejecuta `xattr -cr /Applications/SemioVis.app`. Hazlo después de cada
actualización. Consulta [macOS](#install-macos).

### El script Install SemioVis.command dice que no se encontró la aplicación {#the-install-semioviscommand-script-says-the-app-was-not-found}

El script busca `/Applications/SemioVis.app`. Arrastra primero SemioVis desde
la imagen de disco a la carpeta Aplicaciones y luego vuelve a ejecutar el
script. Si guardas la aplicación en otro lugar, ejecuta `xattr -cr` sobre esa
ruta en Terminal.

### Windows muestra «Windows protegió tu PC» {#windows-shows-windows-protected-your-pc}

Es SmartScreen, que avisa de un instalador de un editor desconocido. Haz
clic en **Más información** y luego en **Ejecutar de todas formas**.

### SemioVis se queda mucho tiempo en «Iniciando SemioVis» {#semiovis-stays-on-starting-semiovis-for-a-long-time}

El primer inicio después de instalar o actualizar es más lento que los
siguientes. A los 20 segundos el mensaje cambia a *El primer inicio tarda
más mientras se inicializa el motor…*. Espera: los inicios posteriores
tardan unos segundos.

### SemioVis muestra «SemioVis no pudo iniciarse» {#semiovis-shows-semiovis-could-not-start}

El motor de análisis no respondió en 90 segundos, o no se pudo lanzar. La
pantalla indica el motivo y la carpeta de registros. Sal de SemioVis y
vuelve a abrirlo. Si falla de nuevo, mira el final de `backend.log` en la
carpeta de registros. En macOS, comprueba que quitaste el atributo de
cuarentena (consulta más arriba): el motor es un programa aparte dentro de
la aplicación y se bloquea de la misma manera.

## Añadir imágenes {#trouble-images}

### Se rechaza una imagen {#an-image-is-refused}

El mensaje junto a la tira de imágenes indica el motivo:

- *no es una imagen*, *El archivo no es una imagen legible* o *Formato de
  imagen no admitido*: SemioVis lee JPEG, PNG, WebP, TIFF y BMP. Formatos
  como HEIC (fotos de iPhone), GIF, SVG o PDF deben convertirse antes, por
  ejemplo a JPEG.
- *Archivo demasiado grande (máximo 50 MB)* o *Imagen demasiado grande
  (máximo 100 megapíxeles)*: reduce la imagen antes de añadirla. De todos
  modos, el análisis usa como máximo 1600 píxeles en el lado más largo.

### Añadí una carpeta y faltan algunos archivos {#i-added-a-folder-and-some-files-are-missing}

De una carpeta solo se añaden los archivos de imagen, subcarpetas incluidas;
el mensaje indica cuántos archivos más se omitieron. Los archivos de imagen
en un formato que SemioVis no puede leer, como HEIC, se rechazan uno a uno
con un motivo (consulta más arriba).

## Análisis {#trouble-analyses}

### El primer análisis tras el inicio tarda mucho {#the-first-analysis-after-starting-takes-a-long-time}

La ventana se abre antes de que los modelos de visión terminen de cargarse.
Los análisis iniciados en ese intervalo esperan a los modelos y luego se
ejecutan solos; mientras tanto, el Inspector muestra *Analizando la
metafunción …*. Los análisis posteriores tardan unos segundos cada uno.

### Un análisis ha fallado {#an-analysis-failed}

El Inspector muestra **El análisis ha fallado** con el motivo, y aparece un
punto rojo en la pestaña y en la miniatura. Haz clic en **Reintentar**. Dos
motivos habituales:

- *El análisis tardó demasiado y se detuvo.*: una solicitud se detiene a los
  dos minutos. Puede ocurrir en un ordenador lento mientras se analizan
  muchas imágenes; vuelve a intentarlo cuando la cola sea más corta.
- *El motor de análisis no responde.*: el motor se ha detenido. Guarda tu
  trabajo con **Guardar proyecto** si puedes y luego reinicia SemioVis.

### Los resultados muestran «Los ajustes han cambiado desde este análisis» {#results-show-settings-changed-since-this-analysis}

Cambiaste un ajuste del que depende el resultado (edición, dirección de
lectura, orientación de codificación, cuadrícula o método de prominencia), o
abriste un proyecto que los cambió. El resultado antiguo se queda en
pantalla hasta que se vuelve a calcular. Haz clic en **Actualizar** en el
Inspector, o abre la imagen desde la tira de imágenes o desde la tabla del
Corpus: los resultados desactualizados de una imagen se actualizan al
abrirla. Tus confirmaciones y cambios se conservan. Consulta [Ajustes de
análisis](#settings-analysis).

### No se detectó un participante, un rostro o un vector {#a-participant-a-face-or-a-vector-was-missed}

La detección es automática y puede pasar por alto participantes
(*participants*) pequeños, parcialmente ocultos o poco habituales. En la
pestaña Representacional, dibuja con el editor el participante o el vector
(*vector*) que falta; la estructura se recalcula a partir de tu dibujo. Un
rostro no detectado no se puede dibujar: fija el **Contacto** (*contact*) a
través de los rostros que sí se encontraron y anota la diferencia en tus
notas. Consulta [El editor](#editor).

### La etiqueta de la mirada es errónea aunque la persona me mira claramente {#the-gaze-label-is-wrong-although-the-person-clearly-looks-at-me}

La mirada se estima a partir de la orientación de la cabeza, no de los ojos.
Una cabeza girada hacia un lado con los ojos puestos en la cámara se lee
como *oferta* (*offer*). Cambia la **Mirada** de ese rostro. Consulta
[El significado interactivo](#interactive).

### Una fotografía de una pintura aparece etiquetada como «registro» {#a-photograph-of-a-painting-is-labelled-recording}

Como archivo, una pintura reproducida es una fotografía o un escaneo.
Cambia la **Tecnología de producción** (*production technology*) a *A mano*
(*hand*). Consulta [Materialidad](#materiality).

### La pestaña Materialidad o Texto me pide que vuelva a ejecutar el análisis {#the-materiality-or-text-tab-asks-me-to-run-the-analysis-again}

El resultado se calculó con una versión anterior de SemioVis, o procede de
un archivo de proyecto antiguo, que no medía la materialidad ni el texto
verbal. Vuelve a ejecutar el análisis composicional: **Regenerar** en la
tarjeta Interpretación de la pestaña Composicional lo hace siempre que no
hayas cambiado ninguna etiqueta composicional (en caso contrario, solo
reescribe el texto).

### Elegí la prominencia aprendida pero no cambió nada {#i-chose-learned-saliency-but-nothing-changed}

El modelo de prominencia aprendida (UNISAL) es opcional. Cuando no forma
parte de tu instalación, SemioVis usa en su lugar el residuo espectral, y la
pestaña **Composicional** lo indica bajo **Valor de la información por
zona**. **Modelos** muestra *Prominencia aprendida (opcional)* con un punto
gris cuando no está cargado.

## Texto verbal {#trouble-text}

### La pestaña Texto dice que no se encontró texto, pero lo hay {#the-text-tab-says-no-text-was-found-but-there-is-text}

El lector de texto funciona mejor con escritura latina impresa. La escritura
a mano, las letras curvas, estilizadas o decorativas y los cuerpos de letra
muy pequeños a menudo se pasan por alto o se leen mal, y unos pocos
caracteres aislados no cuentan como texto. Las cuatro etiquetas de posición
necesitan texto con el que trabajar, así que no se ofrecen para esa imagen;
aun así, puedes anotar el texto en **Contexto para el intérprete**. Consulta
[Texto e imagen](#text).

### El texto leído contiene errores {#the-text-that-was-read-contains-errors}

El texto se muestra solo como referencia; no se puede editar. Las líneas
leídas con poca confianza aparecen atenuadas. Revisa y corrige las
etiquetas (**Ideal–Real**, **Dado–Nuevo**, **Enmarcado entre texto e
imagen**, **Elemento más prominente**), no el texto.

### La pestaña Texto dice que el lector de texto no está instalado {#the-text-tab-says-the-text-reader-is-not-installed}

El modelo OCR viene con la aplicación. Si falta, la instalación está
incompleta: reinstala SemioVis. **Modelos** muestra si *Texto verbal (OCR)*
está cargado.

### No hay botón Sugerir para la relación imagen–texto {#there-is-no-suggest-button-for-the-imagetext-relation}

**Sugerir** necesita un modelo de lenguaje: el modelo local en marcha, o una
clave de nube en **Ajustes**, y un motor distinto de **Solo reglas**. Sin
ninguno de ellos, la tarjeta dice *Para obtener una sugerencia, instala el
modelo local (Modelos) o añade una clave de nube (Ajustes).* Siempre puedes
codificar la relación a mano.

## Texto de interpretación {#trouble-interpretation}

### La interpretación parece una lista de etiquetas {#the-interpretation-reads-like-a-list-of-labels}

Se escribió a partir de reglas. Eso ocurre cuando no hay ningún modelo de
lenguaje disponible, o cuando el motor elegido no respondió: SemioVis
recurre entonces a las reglas para que siempre haya un texto. Comprueba:

- el botón de estado de la cabecera: **Sin modelo local** significa que el
  modelo local no está instalado o no está en marcha. Descárgalo en
  **Modelos**;
- el **Motor** en **Ajustes**, y que la clave de un motor en la nube esté
  introducida y sea válida;
- tu conexión a internet, si usas un motor en la nube.

Luego haz clic en **Regenerar**. Una llamada fallida a un proveedor en la
nube queda registrada en `backend.log`.

### La nota dice que el motor elegido no respondió {#the-note-says-the-chosen-engine-did-not-answer}

El texto se escribió a partir de reglas porque el modelo de lenguaje que
elegiste no respondió. Comprueba los puntos anteriores y luego haz clic en
**Regenerar**.

### El texto no se reescribió después de cambiar una etiqueta {#the-text-was-not-rewritten-after-i-changed-a-label}

Los cambios en **Tecnología de producción**, **Superficie** y la relación
imagen–texto nunca reescriben el texto: no forman parte de él. Para las
demás etiquetas, si la tarjeta dice *No se pudo reescribir el texto tras
tus cambios.*, haz clic en **Regenerar**. Consulta [La interpretación sigue
tus cambios](#rewrite).

### La descarga del modelo local se detuvo o falló {#the-local-model-download-stopped-or-failed}

La descarga necesita conexión a internet y entre 2 y 4 GB de espacio libre
en disco. El error se muestra en **Modelos**; vuelve a hacer clic en
**Descargar**. **Cancelar** detiene una descarga en curso. Consulta
[Modelos](#models).

## Sesiones y archivos {#trouble-files}

### Salí de SemioVis y mis imágenes han desaparecido {#i-quit-semiovis-and-my-images-are-gone}

La sesión no se conserva al salir. Solo los archivos de proyecto conservan
las imágenes, los resultados y la revisión: guarda uno con **Guardar
proyecto** en la vista Corpus antes de cerrar. Consulta [Proyectos y
segundos codificadores](#projects).

### Al abrir un proyecto no se recuperó mi revisión de una imagen {#opening-a-project-did-not-bring-back-my-review-of-an-image}

Una imagen que ya está en la sesión no se vuelve a añadir, así que se
conserva la versión de la sesión, con su revisión actual. El mensaje bajo
**Abrir proyecto** enumera esas imágenes. Para obtener la versión del
proyecto, quita la imagen de la tira de imágenes y vuelve a abrir el
proyecto.

### Mis ajustes cambiaron después de abrir un proyecto {#my-settings-changed-after-opening-a-project}

Un proyecto trae consigo sus ajustes de análisis, para que sus resultados
sigan vigentes. El mensaje bajo **Abrir proyecto** enumera los ajustes
tomados de él. Si hace falta, restablécelos en **Ajustes**.

### ¿Dónde están mis informes y exportaciones? {#where-are-my-reports-and-exports}

En tu carpeta Descargas. Los informes llevan el nombre de la imagen
(`<image>_semiovis.pdf`, `.docx` o `.html`); las exportaciones, el de su
contenido y la fecha (`semiovis_corpus_<date>.csv`). Consulta
[Exportaciones](#exports) e [Informes](#reports).

### ¿Envía SemioVis mis imágenes a alguna parte? {#does-semiovis-send-my-images-anywhere}

No, salvo que uses un motor en la nube. Todo el análisis de imagen se
ejecuta en tu ordenador. Con un motor en la nube, la imagen, sus
características medidas y tu contexto se envían a ese proveedor para
escribir el texto de interpretación o sugerir la relación imagen–texto.
Consulta [Privacidad](#privacy).
