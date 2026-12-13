# Significado representational {#representational}

La pestaña **Representational** del inspector codifica lo que la imagen
muestra como algo que ocurre o como algo que es: quiénes son los
participants, si hay vectors que los unen y,
por tanto, si la imagen es una estructura *narrative* o
*conceptual* (*Reading Images*, cap. 2–3). El encabezado de
la pestaña dice **Representational · Cap. 2–3**.

![La pestaña Representational con una imagen transactional y las capas Participants y Vectors de process activadas.](img/05-representational-tab.png)

## Qué muestra la pestaña {#representational-tab}

De arriba abajo:

- **Estructura**: la etiqueta principal, por ejemplo *Narrative ·
  transactional* o *Conceptual · analytical*, con una definición de una línea
  y su página en la edición elegida. Debajo están los botones **Confirmar** y
  **Cambiar…** (consulta [Confirmar y cambiar una
  etiqueta](#confirm-change)).
- Una línea que te invita a dibujar lo que la máquina no detectó, con un
  enlace **Empezar** que selecciona la herramienta de participant o, una
  vez que has editado la representación, un recuadro **Editado por ti**
  (consulta [Editar la representación](#representational-editing)).
- **Participants**: todos los participants detectados o dibujados,
  primero personas y animales, luego objetos, cada grupo ordenado por
  confianza. Cada fila muestra la etiqueta, la confianza de detección (o
  *añadido por ti*), los roles como pequeñas fichas, un lápiz para editarlo
  y una papelera para eliminarlo. Al pasar el puntero por una fila se
  resalta su recuadro en la imagen.
- **Vectors**: los *process vectors*, cada uno
  como *Acción*, *Eyeline* o *Línea entre participants*, seguido
  de *(dibujado por ti)* si lo dibujaste tú, y los dos participants que une (*nadie*
  cuando un extremo queda libre). Debajo de la lista: **Otras líneas
  diagonales** (líneas que no unen a nadie y no intervienen en la
  clasificación) y **Dirección dominante**.
- **Interpretación**: el texto de esta metafunction (consulta [Texto de
  interpretación y modelos](#interpretation)).
- **Entre metafunctions**: una línea para la estructura, el contact, la
  distancia, el ángulo, la composición y el reading path. Haz clic
  en una línea para abrir su pestaña.

En la imagen, las capas **Participants**, **Vectors de process** y
**Líneas diagonales** muestran las mismas evidencias (consulta
[Capas](#layers)).

## Cómo llega SemioVis a la etiqueta {#representational-rules}

Las reglas completas, con todos los umbrales, están en [el documento de
reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md)
(*Representational meaning*). En líneas generales:

**Participants.** Un detector de objetos encuentra personas, animales y
objetos (80 clases cotidianas). Cada recuadro se convierte en un
participant. Los rostros y los cuerpos se asocian a los recuadros de
persona que los contienen.

**Vectors.** SemioVis construye tres tipos:

- una *acción*, a partir de un brazo extendido, detectado mediante los
  puntos clave del cuerpo;
- una *eyeline*, a partir de un rostro girado
  respecto al espectador, en la dirección de la cabeza;
- una *línea*, a partir de un borde diagonal marcado de la imagen. Las
  líneas horizontales y verticales se descartan, porque suelen pertenecer al
  escenario.

Un brazo o una eyeline *alcanza* a un participant cuando su
rayo choca con otro recuadro. Una línea solo cuenta cuando tiende un puente
entre dos recuadros, al menos uno de ellos una persona o un animal. Solo los
vectors que parten de un participant o lo alcanzan son **process
vectors**; el libro exige un vector que una a los participants para que
haya una narración (2.ª ed., p. 59; 3.ª ed., cap. 2).

Las **estructuras narrative** se comprueban en este orden, y gana la
primera que se cumple:

| Etiqueta | Qué busca SemioVis | Páginas |
|---|---|---|
| Bidirectional | Dos participants unidos por vectors en ambas direcciones | 2.ª ed., p. 66; 3.ª ed., pp. 61–62 |
| Transactional | Un vector de acción de un Actor alcanza un Goal | 2.ª ed., pp. 64–66; 3.ª ed., pp. 60–61 |
| Reactional | Una eyeline de un Reacter alcanza un Phenomenon | 2.ª ed., p. 67; 3.ª ed., pp. 62–63 |
| Event | Un vector de acción alcanza un Goal pero no parte de ningún participant | 2.ª ed., p. 64; 3.ª ed., p. 60 |
| Non-transactional | Los participants emiten brazos o eyelines que no alcanzan a nadie | 2.ª ed., p. 63; 3.ª ed., p. 59 |

Las **estructuras conceptual** se usan cuando no existe ningún process
vector, y se comprueban en este orden:

| Etiqueta | Qué busca SemioVis | Páginas |
|---|---|---|
| Classificational | Tres o más participants del mismo tipo y tamaño similar alineados en una fila o columna, o cinco o más del mismo tipo | 2.ª ed., p. 79; 3.ª ed., pp. 76–80 |
| Analytical | Un participant cuyo recuadro contiene al menos dos más pequeños: el Carrier y sus Possessive Attributes | 2.ª ed., p. 87; 3.ª ed., p. 83 |
| Symbolic | En los demás casos; el participant más grande se toma como Carrier | 2.ª ed., p. 105; 3.ª ed., p. 102 |

Los umbrales de tamaño, ángulo y distancia en que se basan estas pruebas son
decisiones de SemioVis: el libro no da cifras.

**Roles.** Actor y Goal proceden de los vectors de acción; Reacter y
Phenomenon, de las eyelines; Carrier y Possessive Attribute, de la
prueba analytical; y solo Carrier, de la symbolic. En una imagen
non-transactional, el emisor es Actor (brazo) o Reacter (eyeline).

### Processes que solo tú puedes asignar {#representational-analyst-only}

Hay tres processes narrative que nunca se asignan automáticamente, porque
dependen de cosas que los detectores no ven:

- **mental**: un globo de pensamiento une a un Senser
  con un pensamiento (2.ª ed., p. 68; 3.ª ed., pp. 63–64);
- **verbal** (2.ª edición) o **speech** (3.ª
  edición): un globo de diálogo une a un Sayer con un enunciado
  (*utterance*) (2.ª ed., p. 68; 3.ª ed., pp. 63–64);
- **conversion**: una cadena en la que un participant es
  Goal de una acción y Actor de la siguiente (2.ª ed., pp. 68–70; 3.ª ed.,
  pp. 64–65).

Elígelos con **Cambiar…** en el campo **Estructura**. El rol **Symbolic
Attribute** también se asigna solo a mano.

> **Nota.** Con la 3.ª edición seleccionada, el menú dice *Narrative ·
> speech*; con la 2.ª, *Narrative · verbal*. El código guardado es el mismo,
> así que los proyectos y las exportaciones siguen siendo comparables entre
> ediciones.

## Revisar la etiqueta {#representational-review}

Hay dos formas de corregir esta pestaña, y hacen cosas distintas.

1. **Cambiar solo la etiqueta.** Usa **Cambiar…** en **Estructura** y elige
   otro valor. Los participants y los vectors se quedan como están; la
   etiqueta muestra *Modificado por ti* y el valor automático se conserva
   debajo. La interpretación se reescribe según tu elección.
2. **Corregir las evidencias.** Añade, elimina o redefine participants y
   vectors (ver más abajo). SemioVis recalcula entonces la estructura y los
   roles a partir de tu versión, con las mismas reglas que el análisis
   automático.

Usa la primera cuando las evidencias son correctas pero la lectura es otra
(por ejemplo, un process mental); usa la segunda cuando la máquina no
detectó o se inventó un participant o un vector.

### Editar la representación {#representational-editing}

Las herramientas de dibujo de la parte superior izquierda de la imagen
(**Participant**, **Acción**, **Eyeline**, y **Observar** para volver a
desplazar la imagen) se describen en [El editor
representational](#editor). En el inspector también puedes:

- hacer clic en el lápiz junto a un participant para cambiarle el nombre,
  definir su tipo (**Persona**, **Animal**, **Objeto**) y activar o
  desactivar sus roles: **Actor**, **Goal**, **Reacter**, **Phenomenon**,
  **Carrier**, **Possessive Attribute**, **Symbolic Attribute**. La leyenda
  indica si los roles son *(según los vectors)* o *(definidos por ti)*;
  **Volver a los roles según los vectors** deshace tu elección;
- hacer clic en la papelera junto a un participant o un vector para
  eliminarlo.

Cada edición inicia un nuevo cálculo. El recuadro **Editado por ti** resume
lo que cambiaste (por ejemplo, «1 participant añadido, 1 vector dibujado»)
e indica *Recalculando la estructura…* mientras trabaja. El campo
**Estructura** muestra entonces el estado *Según tus cambios*.
**Descartar** vuelve a los participants y vectors automáticos.

Los roles que asignas a mano se conservan cuando se recalcula la
estructura.

![El editor de participants abierto en una fila: nombre, tipo y fichas de roles.](img/05-participant-editor.png)

## Errores típicos {#representational-errors}

- **Participants no detectados.** Los objetos pequeños, parcialmente
  ocultos o poco comunes (logotipos, figuras dibujadas, productos fuera de
  las 80 clases) a menudo no se detectan. Una lectura analytical o symbolic
  puede entonces apoyarse en un Carrier equivocado. Dibuja el participant.
- **Vectors de línea espurios.** Un borde diagonal (una mesa, una
  carretera, una sombra) que por casualidad une una persona y un objeto
  puede producir una etiqueta transactional. Revisa la lista **Vectors**:
  si una *Línea entre participants* no es una acción, elimínala.
- **Eyelines a partir de la cabeza.** La eyeline sigue
  la cabeza, no los ojos. Una persona que mira de reojo con la cabeza de
  frente no produce eyeline; una cabeza girada con los ojos
  puestos en el objetivo sí la produce. Dibuja o elimina eyelines
  según haga falta.
- **Brazos que señalan por accidente.** Un brazo extendido que se apoya en
  algo, o levantado en un gesto dirigido a nadie, puede leerse como una
  acción o como un vector non-transactional.
- **Retratos de grupo.** Cinco o más personas de tamaño similar se toman
  como classificational aunque interactúen. Mira los vectors antes de
  confirmar.
- **Globos y pies de imagen.** Los globos de diálogo y de pensamiento no se
  reconocen. Asigna tú mismo el process mental o verbal/speech.
