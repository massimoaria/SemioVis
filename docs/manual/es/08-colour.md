# Color {#colour}

La pestaña **Color** describe el color de la imagen mediante los *rasgos
distintivos* del color (*distinctive features of colour*) expuestos en
*Reading Images*, cap. 7, *Materiality and meaning* (2.ª ed., pp. 233–235;
3.ª ed., pp. 244–247). El libro no trata el color como una gramática
aparte: cada color es una mezcla de valores en varias escalas, y cada escala
tiene un potencial de significado que el contexto realiza. El encabezado de
la pestaña dice **Color · Cap. 5–7**, porque el color interviene también en
la modalidad (cap. 5) y en el enmarcado (cap. 6).

La pestaña la rellena el análisis composicional. No tiene etiqueta que
confirmar o cambiar ni texto de interpretación propio: es una descripción
para leer junto con las demás pestañas.

![La pestaña Color para un cartel saturado, con los colores dominantes y las escalas de los rasgos.](img/08-colour-tab.png)

## Qué muestra la pestaña {#colour-tab}

- **Paleta**: una franja con los colores dominantes, cada uno tan ancho como
  su proporción en la imagen.
- **Colores dominantes**: una fila por cada color de la paleta, con su
  código hexadecimal, una breve descripción en los términos del libro (por
  ejemplo, «claro, intenso, cálido, puro») y su proporción en la imagen.
- **Rasgos distintivos del color**: una escala por rasgo, de 0 a 1, con sus
  dos polos, su valor y una definición de una línea con la página.
- **Temperatura por zona**: cada zona de la cuadrícula como *cálido*
  (*warm*), *neutro* (*neutral*) o *frío* (*cool*), y una frase sobre
  cuántos pares de zonas une y separa el color (consulta
  [Enmarcado](#compositional-framing)).

## Los rasgos distintivos {#colour-features}

| Escala | Polos (de 0 a 1) | Qué mide SemioVis | Páginas |
|---|---|---|---|
| **Valor** (*value*) | de oscuro a claro | Luminosidad media | 2.ª ed., p. 233; 3.ª ed., p. 245 |
| **Saturación** (*saturation*) | de pálido, apagado a intenso | Saturación media | 2.ª ed., pp. 233–234; 3.ª ed., p. 245 |
| **Pureza** (*purity*) | de híbrido a puro | Cuánto se acercan los tonos a un tono con un nombre común único (rojo, naranja, amarillo, verde, azul, violeta, rosa); los grises se excluyen | 2.ª ed., p. 234; 3.ª ed., pp. 245–246 |
| **Modulación** (*modulation*) | de plano a modulado | Variación del color dentro de las regiones | 2.ª ed., p. 234; 3.ª ed., p. 246 |
| **Diferenciación** (*differentiation*) | de monocromo a paleta variada | Número de tonos distintos presentes | 2.ª ed., pp. 234–235; 3.ª ed., p. 247 |
| **Tono** (*hue*) | de azul, frío a rojo, cálido | Calidez de los tonos, del azul al rojo anaranjado | 2.ª ed., p. 235; 3.ª ed., p. 247 |
| **Transparencia** (*transparency*) | de opaco a transparente | No se mide | 3.ª ed., p. 246 |
| **Luminosidad** (*luminosity*) | de mate a luminoso | Proporción de píxeles muy claros y saturados, los colores que parecen brillar con luz propia | 3.ª ed., pp. 246–247 |

La transparencia y la luminosidad son rasgos de la 3.ª edición: la pestaña
solo los muestra cuando está seleccionada la 3.ª edición. La transparencia
aparece en la lista pero siempre vacía, porque en los píxeles un color
transparente no se distingue de uno pálido.

La pureza y el tono se calculan solo sobre los píxeles con color. En una
imagen en blanco y negro o casi gris muestran un guion y *ningún color que
medir*.

Todas las medidas, incluida la lista de tonos focales y la escala de
calidez, son decisiones de SemioVis: el libro define las escalas pero no
ofrece ningún modo de medirlas (detalles en [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Colour*).

> **Nota.** **Saturación**, **Diferenciación** y **Modulación** son las
> mismas cifras que los tres marcadores de color de la modalidad o validez
> en la pestaña **Interactiva**, así que las dos pestañas nunca se
> contradicen (consulta [Modalidad o validez](#interactive-modality)).

## Leer la pestaña {#colour-reading}

1. Empieza por la paleta y los colores dominantes: te dicen qué colores
   sostienen la imagen y en qué proporción.
2. Lee las escalas como un perfil. Un valor cercano al centro de una escala
   dice poco; es en los extremos donde es probable que se realice un
   potencial de significado (saturación intensa, paleta monocroma, color
   plano).
3. Relaciona el perfil con el contexto. Las definiciones bajo cada escala
   enuncian el potencial de significado; que se aplique o no depende del
   género, de la cultura y del resto de la imagen.
4. Mira **Temperatura por zona** junto con la pestaña **Composicional**: el
   color puede separar lo Dado (*Given*) de lo Nuevo (*New*), o rimar entre
   zonas y unirlas.

## Errores típicos {#colour-errors}

- **Iluminación y balance de blancos.** Una dominante cálida por luz de
  tungsteno o por una puesta de sol eleva la escala de tono por motivos
  fotográficos, no de diseño.
- **Compresión y ruido.** Los artefactos JPEG y el ruido del sensor elevan
  la modulación; un gráfico plano muy comprimido puede parecer modulado.
- **Bordes y fondos.** Un borde blanco o negro grande cuenta en todas las
  medidas. Recorta la imagen si el borde no forma parte de lo que analizas.
- **Cian y otros tonos mezclados.** El cian, el turquesa y tonos similares
  cuentan como híbridos en la escala de pureza, siguiendo el ejemplo de
  color mezclado del libro; un color corporativo de ese tipo no es
  «impuro» en ningún otro sentido.
- **La luminosidad no es lustre.** La medida detecta el color que brilla
  como una pantalla. Las superficies reflectantes (metal, brillo) no se
  detectan.
