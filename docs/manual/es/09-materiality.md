# Materialidad {#materiality}

La pestaña **Materialidad** registra cómo se produjo la imagen y sobre qué
superficie se realiza o se contempla (*Reading Images*, cap. 7, *Materiality
and meaning*). El encabezado de la pestaña dice **Materialidad · Cap. 7**.
La rellena el análisis composicional y no tiene texto de interpretación
propio.

![La pestaña Materialidad para la reproducción de un cuadro, con la lista de indicios y el menú Superficie.](img/09-materiality-tab.png)

## Qué muestra la pestaña {#materiality-tab}

- **Tecnología de producción** (*production technology*): la clase
  sugerida, con **Confirmar** y **Cambiar…** y la página en la edición
  elegida.
- **Lo que muestra el archivo**: los indicios que han llevado a la
  sugerencia, en frases sencillas, y una barra por tecnología que muestra su
  parte de las evidencias.
- **Superficie** (*surface*): un menú que defines tú.

## Tecnología de producción {#materiality-technology}

El libro distingue tres clases de tecnología de producción (2.ª ed.,
pp. 217–218; 3.ª ed., pp. 227–228):

- **A mano** (*hand*): hecha con la mano mediante herramientas manuales
  (pincel, lápiz, cincel, pluma);
- **Registro** (*recording*): registrada por un dispositivo más o menos
  automatizado (fotografía, cine);
- **Síntesis** (*synthesizing*): sintetizada digitalmente modelando lo que
  se muestra (gráficos digitales, renderizado, imágenes generadas).

Un archivo no puede decir cómo se hizo su imagen, así que SemioVis solo
*sugiere* una clase, a partir de indicios como:

- datos de cámara en el archivo (marca, modelo o exposición), un indicio
  fuerte de registro;
- un programa de edición, dibujo o generación de imágenes mencionado en el
  archivo, un indicio de síntesis;
- líneas densas sobre un fondo liso, como en un dibujo, un grabado o una
  estampa (a mano);
- grandes superficies de color perfectamente plano y pocos colores
  distintos (síntesis);
- un grano fino y uniforme, como el de un sensor de cámara o un escáner
  (registro).

Cuando no se aplica ningún indicio, se supone registro como caso más
frecuente, y la lista de indicios lo indica. Los indicios y sus pesos son
decisiones de SemioVis (consulta [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Materiality*).

El estado junto a la etiqueta indica la solidez de las evidencias:
*Sugerida, indicios bastante claros* o *Sugerida, indicios débiles*. Después
de cambiarla, la original se muestra como *Etiqueta sugerida*.

### El cuadro que es una fotografía {#materiality-reproductions}

El libro subraya que las fronteras no son nítidas: las fotografías se
retocan y los cuadros nos llegan como fotografías. Un cuadro reproducido es,
como archivo, una fotografía o un escaneado, así que SemioVis lo lee como
registro. Siempre que se sugiere registro sin datos de cámara, la lista de
indicios añade un recordatorio para confirmarlo. Si lo que se hizo es un
cuadro o un dibujo, ajusta la tecnología en **A mano**.

## Superficie {#materiality-surface}

La superficie es donde la imagen se realiza o se contempla: una pared o una
pantalla favorecen la contemplación pública; una página, la privada (3.ª
ed., p. 230). El archivo no puede saberlo, así que SemioVis nunca la
asigna. Elige entre **Papel**, **Lienzo**, **Pared**, **Pantalla**, **Valla
publicitaria**, **Envase**, **Tejido** u **Otra**, o déjala en **Sin
definir**. El libro no fija una lista de superficies; esta es de SemioVis.

La superficie se guarda con el proyecto, aparece en el informe y en las
exportaciones, y es uno de los campos que se comparan en
[Fiabilidad](#reliability), donde solo la codifican los analistas.

## Revisar la pestaña {#materiality-review}

1. Lee **Lo que muestra el archivo**. Una sugerencia respaldada solo por
   «ningún indicio claro» es una conjetura.
2. Usa lo que sabes sobre el origen de la imagen: dónde se publicó, quién la
   hizo. Escríbelo también en **Contexto para el intérprete** (consulta
   [Contexto](#context)).
3. Usa **Confirmar** o **Cambiar…** en la tecnología y después define la
   **Superficie**.

## Errores típicos {#materiality-errors}

- **Metadatos eliminados.** Las imágenes descargadas de la web o de las
  redes sociales suelen perder sus datos de cámara. Una fotografía se apoya
  entonces en indicios débiles, como el grano.
- **Etiquetas de software.** Un programa de edición mencionado en el
  archivo apunta a síntesis aunque solo haya recortado o redimensionado una
  fotografía.
- **Escaneados de estampas y dibujos.** El grano del escáner puede pesar más
  que el trazo y sugerir registro.
- **Fotografías digitales lisas.** Una reducción de ruido o una compresión
  fuertes eliminan el grano, y las grandes superficies planas (cielo, fondo
  de estudio) pueden sugerir síntesis.
- **Imágenes generadas.** Las imágenes hechas con modelos generativos suelen
  parecer fotográficas y no llevan ninguna etiqueta; pueden sugerirse como
  registro.
