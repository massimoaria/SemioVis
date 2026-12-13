# Revisar y corregir las etiquetas {#review}

SemioVis propone; tú decides. Cada clasificación del Inspector se puede
confirmar o cambiar, y la lectura representational se puede corregir
dibujando sobre la imagen. Tus decisiones se guardan aparte de los
resultados automáticos y se aplican encima de ellos. Esto tiene tres
consecuencias:

- volver a ejecutar un análisis, o actualizarlo tras un cambio de ajustes,
  nunca hace que pierdas tu revisión;
- el valor automático se conserva siempre, así que puedes volver a él;
- los informes, las exportaciones y las estadísticas de fiabilidad pueden
  distinguir qué etiquetas fijaste tú y cuáles la máquina.

## Confirmar o cambiar {#confirm-change}

Cada etiqueta revisable muestra su nombre, su valor, un estado y dos botones.

![Una etiqueta de la pestaña Interactive después de cambiarla: el estado Modificado por ti, la etiqueta automática debajo y el botón que la restablece.](img/11-changed-label.png)

1. Lee el valor. En la etiqueta principal de una pestaña (Estructura,
   Composición, Production technology) le sigue una definición de una
   línea con su página en el libro.
2. Haz clic en **Confirmar** si el valor es correcto. El estado pasa a
   *Confirmado por ti* y el botón **Confirmar** desaparece.
3. Haz clic en **Cambiar…** si es incorrecto. Se abre una lista con todos
   los valores que puede tomar el campo; el automático está marcado
   *(automático)*. Elige un valor.
4. El estado pasa a *Modificado por ti*, y una línea debajo conserva el
   valor automático, por ejemplo *Etiqueta automática: Offer*.
5. Para deshacer un cambio, haz clic en el botón de la flecha circular
   (**Volver a la etiqueta automática**) junto a **Cambiar…**, o elige en la
   lista el valor marcado *(automático)*. La etiqueta vuelve a *Automático*,
   no a *Confirmado*.

Una etiqueta que cambias después de confirmarla pierde la confirmación: a
partir de entonces queda como *Modificado por ti*.

### Los estados {#status-words}

