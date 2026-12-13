# Colour {#colour}

La pestaña **Colour** describe el color de la imagen mediante los *rasgos
distintivos* del color expuestos en
*Reading Images*, cap. 7, *Materiality and meaning* (2.ª ed., pp. 233–235;
3.ª ed., pp. 244–247). El libro no trata el color como una gramática
aparte: cada color es una mezcla de valores en varias escalas, y cada escala
tiene un potencial de significado que el contexto realiza. El encabezado de
la pestaña dice **Colour · Cap. 5–7**, porque el color interviene también en
la modality (cap. 5) y en el framing (cap. 6).

La pestaña la rellena el análisis compositional. No tiene etiqueta que
confirmar o cambiar ni texto de interpretación propio: es una descripción
para leer junto con las demás pestañas.

![La pestaña Colour para un cartel saturado, con los colores dominantes y las escalas de los rasgos.](img/08-colour-tab.png)

## Qué muestra la pestaña {#colour-tab}

- **Paleta**: una franja con los colores dominantes, cada uno tan ancho como
  su proporción en la imagen.
- **Colores dominantes**: una fila por cada color de la paleta, con su
  código hexadecimal, una breve descripción en los términos del libro (por
  ejemplo, «claro, intenso, warm, puro») y su proporción en la imagen.
- **Rasgos distintivos del color**: una escala por rasgo, de 0 a 1, con sus
  dos polos, su valor y una definición de una línea con la página.
- **Temperatura por zona**: cada zona de la cuadrícula como *warm*,
  *neutral* o *cool*, y una frase sobre
  cuántos pares de zonas une y separa el color (consulta
  [Framing](#compositional-framing)).

## Los rasgos distintivos {#colour-features}

| Escala | Polos (de 0 a 1) | Qué mide SemioVis | Páginas |
|---|---|---|---|
| **Value** | de oscuro a claro | Luminosidad media | 2.ª ed., p. 233; 3.ª ed., p. 245 |
| **Saturation** | de pálido, apagado a intenso | Saturación media | 2.ª ed., pp. 233–234; 3.ª ed., p. 245 |
| **Purity** | de híbrido a puro | Cuánto se acercan los tonos a un tono con un nombre común único (rojo, naranja, amarillo, verde, azul, violeta, rosa); los grises se excluyen | 2.ª ed., p. 234; 3.ª ed., pp. 245–246 |
| **Modulation** | de plano a modulado | Variación del color dentro de las regiones | 2.ª ed., p. 234; 3.ª ed., p. 246 |
| **Differentiation** | de monocromo a paleta variada | Número de tonos distintos presentes | 2.ª ed., pp. 234–235; 3.ª ed., p. 247 |
| **Hue** | de azul, cool a rojo, warm | Calidez de los tonos, del azul al rojo anaranjado | 2.ª ed., p. 235; 3.ª ed., p. 247 |
| **Transparency** | de opaco a transparente | No se mide | 3.ª ed., p. 246 |
| **Luminosity** | de mate a luminoso | Proporción de píxeles muy claros y saturados, los colores que parecen brillar con luz propia | 3.ª ed., pp. 246–247 |

La transparency y la luminosity son rasgos de la 3.ª edición: la pestaña
solo los muestra cuando está seleccionada la 3.ª edición. La transparency
aparece en la lista pero siempre vacía, porque en los píxeles un color
transparente no se distingue de uno pálido.

La purity y el hue se calculan solo sobre los píxeles con color. En una
imagen en blanco y negro o casi gris muestran un guion y *ningún color que
medir*.

Todas las medidas, incluida la lista de tonos focales y la escala de
calidez, son decisiones de SemioVis: el libro define las escalas pero no
ofrece ningún modo de medirlas (detalles en [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Colour*).

> **Nota.** **Saturation**, **Differentiation** y **Modulation** son las
> mismas cifras que los tres marcadores de color de la modality o validity
> en la pestaña **Interactive**, así que las dos pestañas nunca se
> contradicen (consulta [Modality o validity](#interactive-modality)).

## Leer la pestaña {#colour-reading}

1. Empieza por la paleta y los colores dominantes: te dicen qué colores
   sostienen la imagen y en qué proporción.
2. Lee las escalas como un perfil. Un valor cercano al centro de una escala
   dice poco; es en los extremos donde es probable que se realice un
   potencial de significado (saturation intensa, paleta monocroma, color
   plano).
3. Relaciona el perfil con el contexto. Las definiciones bajo cada escala
   enuncian el potencial de significado; que se aplique o no depende del
   género, de la cultura y del resto de la imagen.
4. Mira **Temperatura por zona** junto con la pestaña **Compositional**: el
   color puede separar el Given del New, o rimar entre
   zonas y unirlas.

## Errores típicos {#colour-errors}

- **Iluminación y balance de blancos.** Una dominante cálida por luz de
  tungsteno o por una puesta de sol eleva la escala de hue por motivos
  fotográficos, no de diseño.
- **Compresión y ruido.** Los artefactos JPEG y el ruido del sensor elevan
  la modulation; un gráfico plano muy comprimido puede parecer modulado.
- **Bordes y fondos.** Un borde blanco o negro grande cuenta en todas las
  medidas. Recorta la imagen si el borde no forma parte de lo que analizas.
- **Cian y otros tonos mezclados.** El cian, el turquesa y tonos similares
  cuentan como híbridos en la escala de purity, siguiendo el ejemplo de
  color mezclado del libro; un color corporativo de ese tipo no es
  «impuro» en ningún otro sentido.
- **La luminosity no es lustre.** La medida detecta el color que brilla
  como una pantalla. Las superficies reflectantes (metal, brillo) no se
  detectan.
