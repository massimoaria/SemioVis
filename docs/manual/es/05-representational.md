# Significado representacional {#representational}

La pestaña **Representacional** del inspector codifica lo que la imagen
muestra como algo que ocurre o como algo que es: quiénes son los
participantes (*participants*), si hay vectores (*vectors*) que los unen y,
por tanto, si la imagen es una estructura *narrativa* (*narrative*) o
*conceptual* (*Reading Images*, cap. 2–3). El encabezado de
la pestaña dice **Representacional · Cap. 2–3**.

![La pestaña Representacional con una imagen transaccional y las capas Participantes y Vectores de proceso activadas.](img/05-representational-tab.png)

## Qué muestra la pestaña {#representational-tab}

De arriba abajo:

- **Estructura**: la etiqueta principal, por ejemplo *Narrativo ·
  transaccional* o *Conceptual · analítico*, con una definición de una línea
  y su página en la edición elegida. Debajo están los botones **Confirmar** y
  **Cambiar…** (consulta [Confirmar y cambiar una
  etiqueta](#confirm-change)).
- Una línea que te invita a dibujar lo que la máquina no detectó, con un
  enlace **Empezar** que selecciona la herramienta de participante o, una
  vez que has editado la representación, un recuadro **Editado por ti**
  (consulta [Editar la representación](#representational-editing)).
- **Participantes**: todos los participantes detectados o dibujados,
  primero personas y animales, luego objetos, cada grupo ordenado por
  confianza. Cada fila muestra la etiqueta, la confianza de detección (o
  *añadido por ti*), los roles como pequeñas fichas, un lápiz para editarlo
  y una papelera para eliminarlo. Al pasar el puntero por una fila se
  resalta su recuadro en la imagen.
- **Vectores**: los *vectores de proceso* (*process vectors*), cada uno
  como *Acción*, *Línea de la mirada* o *Línea entre participantes*, seguido
  de *(dibujado por ti)* si lo dibujaste tú, y los dos participantes que une (*nadie*
  cuando un extremo queda libre). Debajo de la lista: **Otras líneas
  diagonales** (líneas que no unen a nadie y no intervienen en la
  clasificación) y **Dirección dominante**.
- **Interpretación**: el texto de esta metafunción (consulta [Texto de
  interpretación y modelos](#interpretation)).
- **Entre metafunciones**: una línea para la estructura, el contacto, la
  distancia, el ángulo, la composición y el recorrido de lectura. Haz clic
  en una línea para abrir su pestaña.

En la imagen, las capas **Participantes**, **Vectores de proceso** y
**Líneas diagonales** muestran las mismas evidencias (consulta
[Capas](#layers)).

## Cómo llega SemioVis a la etiqueta {#representational-rules}

Las reglas completas, con todos los umbrales, están en [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md)
(*Representational meaning*). En líneas generales:

**Participantes.** Un detector de objetos encuentra personas, animales y
objetos (80 clases cotidianas). Cada recuadro se convierte en un
participante. Los rostros y los cuerpos se asocian a los recuadros de
persona que los contienen.

**Vectores.** SemioVis construye tres tipos:

- una *acción*, a partir de un brazo extendido, detectado mediante los
  puntos clave del cuerpo;
- una *línea de la mirada* (*eyeline*), a partir de un rostro girado
  respecto al espectador, en la dirección de la cabeza;
- una *línea*, a partir de un borde diagonal marcado de la imagen. Las
  líneas horizontales y verticales se descartan, porque suelen pertenecer al
  escenario.

Un brazo o una línea de la mirada *alcanza* a un participante cuando su
rayo choca con otro recuadro. Una línea solo cuenta cuando tiende un puente
entre dos recuadros, al menos uno de ellos una persona o un animal. Solo los
vectores que parten de un participante o lo alcanzan son **vectores de
proceso**; el libro exige un vector que una a los participantes para que
haya una narración (2.ª ed., p. 59; 3.ª ed., cap. 2).

Las **estructuras narrativas** se comprueban en este orden, y gana la
primera que se cumple:

| Etiqueta | Qué busca SemioVis | Páginas |
|---|---|---|
| Bidireccional (*bidirectional*) | Dos participantes unidos por vectores en ambas direcciones | 2.ª ed., p. 66; 3.ª ed., pp. 61–62 |
| Transaccional (*transactional*) | Un vector de acción de un Actor (*Actor*) alcanza una Meta (*Goal*) | 2.ª ed., pp. 64–66; 3.ª ed., pp. 60–61 |
| De reacción (*reactional*) | Una línea de la mirada de un Reactor (*Reacter*) alcanza un Fenómeno (*Phenomenon*) | 2.ª ed., p. 67; 3.ª ed., pp. 62–63 |
| Acontecimiento (*event*) | Un vector de acción alcanza una Meta pero no parte de ningún participante | 2.ª ed., p. 64; 3.ª ed., p. 60 |
| No transaccional (*non-transactional*) | Los participantes emiten brazos o líneas de la mirada que no alcanzan a nadie | 2.ª ed., p. 63; 3.ª ed., p. 59 |

Las **estructuras conceptuales** se usan cuando no existe ningún vector de
proceso, y se comprueban en este orden:

| Etiqueta | Qué busca SemioVis | Páginas |
|---|---|---|
| Clasificatorio (*classificational*) | Tres o más participantes del mismo tipo y tamaño similar alineados en una fila o columna, o cinco o más del mismo tipo | 2.ª ed., p. 79; 3.ª ed., pp. 76–80 |
| Analítico (*analytical*) | Un participante cuyo recuadro contiene al menos dos más pequeños: el Portador (*Carrier*) y sus Atributos posesivos (*Possessive Attributes*) | 2.ª ed., p. 87; 3.ª ed., p. 83 |
| Simbólico (*symbolic*) | En los demás casos; el participante más grande se toma como Portador | 2.ª ed., p. 105; 3.ª ed., p. 102 |

Los umbrales de tamaño, ángulo y distancia en que se basan estas pruebas son
decisiones de SemioVis: el libro no da cifras.

**Roles.** Actor y Meta proceden de los vectores de acción; Reactor y
Fenómeno, de las líneas de la mirada; Portador y Atributo posesivo, de la
prueba analítica; y solo Portador, de la simbólica. En una imagen no
transaccional, el emisor es Actor (brazo) o Reactor (línea de la mirada).

### Procesos que solo tú puedes asignar {#representational-analyst-only}

Hay tres procesos narrativos que nunca se asignan automáticamente, porque
dependen de cosas que los detectores no ven:

- **mental** (*mental*): un globo de pensamiento une a un Experimentador
  (*Senser*) con un pensamiento (2.ª ed., p. 68; 3.ª ed., pp. 63–64);
- **verbal** (*verbal*; 2.ª edición) o **de habla** (*speech*; 3.ª
  edición): un globo de diálogo une a un Hablante (*Sayer*) con un enunciado
  (*utterance*) (2.ª ed., p. 68; 3.ª ed., pp. 63–64);
- **de conversión** (*conversion*): una cadena en la que un participante es
  Meta de una acción y Actor de la siguiente (2.ª ed., pp. 68–70; 3.ª ed.,
  pp. 64–65).

Elígelos con **Cambiar…** en el campo **Estructura**. El rol **Atributo
simbólico** (*Symbolic Attribute*) también se asigna solo a mano.

> **Nota.** Con la 3.ª edición seleccionada, el menú dice *Narrativo · de
> habla*; con la 2.ª, *Narrativo · verbal*. El código guardado es el mismo,
> así que los proyectos y las exportaciones siguen siendo comparables entre
> ediciones.

## Revisar la etiqueta {#representational-review}

Hay dos formas de corregir esta pestaña, y hacen cosas distintas.

1. **Cambiar solo la etiqueta.** Usa **Cambiar…** en **Estructura** y elige
   otro valor. Los participantes y los vectores se quedan como están; la
   etiqueta muestra *Modificado por ti* y el valor automático se conserva
   debajo. La interpretación se reescribe según tu elección.
2. **Corregir las evidencias.** Añade, elimina o redefine participantes y
   vectores (ver más abajo). SemioVis recalcula entonces la estructura y los
   roles a partir de tu versión, con las mismas reglas que el análisis
   automático.

Usa la primera cuando las evidencias son correctas pero la lectura es otra
(por ejemplo, un proceso mental); usa la segunda cuando la máquina no
detectó o se inventó un participante o un vector.

### Editar la representación {#representational-editing}

Las herramientas de dibujo de la parte superior izquierda de la imagen
(**Participante**, **Acción**, **Mirada**, y **Observar** para volver a
desplazar la imagen) se describen en [El editor
representacional](#editor). En el inspector también puedes:

- hacer clic en el lápiz junto a un participante para cambiarle el nombre,
  definir su tipo (**Persona**, **Animal**, **Objeto**) y activar o
  desactivar sus roles: **Actor**, **Meta**, **Reactor**, **Fenómeno**,
  **Portador**, **Atributo posesivo**, **Atributo simbólico**. La leyenda
  indica si los roles son *(según los vectores)* o *(definidos por ti)*;
  **Volver a los roles según los vectores** deshace tu elección;
- hacer clic en la papelera junto a un participante o un vector para
  eliminarlo.

Cada edición inicia un nuevo cálculo. El recuadro **Editado por ti** resume
lo que cambiaste (por ejemplo, «1 participante añadido, 1 vector dibujado»)
e indica *Recalculando la estructura…* mientras trabaja. El campo
**Estructura** muestra entonces el estado *Según tus cambios*.
**Descartar** vuelve a los participantes y vectores automáticos.

Los roles que asignas a mano se conservan cuando se recalcula la
estructura.

![El editor de participantes abierto en una fila: nombre, tipo y fichas de roles.](img/05-participant-editor.png)

## Errores típicos {#representational-errors}

- **Participantes no detectados.** Los objetos pequeños, parcialmente
  ocultos o poco comunes (logotipos, figuras dibujadas, productos fuera de
  las 80 clases) a menudo no se detectan. Una lectura analítica o simbólica
  puede entonces apoyarse en un Portador equivocado. Dibuja el participante.
- **Vectores de línea espurios.** Un borde diagonal (una mesa, una
  carretera, una sombra) que por casualidad une una persona y un objeto
  puede producir una etiqueta transaccional. Revisa la lista **Vectores**:
  si una *Línea entre participantes* no es una acción, elimínala.
- **Líneas de la mirada a partir de la cabeza.** La línea de la mirada sigue
  la cabeza, no los ojos. Una persona que mira de reojo con la cabeza de
  frente no produce línea de la mirada; una cabeza girada con los ojos
  puestos en el objetivo sí la produce. Dibuja o elimina líneas de la mirada
  según haga falta.
- **Brazos que señalan por accidente.** Un brazo extendido que se apoya en
  algo, o levantado en un gesto dirigido a nadie, puede leerse como una
  acción o como un vector no transaccional.
- **Retratos de grupo.** Cinco o más personas de tamaño similar se toman
  como clasificatorias aunque interactúen. Mira los vectores antes de
  confirmar.
- **Globos y pies de imagen.** Los globos de diálogo y de pensamiento no se
  reconocen. Asigna tú mismo el proceso mental o verbal/de habla.
