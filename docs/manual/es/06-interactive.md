# Significado interactivo y validez {#interactive}

La pestaña **Interactiva** codifica la relación que la imagen establece
entre las personas representadas y el espectador: el contacto (*contact*),
la distancia social (*social distance*), el ángulo vertical y horizontal
(*Reading Images*, cap. 4) y la modalidad (*modality*), que la 3.ª edición
llama *validez* (*validity*) (cap. 5). El encabezado de la pestaña dice
**Interactiva · Cap. 4–5**.

![La pestaña Interactiva para la fotografía de tres personas conversando, con las capas Caras y mirada y Punto de fuga activadas.](img/06-interactive-tab.png)

## Qué muestra la pestaña {#interactive-tab}

- **Contacto**: *Demanda* (*demand*) u *Oferta* (*offer*) en letra grande,
  seguido de cuántos rostros te miran («2 de 3 rostros te miran») o *ningún
  rostro*, y la definición con su página.
- **Rostros**: un bloque por rostro, empezando por el más grande. Cada uno
  comienza con una línea como «Rostro 1 · primer plano · cabeza girada 12° ·
  parece feliz» (la expresión solo se muestra cuando el modelo de
  expresiones está bastante seguro), seguida de un campo **Mirada** para
  confirmar o cambiar. Al pasar el puntero por un bloque se resalta el
  rostro en la imagen.
- **Distancia social (figura principal)**, **Ángulo vertical** y **Ángulo
  horizontal**, cada uno con **Confirmar** y **Cambiar…**. El ángulo
  vertical lleva su relación de poder (*poder del espectador*, *igualdad*,
  *poder del participante representado*) y el ángulo horizontal, su grado de
  implicación (*involvement*: *implicación alta*, *implicación baja*).
- **Modalidad** (2.ª edición) o **Validez** (3.ª edición): una puntuación,
  un radar de ocho ejes con los marcadores y el menú **Orientación de
  codificación**.
- **Interpretación** y **Entre metafunciones**, como en las demás pestañas.

