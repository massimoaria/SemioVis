# Significado composicional {#compositional}

La pestaña **Composicional** codifica cómo se organizan los elementos de la
imagen en un todo: el valor de la información (*information value*), la
prominencia (*salience*), el enmarcado (*framing*) y el recorrido de lectura
(*reading path*) (*Reading Images*, cap. 6). El encabezado de la pestaña
dice **Composicional · Cap. 6**. El color, la materialidad y el texto verbal
se calculan en el mismo análisis y tienen sus propias pestañas (consulta
[Color](#colour), [Materialidad](#materiality), [Texto verbal e
imagen](#text)).

![La pestaña Composicional con las capas Cuadrícula semiótica, Recorrido de lectura y Mapa de prominencia activadas.](img/07-compositional-tab.png)

## Qué muestra la pestaña {#compositional-tab}

- **Composición**: la etiqueta principal, con **Confirmar** y **Cambiar…**.
- **Valor de la información por zona**: una celda por zona de la cuadrícula
  (3 × 3 o 2 × 2, según Ajustes), sombreada según la prominencia. Cada celda
  muestra su papel en la composición (*Dado*, *Nuevo*, *Ideal*, *Real*,
  *Centro*), su peso y *persona* cuando contiene una figura humana. Pasa el
  puntero por una celda, o llega a ella con el teclado, para resaltar la
  zona en la imagen.
- **Recorrido de lectura**: la forma del recorrido, con **Confirmar** y
  **Cambiar…**, y el número de puntos prominentes que visita.
- **Enmarcado**: dos barras, **Conexión** y **Desconexión**, y los recuentos
  que las sustentan: **Líneas de marco**, **Cortes de color**, **Espacio
  vacío**, **Rimas de color**, **Rimas de forma**, **Vectores
  transversales**.
- **Interpretación** y **Entre metafunciones**.

Las capas **Cuadrícula semiótica**, **Recorrido de lectura**, **Líneas de
marco** y **Mapa de prominencia** muestran las mismas evidencias en la
imagen; el control deslizante **Opacidad del mapa**, bajo la lista de capas,
regula con qué intensidad la cubre el mapa (consulta [Capas](#layers)).

## La prominencia y el mapa de prominencia {#compositional-salience}

Todo en esta pestaña parte de un *mapa de prominencia* (*saliency map*): una
estimación, para cada punto de la imagen, de con qué fuerza atrae la
mirada. El libro trata la prominencia como una cuestión de tamaño, nitidez,
contraste tonal y de color, posición en primer término y presencia de
personas (2.ª ed., p. 202; 3.ª ed., p. 211). Un modelo de prominencia
aproxima todo eso, no la lectura de un espectador concreto.

Elige el método en **Prominencia**, en [Ajustes](#settings):

- **Residuo espectral** (predeterminado): un método rápido que marca lo que
  sobresale de la textura regular de la imagen.
- **Itti–Koch**: el modelo clásico, construido a partir del contraste de
  color, intensidad y orientación.
- **Aprendida (UNISAL, seguimiento ocular; modelo opcional)**: una red
  neuronal entrenada con datos de seguimiento ocular. Es opcional; la vista
  **Modelos** indica si está cargada.

> **Nota.** Si eliges el método aprendido y UNISAL no está instalado, el
> análisis usa el residuo espectral y la tarjeta **Valor de la información
> por zona** lo indica: *El modelo de prominencia aprendido no está
> instalado: se ha usado el residuo espectral.* La línea **Prominencia
> aprendida (opcional)** de **Modelos** indica si está cargado.

Para cada zona, SemioVis calcula además un *peso visual* que suma a la
prominencia media la densidad de bordes, el contraste tonal y la nitidez, y
registra los demás factores que nombra el libro (contraste de color,
proporción de primer término según el mapa de profundidad, número de
objetos, figuras humanas). Los pesos son decisión de SemioVis. Las celdas de
**Valor de la información por zona** muestran este peso.

## Valor de la información {#compositional-information-value}

La etiqueta **Composición** decide primero si la imagen es *centrada*
(*centred*) o *polarizada* (*polarized*; en la 3.ª edición, *oposicional*,
*oppositional*) y después su subtipo. Reglas completas: [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Compositional meaning*.

### Composiciones centradas {#compositional-centred}

La imagen es centrada cuando la zona central concentra claramente más
prominencia que la periferia, o cuando se encuentra un tríptico (2.ª ed.,
pp. 194–196; 3.ª ed., pp. 198–202). Subtipos:

- **Centrada · centro–margen** (*centre–margin*): un Centro (*Centre*)
  contiene el núcleo de la información y los Márgenes (*Margins*) dependen
  de él (2.ª ed., pp. 194–196; 3.ª ed., pp. 198–202).
- **Centrada · tríptico** (*triptych*): un Mediador (*Mediator*) en el
  centro tiende un puente entre dos elementos laterales (2.ª ed.,
  pp. 198–200; 3.ª ed., pp. 202–204). SemioVis lo detecta como tres bandas
  prominentes con dos valles entre ellas, o como dos largas líneas de marco
  que dividen tres paneles, en horizontal o en vertical.
- **Centrada · circular** (*circular*): elementos dispuestos alrededor del
  Centro por todos los lados, detectada cuando todas las zonas del margen
  están ocupadas de forma uniforme (2.ª ed., p. 209). La 3.ª edición ya no
  cuenta la circular como un tipo de composición, sino solo como una forma
  del recorrido de lectura (3.ª ed., p. 215). Con la 3.ª edición
  seleccionada, una disposición circular se presenta como centro–margen, y
  el menú muestra la opción como *Centrada · circular (2.ª ed.)*.

### Composiciones polarizadas (oposicionales) {#compositional-polarized}

En los demás casos, la imagen es polarizada, en uno o en ambos ejes:

- **Dado–Nuevo** (*Given–New*): a la izquierda está lo Dado, el punto de
  partida conocido; a la derecha, lo Nuevo, el mensaje (2.ª ed., p. 181;
  3.ª ed., pp. 185–190).
- **Ideal–Real** (*Ideal–Real*): arriba está lo Ideal, la promesa
  generalizada; abajo, lo Real, concreto y práctico (2.ª ed., pp. 186–187;
  3.ª ed., pp. 190–198).
- **Dado–Nuevo y Ideal–Real**: ambos ejes actúan a la vez (2.ª ed., p. 197;
  3.ª ed., pp. 202–203).

Un eje está presente cuando la prominencia se sitúa en un tercio exterior y
no en el centro, o cuando un lado pesa claramente más que el otro. Las
proporciones son decisiones de SemioVis.

### Lectura de derecha a izquierda {#compositional-rtl}

Para las culturas que leen de derecha a izquierda, el libro señala que lo
Dado y lo Nuevo intercambian sus lados (2.ª ed., p. 181). Ajusta
**Dirección de lectura** en **De derecha a izquierda (árabe, hebreo)** en
Ajustes. Las etiquetas de zona colocan entonces lo Nuevo a la izquierda y
lo Dado a la derecha, el recorrido de lectura lineal hacia delante pasa a ir
de derecha a izquierda, y la etiqueta Dado–Nuevo entre texto e imagen de la
pestaña **Texto** también se invierte. Como cualquier ajuste de análisis, un
cambio marca los resultados como desactualizados.

## Recorrido de lectura {#compositional-path}

El recorrido de lectura (2.ª ed., pp. 204–208; 3.ª ed., pp. 211–215) se
predice a partir del mapa de prominencia: hasta diez picos de prominencia,
alejados del borde, visitados del más al menos prominente. La capa
**Recorrido de lectura** dibuja el recorrido y numera los nueve primeros
puntos.

SemioVis da nombre a su forma:

- **izquierda → derecha**, **derecha → izquierda**, **arriba → abajo**: la
  mayoría de los pasos mantienen una dirección;
- **patrón en Z**: el recorrido desciende mientras va y viene al menos dos
  veces;
- **circular**: el recorrido termina cerca de donde empezó;
- **irregular**: ninguno de los anteriores.

El menú de **Cambiar…** ofrece también **Espiral (definido por ti; no
detectado)**: SemioVis nunca la asigna; está ahí para el analista. Las
proporciones usadas para considerar un recorrido lineal o circular son
decisiones de SemioVis.

## Enmarcado {#compositional-framing}

El enmarcado es el grado en que los elementos están desconectados o
conectados (2.ª ed., pp. 203–204; 3.ª ed., pp. 204–210). SemioVis cuenta:

- medios de **desconexión**: **Líneas de marco** largas, regiones de
  **Espacio vacío** y **Cortes de color** (diferencias de color marcadas
  entre zonas vecinas);
- medios de **conexión**: **Rimas de color** (color similar en distintas
  zonas), **Rimas de forma** (contornos similares en zonas distintas) y
  **Vectores transversales** a las zonas.

Las dos barras resumen estos recuentos en una puntuación de conexión y otra
de desconexión, de 0 a 1. El enmarcado no tiene etiqueta que confirmar: lee
las dos puntuaciones junto con la capa **Líneas de marco**.

![La tarjeta Enmarcado junto a la imagen, con la capa Líneas de marco activada.](img/07-framing.png)

## Revisar la pestaña {#compositional-review}

1. Activa **Mapa de prominencia** y comprueba si las zonas calientes
   coinciden con lo que atrae tu mirada. Si no es así, prueba otro método de
   prominencia antes de revisar las etiquetas.
2. Revisa **Composición**. Usa **Cambiar…** para elegir cualquiera de las
   seis opciones; la interpretación se reescribe según tu elección. Las
   celdas de las zonas conservan las etiquetas del análisis automático.
3. Activa **Recorrido de lectura** y revisa su forma de la misma manera.

## Errores típicos {#compositional-errors}

- **La prominencia no es atención.** Un modelo de prominencia reacciona al
  contraste y a la textura. Un cielo luminoso, un fondo estampado o un borde
  blanco pueden pesar más que la figura que un espectador mira primero. Los
  rostros y el texto atraen la mirada más de lo que predicen estos modelos.
- **Centrada por defecto.** Un único sujeto en el centro de un fondo liso es
  centro–margen según la regla, aunque se lea como un retrato simbólico sin
  márgenes dignos de ese nombre.
- **Ejes por desequilibrio.** Basta un lado pesado para que haya un eje
  Dado–Nuevo. Comprueba que los dos lados sean elementos separados, y no una
  sola figura descentrada.
- **Trípticos a partir de marcos.** Dos líneas verticales largas (marcos de
  puertas, columnas) pueden producir un tríptico. Comprueba si hay tres
  unidades de información.
- **El tamaño de la cuadrícula importa.** La decisión entre centrada y
  polarizada no depende de la cuadrícula, pero la cuadrícula de 2 × 2 no
  tiene celda central: sus zonas llevan las etiquetas Dado/Nuevo e
  Ideal/Real incluso en una imagen centrada, y con ella nunca se detecta la
  circular. Usa la de 3 × 3 para las composiciones centradas.
- **Orden del recorrido de lectura.** La numeración sigue la prominencia, no
  la secuencia que seguiría un lector en una maqueta con texto; tómala como
  una predicción.
