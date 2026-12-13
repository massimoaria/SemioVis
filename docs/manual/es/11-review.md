# Revisar y corregir las etiquetas {#review}

SemioVis propone; tú decides. Cada clasificación del Inspector se puede
confirmar o cambiar, y la lectura representacional se puede corregir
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

![Una etiqueta de la pestaña Interactiva después de cambiarla: el estado Modificado por ti, la etiqueta automática debajo y el botón que la restablece.](img/11-changed-label.png)

1. Lee el valor. En la etiqueta principal de una pestaña (Estructura,
   Composición, Tecnología de producción) le sigue una definición de una
   línea con su página en el libro.
2. Haz clic en **Confirmar** si el valor es correcto. El estado pasa a
   *Confirmado por ti* y el botón **Confirmar** desaparece.
3. Haz clic en **Cambiar…** si es incorrecto. Se abre una lista con todos
   los valores que puede tomar el campo; el automático está marcado
   *(automático)*. Elige un valor.
4. El estado pasa a *Modificado por ti*, y una línea debajo conserva el
   valor automático, por ejemplo *Etiqueta automática: Oferta*.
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
| *Según tus cambios* | (solo Estructura) el valor sigue a los participantes y vectores que editaste; consulta [El editor](#editor) |
| *Sugerida, indicios bastante claros* / *Sugerida, indicios débiles* | (solo Tecnología de producción) la sugerencia automática, con lo claros que eran los indicios en el archivo |

### Qué etiquetas se pueden revisar {#reviewable-labels}

| Pestaña | Etiquetas con Confirmar y Cambiar… |
|---|---|
| **Representacional** | **Estructura** |
| **Interactiva** | **Mirada** de cada rostro; **Distancia social (figura principal)**, cuando se pudo medir una distancia; **Ángulo vertical**; **Ángulo horizontal** |
| **Composicional** | **Composición**; **Recorrido de lectura** |
| **Materialidad** | **Tecnología de producción** |
| **Texto** | **Ideal–Real**; **Dado–Nuevo**; **Enmarcado entre texto e imagen**; **Elemento más prominente** |

Algunos elementos se codifican de otra manera:

- El **Contacto** (*contact*) de la pestaña Interactiva no se fija
  directamente. Sigue a la mayoría de las etiquetas de **Mirada** de los
  rostros, así que cambia la mirada de los rostros.
- La **Superficie** de la pestaña Materialidad es una lista simple (**Sin
  definir**, Papel, Lienzo, Pared, Pantalla, Valla publicitaria, Envase,
  Tejido, Otra). El archivo no permite saber la superficie, así que no hay
  ningún valor automático que confirmar.
- La **Relación imagen–texto** de la pestaña Texto (**Estatus**, **Relación
  lógico-semántica**, **Barthes**) tampoco tiene valor automático. Eliges
  cada uno de su lista, o se lo pides a un modelo con **Sugerir** y luego
  pulsas **Aceptar** o **Descartar** su propuesta. Consulta
  [Texto e imagen](#text).
- La **Orientación de codificación** de la pestaña Interactiva es un ajuste,
  no una etiqueta: cambiarla vuelve a analizar la imagen. Consulta
  [Orientación de codificación](#coding-orientation).
- El color no tiene etiquetas revisables: sus rasgos son mediciones.

Las categorías que SemioVis nunca detecta se alcanzan con **Cambiar…**. La
lista de **Estructura** contiene todos los tipos narrativos y conceptuales,
incluidos el proceso mental (*mental process*), el de habla (*speech
process*; verbal en la 2.ª edición) y el de conversión (*conversion
process*), que solo tú puedes asignar. En la 3.ª edición, la lista de
**Composición** sigue ofreciendo *Centrada · circular (2.ª ed.)*, marcada
como categoría de la 2.ª edición.

### La interpretación sigue tus cambios {#rewrite}

Cuando cambias una etiqueta, SemioVis envía el resultado corregido al motor
de interpretación y el texto de esa metafunción se reescribe en tus
términos. Mientras se escribe, el texto aparece atenuado; cuando termina, la
tarjeta dice *Reescrito tras tus cambios.* Si el motor no puede escribirlo,
la tarjeta dice *No se pudo reescribir el texto tras tus cambios.*; haz clic
en **Regenerar** para volver a intentarlo.

Hay dos tipos de campo que no provocan una reescritura, porque no forman
parte de ningún texto de interpretación:

- los campos de materialidad: **Tecnología de producción** y **Superficie**;
- los campos de la relación imagen–texto: **Estatus**, **Relación
  lógico-semántica** y **Barthes**.

Las cuatro etiquetas de posición del texto verbal (**Ideal–Real**,
**Dado–Nuevo**, **Enmarcado entre texto e imagen**, **Elemento más
prominente**) pertenecen a la lectura composicional, así que cambiarlas
reescribe el texto composicional.

Confirmar una etiqueta nunca reescribe nada: el texto ya concuerda con ella.

> **Nota.** Si vuelves al valor automático en todos los campos cambiados de
> una metafunción, su texto reescrito se descarta y vuelve el texto
> original.

### Dónde aparece la revisión {#review-appears}

- **Vista Informe**: *Tu revisión: N etiquetas cambiadas, M confirmadas*,
  seguido de un resumen de tus ediciones de participantes y vectores. El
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

## El editor: participantes, vectores y líneas de la mirada {#editor}

La lectura representacional depende de lo que encontraron los detectores:
un participante (*participant*) o un brazo no detectados pueden convertir
una imagen transaccional (*transactional*) en una no transaccional
(*non-transactional*). En lugar de limitarte a sobrescribir la etiqueta
**Estructura**, puedes corregir los indicios a partir de los cuales se
calcula. Tras cada edición, SemioVis vuelve a calcular la estructura y los
roles con las mismas reglas que el análisis automático, y reescribe el texto
representacional.

El editor funciona en la pestaña **Representacional**. Aparece una barra de
herramientas arriba a la izquierda de la imagen:

| Herramienta | Uso |
|---|---|
| **Observar** | el modo normal: desplaza para ampliar, arrastra para moverte |
| **Participante** | arrastra un recuadro alrededor de un participante que la máquina no detectó |
| **Acción** | arrastra del Actor (*Actor*) a la Meta (*Goal*): un brazo, una herramienta, una línea de movimiento |
| **Mirada** | arrastra desde los ojos del Reactor (*Reacter*) hasta lo que mira |

Mientras una herramienta de dibujo está activa, una indicación bajo la barra
repite lo que hay que hacer. Pulsa **Esc** para dejar de dibujar y volver a
**Observar**. Un clic breve no hace nada: solo dibuja el arrastre.

![La barra de edición con la herramienta Acción seleccionada, lista para dibujar un vector de un participante a otro.](img/11-editor.png)

### Añadir un participante {#add-participant}

1. Selecciona **Participante** (o haz clic en **Empezar** en la indicación
   bajo la etiqueta Estructura).
2. Arrastra un recuadro alrededor de la persona, el animal o el objeto.
3. El nuevo participante aparece en la lista **Participantes** como
   *participante*, marcado *añadido por ti*. Por defecto es una persona.
4. Haz clic en su icono de lápiz para darle un nombre y un tipo
   (**Persona**, **Animal**, **Objeto**). Pulsa Intro o haz clic en otro
   lugar para conservar el nombre.

### Dibujar una acción o una línea de la mirada {#draw-vector}

1. Selecciona **Acción** o **Mirada**.
2. Pulsa sobre el participante del que parte el vector (*vector*) (el
   Actor, o los ojos del Reactor) y arrastra hasta el participante al que
   llega (la Meta, o el Fenómeno (*Phenomenon*)). Suelta.
3. El vector queda unido al participante situado bajo su punto de inicio y
   al situado bajo su punto final. Donde los recuadros se superponen, se usa
   el recuadro más pequeño bajo el punto. Un vector que no termina en ningún
   participante no tiene Meta ni Fenómeno, como en una acción no
   transaccional.
4. El vector aparece en la lista **Vectores** como *Acción (dibujado por ti)* o
   *Línea de la mirada (dibujado por ti)*, con los dos participantes que une.

Dibuja primero los participantes y después los vectores entre ellos.

### Eliminar, renombrar y asignar roles {#edit-participants}

En la lista **Participantes**:

- el icono de lápiz abre el editor del participante: nombre, tipo y
  **Roles**;
- el icono de la papelera elimina el participante. Los vectores que
  apuntaban a él pierden ese extremo.

En la lista **Vectores**, el icono de la papelera elimina un vector,
automático o dibujado.

Los roles (Actor, Meta, Reactor, Fenómeno, Portador (*Carrier*), Atributo
posesivo (*Possessive Attribute*), Atributo simbólico (*Symbolic
Attribute*)) se derivan normalmente de los vectores, y el editor dice
*Roles (según los vectores)*. Haz clic en un rol para activarlo o
desactivarlo: a partir de entonces los roles del participante quedan
*definidos por ti* y se conservan cuando se recalcula la estructura.
**Volver a los roles según los vectores** recupera los roles calculados.

### Seguir y descartar tus ediciones {#discard-edits}

Tras la primera edición, un recuadro bajo la etiqueta Estructura dice
**Editado por ti**, con un resumen como *1 participante añadido, 1 vector
dibujado*, y el estado del recálculo: *Recalculando la estructura…*, *La
estructura y los roles siguen tus cambios.* o, si ha fallado, *No se pudo
recalcular la estructura; vuelve a editar para reintentarlo.* La etiqueta
Estructura muestra el estado *Según tus cambios*.

**Descartar** desecha todas las ediciones y vuelve a los participantes y
vectores automáticos. No se puede deshacer.

Las ediciones y los cambios de etiqueta se combinan: primero se aplican las
ediciones y después cualquier valor que hayas elegido con **Cambiar…** para
la Estructura. Si cambias la Estructura a mano, ese valor prevalece sobre el
recalculado a partir de tus ediciones.

Las ediciones se enumeran en el informe, en la columna `editor_changes` del
CSV y en el CSV de participantes, donde los participantes que dibujaste
tienen `added_by_analyst` a 1.