En la imagen, **Caras y mirada** contornea cada rostro, en azul continuo
para una demanda y en gris discontinuo para una oferta, con una ficha que
indica la mirada y el giro de la cabeza (por ejemplo, «Demanda · 8°»), y
**Punto de fuga** marca el punto usado para el ángulo vertical, cuando se
ha encontrado uno (consulta [Capas](#layers)).

## Contacto {#interactive-contact}

El contacto se codifica **por rostro** y se resume para la imagen. Un rostro
es una *demanda* cuando la cabeza mira al espectador, y una *oferta* en caso
contrario (2.ª ed., p. 118 y pp. 119–120; 3.ª ed., p. 117 y pp. 118–119). El
contacto de la imagen es el de la mayoría de los rostros: demanda solo
cuando más de la mitad de los rostros son demandas. Una imagen sin rostros
se muestra como oferta.

El libro define la demanda como una mirada que se encuentra con la del
espectador y no da ningún ángulo. SemioVis estima la orientación de la
cabeza, no la dirección de los ojos, y considera frontal un rostro dentro de
una tolerancia de giro e inclinación que es decisión de SemioVis (valores en
[el documento de reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Interactive meaning*).

Para revisar, define la **Mirada** de cada rostro. El titular **Contacto**
sigue tus elecciones; no tiene botones propios.

## Distancia social {#interactive-distance}

La distancia social se lee a partir del *plano*, es decir, de cuánto cuerpo
de la figura principal muestra el encuadre (2.ª ed., pp. 124–129; 3.ª ed.,
pp. 123–129). La figura principal es la persona con el rostro más grande o,
si no hay rostros, la persona más grande. SemioVis encuentra la parte
visible más baja del cuerpo (cabeza, hombros, cintura, rodillas, tobillos)
a partir de los puntos clave de la postura y asigna una distancia a cada
plano:

| Plano | Distancia |
|---|---|
| primerísimo primer plano (*extreme close-up*) | íntima (*intimate*) |
| primer plano (*close-up*), plano medio corto (*medium close*) | personal (*personal*) |
| plano medio (*medium*), plano americano (*medium long*) | social (*social*) |
| plano general (*long*) | pública (*public*) |
| gran plano general (*very long*) | muy pública (*very public*) |

Cuando la figura entera es visible, su altura en el encuadre distingue el
plano americano, el plano general y el gran plano general. Sin puntos clave
se usa la altura del recuadro de la persona; sin cuerpo, el tamaño del
rostro. La correspondencia entre planos y las cinco distancias del libro, y
los límites de altura, son decisiones de SemioVis.

El campo solo se muestra cuando la imagen contiene un rostro o una persona.
Revísalo con **Cambiar…**: las opciones son **Íntima**, **Personal**,
**Social**, **Pública**, **Muy pública**.

## Ángulo vertical {#interactive-vertical}

El ángulo vertical realiza el poder (*power*) (2.ª ed., p. 140; 3.ª ed.,
pp. 138–140): el **Ángulo alto** (*high angle*) da poder al espectador, **A
la altura de los ojos** (*eye level*) expresa igualdad y el **Ángulo bajo**
(*low angle*) da poder al participante.

SemioVis busca el punto en el que convergen las líneas casi verticales. Si
las líneas convergen por debajo de la imagen, la cámara miraba hacia abajo
(ángulo alto); si convergen por encima, hacia arriba (ángulo bajo); un punto
muy lejano, o verticales paralelas, indican la altura de los ojos. Los
contornos de las propias personas se excluyen. Cuando hay demasiado pocas
líneas verticales, se usa en su lugar la inclinación de los rostros
orientados hacia el espectador; sin ellos, el resultado es a la altura de
los ojos. El número de líneas necesario y la distancia que se considera
«lejana» son decisiones de SemioVis.

## Ángulo horizontal {#interactive-horizontal}

El ángulo horizontal realiza la implicación (2.ª ed., p. 136; 3.ª ed.,
pp. 133–138): **Frontal** (*frontal*) para la implicación, **Oblicuo**
(*oblique*) para el distanciamiento (*detachment*). SemioVis usa, por este
orden, el giro mediano de los rostros, la rotación del torso de la persona
principal (a partir de la relación entre la anchura de los hombros y la
longitud del torso) y, en escenas sin personas, la posición horizontal del
punto de fuga. Los límites entre frontal y oblicuo son decisiones de
SemioVis.

## Modalidad o validez {#interactive-modality}

La 3.ª edición rebautiza la modalidad como *validez*; la aplicación sigue la
edición que elegiste en [Ajustes](#edition). SemioVis mide los ocho
marcadores del libro (2.ª ed., pp. 160–161; 3.ª ed., pp. 156–158) en una
escala de 0 a 1. En el radar llevan estas etiquetas:

- **Saturación**, **Diferenciación**, **Modulación** (los tres marcadores
  de color);
- **Contexto** (contextualización, *contextualization*), **Detalle**
  (representación, *representation*), **Profundidad**, **Iluminación**,
  **Brillo**.

Los marcadores se muestran como un perfil, sin sumarse, porque pueden
moverse en direcciones opuestas en una misma imagen. El contorno azul
continuo es *esta imagen*; el contorno discontinuo marca, para cada
marcador, el valor más real según la orientación de codificación actual.

### Orientaciones de codificación {#interactive-coding}

Lo que cuenta como «real» depende de la orientación de codificación
(*coding orientation*) (2.ª ed., pp. 165–166; 3.ª ed., pp. 159–165). Elígela
en el menú **Orientación de codificación**, al pie de la tarjeta, o en
Ajustes:

- **Naturalista** (*naturalistic*): el criterio del realismo fotográfico; la
  puntuación es máxima cuando los marcadores están cerca de un nivel
  fotográfico típico.
- **Sensorial** (*sensory*): más es más real (imágenes saturadas, profundas,
  ricamente moduladas, como en la publicidad de alimentos o perfumes).
- **Tecnológico** (*technological*): menos es más real (el aspecto reducido
  de un diagrama o un plano técnico).
- **Abstracto** (*abstract*): la reducción del color, del contexto, del
  detalle y de la profundidad cuenta como más real (imágenes científicas y
  artísticas).

La **puntuación** se calcula para la orientación elegida. Las fórmulas y la
norma fotográfica son decisiones de SemioVis que siguen la forma de las
escalas del libro; no son valores del libro (consulta [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Modality /
validity*).

Cambiar la orientación marca como desactualizados los resultados
interactivos de la imagen: el inspector muestra **Los ajustes han cambiado
desde este análisis.** con un botón **Actualizar**. La orientación es un
ajuste de análisis, así que se aplica a toda la sesión, no a una sola imagen
(consulta [Ajustes de análisis](#analysis-settings)).

> **Nota.** La puntuación de modalidad y la orientación de codificación no
> tienen botones **Confirmar** ni **Cambiar…**. Elige la orientación que se
> ajuste al contexto de la imagen; el perfil en sí es una medición, no una
> etiqueta.

![El radar de validez (modalidad): el perfil de esta imagen frente a la validez máxima para la orientación de codificación.](img/06-modality-radar.png)

## Errores típicos {#interactive-errors}

- **Ojos frente a cabeza.** Una cabeza girada tres cuartos con los ojos en
  el objetivo es una demanda en el sentido del libro, pero puede codificarse
  como oferta; una cabeza de frente con los ojos desviados puede
  codificarse como demanda. Revisa cada rostro.
- **Rostros no detectados.** Los perfiles, los rostros muy pequeños, los
  rostros en sombra y los rostros dibujados a menudo no se detectan; el
  contacto lo deciden entonces los rostros encontrados, o se fija en oferta.
  La fiabilidad trata una imagen sin ningún rostro detectado como carente de
  etiqueta de contacto (consulta [Fiabilidad](#reliability)).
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
  orientación. Un diagrama puntuado con la orientación naturalista parece
  de baja modalidad por un motivo equivocado.
