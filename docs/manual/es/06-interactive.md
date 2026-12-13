# Significado interactive y validity {#interactive}

La pestaña **Interactive** codifica la relación que la imagen establece
entre las personas representadas y el espectador: el contact,
la social distance, el vertical angle y el horizontal angle
(*Reading Images*, cap. 4) y la modality, que la 3.ª edición
llama *validity* (cap. 5). El encabezado de la pestaña dice
**Interactive · Cap. 4–5**.

![La pestaña Interactive para la fotografía de tres personas conversando, con las capas Caras y mirada y Punto de fuga activadas.](img/06-interactive-tab.png)

## Qué muestra la pestaña {#interactive-tab}

- **Contact**: *Demand* u *Offer* en letra grande,
  seguido de cuántos rostros te miran («2 de 3 rostros te miran») o *ningún
  rostro*, y la definición con su página.
- **Rostros**: un bloque por rostro, empezando por el más grande. Cada uno
  comienza con una línea como «Rostro 1 · close-up shot · cabeza girada 12° ·
  parece feliz» (la expresión solo se muestra cuando el modelo de
  expresiones está bastante seguro), seguida de un campo **Mirada** para
  confirmar o cambiar. Al pasar el puntero por un bloque se resalta el
  rostro en la imagen.
- **Social distance (figura principal)**, **Vertical angle** y **Horizontal
  angle**, cada uno con **Confirmar** y **Cambiar…**. El vertical
  angle lleva su relación de power (*viewer power*, *equality*,
  *subject power*) y el horizontal angle, su grado de
  involvement (*involvement high*, *involvement low*).
- **Modality** (2.ª edición) o **Validity** (3.ª edición): una puntuación,
  un radar de ocho ejes con los marcadores y el menú **Coding
  orientation**.
- **Interpretación** y **Entre metafunctions**, como en las demás pestañas.