| Estado | Significado |
|---|---|
| *Automático* | el valor calculado por SemioVis, todavía sin revisar |
| *Confirmado por ti* | estuviste de acuerdo con el valor automático |
| *Modificado por ti* | elegiste un valor distinto |
| *Según tus cambios* | (solo Estructura) el valor sigue a los participants y vectors que editaste; consulta [El editor](#editor) |
| *Sugerida, indicios bastante claros* / *Sugerida, indicios débiles* | (solo Production technology) la sugerencia automática, con lo claros que eran los indicios en el archivo |

### Qué etiquetas se pueden revisar {#reviewable-labels}

| Pestaña | Etiquetas con Confirmar y Cambiar… |
|---|---|
| **Representational** | **Estructura** |
| **Interactive** | **Mirada** de cada rostro; **Social distance (figura principal)**, cuando se pudo medir una distancia; **Vertical angle**; **Horizontal angle** |
| **Compositional** | **Composición**; **Reading path** |
| **Materiality** | **Production technology** |
| **Text** | **Ideal–Real**; **Given–New**; **Framing entre texto e imagen**; **Elemento con mayor salience** |

Algunos elementos se codifican de otra manera:

- El **Contact** de la pestaña Interactive no se fija
  directamente. Sigue a la mayoría de las etiquetas de **Mirada** de los
  rostros, así que cambia la mirada de los rostros.
- La **Surface** de la pestaña Materiality es una lista simple (**Sin
  definir**, Papel, Lienzo, Pared, Pantalla, Valla publicitaria, Envase,
  Tejido, Otra). El archivo no permite saber la surface, así que no hay
  ningún valor automático que confirmar.
- La **Relación imagen–texto** de la pestaña Text (**Estatus**, **Relación
  lógico-semántica**, **Barthes**) tampoco tiene valor automático. Eliges
  cada uno de su lista, o se lo pides a un modelo con **Sugerir** y luego
  pulsas **Aceptar** o **Descartar** su propuesta. Consulta
  [Texto e imagen](#text).
- La **Coding orientation** de la pestaña Interactive es un ajuste,
  no una etiqueta: cambiarla vuelve a analizar la imagen. Consulta
  [Coding orientation](#coding-orientation).
- El color no tiene etiquetas revisables: sus rasgos son mediciones.

Las categorías que SemioVis nunca detecta se alcanzan con **Cambiar…**. La
lista de **Estructura** contiene todos los tipos narrative y conceptual,
incluidos el process mental, el speech
(verbal en la 2.ª edición) y el conversion, que solo tú puedes asignar. En la 3.ª edición, la lista de
**Composición** sigue ofreciendo *Centred · circular (2.ª ed.)*, marcada
como categoría de la 2.ª edición.

### La interpretación sigue tus cambios {#rewrite}

Cuando cambias una etiqueta, SemioVis envía el resultado corregido al motor
de interpretación y el texto de esa metafunction se reescribe en tus
términos. Mientras se escribe, el texto aparece atenuado; cuando termina, la
tarjeta dice *Reescrito tras tus cambios.* Si el motor no puede escribirlo,
la tarjeta dice *No se pudo reescribir el texto tras tus cambios.*; haz clic
en **Regenerar** para volver a intentarlo.

Hay dos tipos de campo que no provocan una reescritura, porque no forman
parte de ningún texto de interpretación:

- los campos de materiality: **Production technology** y **Surface**;
- los campos de la relación imagen–texto: **Estatus**, **Relación
  lógico-semántica** y **Barthes**.

Las cuatro etiquetas de posición del texto verbal (**Ideal–Real**,
**Given–New**, **Framing entre texto e imagen**, **Elemento con mayor
salience**) pertenecen a la lectura compositional, así que cambiarlas
reescribe el texto compositional.

Confirmar una etiqueta nunca reescribe nada: el texto ya concuerda con ella.

> **Nota.** Si vuelves al valor automático en todos los campos cambiados de
> una metafunction, su texto reescrito se descarta y vuelve el texto
> original.

### Dónde aparece la revisión {#review-appears}

- **Vista Informe**: *Tu revisión: N etiquetas cambiadas, M confirmadas*,
  seguido de un resumen de tus ediciones de participants y vectors. El
  informe indica qué etiquetas fijaste tú y cuáles la máquina. Consulta
  [Informes](#reports).
- **Corpus**: la columna y el filtro **Revisión** (*Automática*,
  *Confirmada*, *Modificada por ti*). Consulta
  [La tabla del corpus](#corpus-table).
- **Exportación CSV**: las columnas `review`, `changed_fields` y
  `editor_changes`. Consulta [Exportaciones](#exports).
- Los **archivos de proyecto** conservan cada confirmación, cambio y edición,
  y los textos reescritos. Consulta
  [Proyectos y segundos codificadores](#projects).
- **Fiabilidad** cuenta, por defecto, solo las etiquetas que un codificador
  confirmó o cambió. Consulta [Fiabilidad](#reliability).

## El editor: participants, vectors y eyelines {#editor}

La lectura representational depende de lo que encontraron los detectores:
un participant o un brazo no detectados pueden convertir
una imagen transactional en una non-transactional. En lugar de limitarte a sobrescribir la etiqueta
**Estructura**, puedes corregir los indicios a partir de los cuales se
calcula. Tras cada edición, SemioVis vuelve a calcular la estructura y los
roles con las mismas reglas que el análisis automático, y reescribe el texto
representational.

El editor funciona en la pestaña **Representational**. Aparece una barra de
herramientas arriba a la izquierda de la imagen:

| Herramienta | Uso |
|---|---|
| **Observar** | el modo normal: desplaza para ampliar, arrastra para moverte |
| **Participant** | arrastra un recuadro alrededor de un participant que la máquina no detectó |
| **Acción** | arrastra del Actor al Goal: un brazo, una herramienta, una línea de movimiento |
| **Eyeline** | arrastra desde los ojos del Reacter hasta lo que mira |

Mientras una herramienta de dibujo está activa, una indicación bajo la barra
repite lo que hay que hacer. Pulsa **Esc** para dejar de dibujar y volver a
**Observar**. Un clic breve no hace nada: solo dibuja el arrastre.

![La barra de edición con la herramienta Acción seleccionada, lista para dibujar un vector de un participant a otro.](img/11-editor.png)

### Añadir un participant {#add-participant}

1. Selecciona **Participant** (o haz clic en **Empezar** en la indicación
   bajo la etiqueta Estructura).
2. Arrastra un recuadro alrededor de la persona, el animal o el objeto.
3. El nuevo participant aparece en la lista **Participants** como
   *participant*, marcado *añadido por ti*. Por defecto es una persona.
4. Haz clic en su icono de lápiz para darle un nombre y un tipo
   (**Persona**, **Animal**, **Objeto**). Pulsa Intro o haz clic en otro
   lugar para conservar el nombre.

### Dibujar una acción o una eyeline {#draw-vector}

1. Selecciona **Acción** o **Eyeline**.
2. Pulsa sobre el participant del que parte el vector (el
   Actor, o los ojos del Reacter) y arrastra hasta el participant al que
   llega (el Goal, o el Phenomenon). Suelta.
3. El vector queda unido al participant situado bajo su punto de inicio y
   al situado bajo su punto final. Donde los recuadros se superponen, se usa
   el recuadro más pequeño bajo el punto. Un vector que no termina en ningún
   participant no tiene Goal ni Phenomenon, como en una acción
   non-transactional.
4. El vector aparece en la lista **Vectors** como *Acción (dibujado por ti)* o
   *Eyeline (dibujado por ti)*, con los dos participants que une.

Dibuja primero los participants y después los vectors entre ellos.

### Eliminar, renombrar y asignar roles {#edit-participants}

En la lista **Participants**:

- el icono de lápiz abre el editor del participant: nombre, tipo y
  **Roles**;
- el icono de la papelera elimina el participant. Los vectors que
  apuntaban a él pierden ese extremo.

En la lista **Vectors**, el icono de la papelera elimina un vector,
automático o dibujado.

Los roles (Actor, Goal, Reacter, Phenomenon, Carrier, Possessive
Attribute, Symbolic Attribute) se derivan normalmente de los vectors, y el editor dice
*Roles (según los vectors)*. Haz clic en un rol para activarlo o
desactivarlo: a partir de entonces los roles del participant quedan
*definidos por ti* y se conservan cuando se recalcula la estructura.
**Volver a los roles según los vectors** recupera los roles calculados.

### Seguir y descartar tus ediciones {#discard-edits}

Tras la primera edición, un recuadro bajo la etiqueta Estructura dice
**Editado por ti**, con un resumen como *1 participant añadido, 1 vector
dibujado*, y el estado del recálculo: *Recalculando la estructura…*, *La
estructura y los roles siguen tus cambios.* o, si ha fallado, *No se pudo
recalcular la estructura; vuelve a editar para reintentarlo.* La etiqueta
Estructura muestra el estado *Según tus cambios*.

**Descartar** desecha todas las ediciones y vuelve a los participants y
vectors automáticos. No se puede deshacer.

Las ediciones y los cambios de etiqueta se combinan: primero se aplican las
ediciones y después cualquier valor que hayas elegido con **Cambiar…** para
la Estructura. Si cambias la Estructura a mano, ese valor prevalece sobre el
recalculado a partir de tus ediciones.

Las ediciones se enumeran en el informe, en la columna `editor_changes` del
CSV y en el CSV de participants, donde los participants que dibujaste
tienen `added_by_analyst` a 1.