En la imagen, **Caras y mirada** contornea cada rostro, en azul continuo
para una demand y en gris discontinuo para una offer, con una ficha que
indica la mirada y el giro de la cabeza (por ejemplo, «Demand · 8°»), y
**Punto de fuga** marca el punto usado para el vertical angle, cuando se
ha encontrado uno (consulta [Capas](#layers)).

## Contact {#interactive-contact}

El contact se codifica **por rostro** y se resume para la imagen. Un rostro
es una *demand* cuando la cabeza mira al espectador, y una *offer* en caso
contrario (2.ª ed., p. 118 y pp. 119–120; 3.ª ed., p. 117 y pp. 118–119). El
contact de la imagen es el de la mayoría de los rostros: demand solo
cuando más de la mitad de los rostros son demands. Una imagen sin rostros
se muestra como offer.

El libro define la demand como una mirada que se encuentra con la del
espectador y no da ningún ángulo. SemioVis estima la orientación de la
cabeza, no la dirección de los ojos, y considera frontal un rostro dentro de
una tolerancia de giro e inclinación que es decisión de SemioVis (valores en
[el documento de reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Interactive meaning*).

Para revisar, define la **Mirada** de cada rostro. El titular **Contact**
sigue tus elecciones; no tiene botones propios.

## Social distance {#interactive-distance}

La social distance se lee a partir del *plano*, es decir, de cuánto cuerpo
de la figura principal muestra el encuadre (2.ª ed., pp. 124–129; 3.ª ed.,
pp. 123–129). La figura principal es la persona con el rostro más grande o,
si no hay rostros, la persona más grande. SemioVis encuentra la parte
visible más baja del cuerpo (cabeza, hombros, cintura, rodillas, tobillos)
a partir de los puntos clave de la postura y asigna una distancia a cada
plano:

| Plano | Distancia |
|---|---|
| extreme close-up | intimate |
| close-up, medium close | personal |
| medium, medium long | social |
| long | public |
| very long | very public |

Cuando la figura entera es visible, su altura en el encuadre distingue el
plano medium long, el long y el very long. Sin puntos clave
se usa la altura del recuadro de la persona; sin cuerpo, el tamaño del
rostro. La correspondencia entre planos y las cinco distancias del libro, y
los límites de altura, son decisiones de SemioVis.

El campo solo se muestra cuando la imagen contiene un rostro o una persona.
Revísalo con **Cambiar…**: las opciones son **Intimate**, **Personal**,
**Social**, **Public**, **Very public**.

## Vertical angle {#interactive-vertical}

El vertical angle realiza el power (2.ª ed., p. 140; 3.ª ed.,
pp. 138–140): el **High angle** da power al espectador, **Eye level**
expresa equality y el **Low angle** da power al participant.

SemioVis busca el punto en el que convergen las líneas casi verticales. Si
las líneas convergen por debajo de la imagen, la cámara miraba hacia abajo
(high angle); si convergen por encima, hacia arriba (low angle); un punto
muy lejano, o verticales paralelas, indican eye level. Los
contornos de las propias personas se excluyen. Cuando hay demasiado pocas
líneas verticales, se usa en su lugar la inclinación de los rostros
orientados hacia el espectador; sin ellos, el resultado es eye level.
El número de líneas necesario y la distancia que se considera
«lejana» son decisiones de SemioVis.

## Horizontal angle {#interactive-horizontal}

El horizontal angle realiza el involvement (2.ª ed., p. 136; 3.ª ed.,
pp. 133–138): **Frontal** para el involvement, **Oblique**
para el distanciamiento (*detachment*). SemioVis usa, por este
orden, el giro mediano de los rostros, la rotación del torso de la persona
principal (a partir de la relación entre la anchura de los hombros y la
longitud del torso) y, en escenas sin personas, la posición horizontal del
punto de fuga. Los límites entre frontal y oblique son decisiones de
SemioVis.

## Modality o validity {#interactive-modality}

La 3.ª edición rebautiza la modality como *validity*; la aplicación sigue la
edición que elegiste en [Ajustes](#edition). SemioVis mide los ocho
marcadores del libro (2.ª ed., pp. 160–161; 3.ª ed., pp. 156–158) en una
escala de 0 a 1. En el radar llevan estas etiquetas:

- **Saturation**, **Differentiation**, **Modulation** (los tres marcadores
  de color);
- **Contexto** (contextualization), **Detalle**
  (representation), **Depth**, **Illumination**,
  **Brightness**.

Los marcadores se muestran como un perfil, sin sumarse, porque pueden
moverse en direcciones opuestas en una misma imagen. El contorno azul
continuo es *esta imagen*; el contorno discontinuo marca, para cada
marcador, el valor más real según la coding orientation actual.

### Coding orientations {#interactive-coding}

Lo que cuenta como «real» depende de la coding orientation
(2.ª ed., pp. 165–166; 3.ª ed., pp. 159–165). Elígela
en el menú **Coding orientation**, al pie de la tarjeta, o en
Ajustes:

- **Naturalistic**: el criterio del realismo fotográfico; la
  puntuación es máxima cuando los marcadores están cerca de un nivel
  fotográfico típico.
- **Sensory**: más es más real (imágenes saturadas, profundas,
  ricamente moduladas, como en la publicidad de alimentos o perfumes).
- **Technological**: menos es más real (el aspecto reducido
  de un diagrama o un plano técnico).
- **Abstract**: la reducción del color, del contexto, del
  detalle y de la profundidad cuenta como más real (imágenes científicas y
  artísticas).

La **puntuación** se calcula para la orientación elegida. Las fórmulas y la
norma fotográfica son decisiones de SemioVis que siguen la forma de las
escalas del libro; no son valores del libro (consulta [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Modality /
validity*).

Cambiar la orientación marca como desactualizados los resultados
interactive de la imagen: el inspector muestra **Los ajustes han cambiado
desde este análisis.** con un botón **Actualizar**. La orientación es un
ajuste de análisis, así que se aplica a toda la sesión, no a una sola imagen
(consulta [Ajustes de análisis](#analysis-settings)).

> **Nota.** La puntuación de modality y la coding orientation no
> tienen botones **Confirmar** ni **Cambiar…**. Elige la orientación que se
> ajuste al contexto de la imagen; el perfil en sí es una medición, no una
> etiqueta.

![El radar de validity (modality): el perfil de esta imagen frente a la validity máxima para la coding orientation.](img/06-modality-radar.png)

## Errores típicos {#interactive-errors}

- **Ojos frente a cabeza.** Una cabeza girada tres cuartos con los ojos en
  el objetivo es una demand en el sentido del libro, pero puede codificarse
  como offer; una cabeza de frente con los ojos desviados puede
  codificarse como demand. Revisa cada rostro.
- **Rostros no detectados.** Los perfiles, los rostros muy pequeños, los
  rostros en sombra y los rostros dibujados a menudo no se detectan; el
  contact lo deciden entonces los rostros encontrados, o se fija en offer.
  La fiabilidad trata una imagen sin ningún rostro detectado como carente de
  etiqueta de contact (consulta [Fiabilidad](#reliability)).
- **Cuerpos recortados.** Una figura cortada por el borde del encuadre, u
  oculta tras una mesa, puede leerse como un plano más cercano de lo que es.
- **Varias personas.** La distancia se codifica solo para la figura
  principal. En escenas de grupo, decide en qué figura debe apoyarse la
  lectura.
- **Arquitectura y cámaras inclinadas.** Las verticales convergentes de los
  edificios son un buen indicio; una cámara girada o una escena sin
  verticales no lo son, y el recurso a la inclinación de los rostros es
  débil.
- **Orientación elegida por defecto.** La puntuación es relativa a la
  orientación. Un diagrama puntuado con la orientación naturalistic parece
  de baja modality por un motivo equivocado.
