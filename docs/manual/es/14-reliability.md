# Fiabilidad entre codificadores {#reliability}

La vista **Fiabilidad** mide en qué medida coinciden los codificadores sobre
las mismas imágenes. Un codificador puede ser el propio SemioVis (sus
etiquetas automáticas), tú en la sesión actual u otro analista cuyo archivo
de proyecto añadas. Úsala para informar de la fiabilidad entre codificadores
en un trabajo empírico, para comprobar hasta qué punto puedes fiarte de las
etiquetas automáticas en tu corpus o para encontrar las imágenes y
categorías en las que los codificadores discrepan.

Kress y van Leeuwen no ofrecen ningún procedimiento ni medidas de
fiabilidad: este módulo es un añadido metodológico, no forma parte de
*Reading Images*.

![La tabla de acuerdo por campo para SemioVis y dos analistas.](img/14-reliability-table.png)

## Un ejemplo práctico {#reliability-workflow}

La analista A y el analista B quieren codificar de forma independiente un
corpus de 40 anuncios e informar de su grado de acuerdo.

1. **A analiza.** A añade las imágenes (consulta [Tu primer
   análisis](#first-analysis)) y espera a que terminen los análisis.
2. **A guarda una copia para B.** En **Corpus**, A hace clic en **Guardar
   proyecto** antes de revisar nada (consulta [Proyectos](#projects)). Un
   archivo de proyecto lleva la revisión, así que una copia guardada después
   de la revisión de A le mostraría a B lo que A eligió.
3. **B revisa de forma independiente.** B abre ese archivo con **Abrir
   proyecto** en una sesión vacía, revisa cada etiqueta con **Confirmar** o
   **Cambiar…** (consulta [Confirmar o cambiar una etiqueta](#confirm-change))
   y guarda su propio archivo de proyecto. Al abrir un proyecto se adoptan
   sus ajustes de análisis, así que B trabaja con la misma edición,
   cuadrícula, método de prominencia, orientación de codificación y
   dirección de lectura. Mientras tanto, A revisa las mismas imágenes en la
   sesión.
4. **A añade el archivo de B.** En **Fiabilidad**, A deja marcadas
   **SemioVis, etiquetas automáticas** y la fila de la sesión, escribe un
   nombre para el codificador de la sesión (por defecto *Esta sesión*) y
   hace clic en **Añadir el archivo de proyecto de un codificador** para
   elegir el archivo de B. El codificador toma el nombre del archivo, que se
   puede editar.
5. **A lee la tabla** (más abajo), abre los campos con poco acuerdo y
   examina las imágenes en las que hay desacuerdo.

Los archivos de proyecto que se añaden aquí solo se leen para la
comparación: no se añaden a la sesión. Se pueden añadir varios archivos a la
vez, para tres o más codificadores; la cruz junto a un archivo lo quita. Si
la sesión está vacía, las etiquetas automáticas se toman del primer archivo
añadido.

> **Nota.** Para el acuerdo entre analistas, desmarca **SemioVis, etiquetas
> automáticas**. Si está marcada, la tabla mezcla el acuerdo de cada
> analista con la máquina y el acuerdo entre analistas; el detalle por pares
> los mantiene separados.

### Cómo se emparejan las imágenes {#reliability-matching}

Una imagen es la misma para distintos codificadores cuando su archivo tiene
el mismo contenido (bytes idénticos); si no, cuando tiene el mismo nombre de
archivo, sin distinguir mayúsculas de minúsculas. Las imágenes codificadas
por un solo codificador quedan fuera, y una línea indica cuántas son.

Si los codificadores usaron ajustes de análisis distintos (edición, método
de prominencia, cuadrícula, orientación de codificación, dirección de
lectura), un aviso los enumera: sus etiquetas automáticas pueden diferir
solo por ese motivo.

## Qué etiquetas cuentan {#reliability-fields}

La tabla tiene una fila por campo:

| Campo | Nivel | Quién lo codifica |
|---|---|---|
| Estructura representacional | nominal | SemioVis y analistas |
| Contacto (mirada mayoritaria) | nominal | SemioVis y analistas |
| Distancia social | ordinal | SemioVis y analistas |
| Ángulo vertical | ordinal | SemioVis y analistas |
| Ángulo horizontal | nominal | SemioVis y analistas |
| Composición | nominal | SemioVis y analistas |
| Recorrido de lectura | nominal | SemioVis y analistas |
| Tecnología de producción | nominal | SemioVis y analistas |
| Superficie | nominal | solo analistas |
| Texto e imagen: Ideal–Real | nominal | SemioVis y analistas |
| Texto e imagen: Dado–Nuevo | nominal | SemioVis y analistas |
| Texto e imagen: enmarcado | nominal | SemioVis y analistas |
| Más prominente: texto o imagen | nominal | SemioVis y analistas |
| Estatus imagen–texto | nominal | solo analistas |
| Relación imagen–texto | nominal | solo analistas |
| Anclaje o relevo | nominal | solo analistas |
| Mirada, por rostro | nominal | SemioVis y analistas |

La unidad es la imagen, salvo en **Mirada, por rostro**, donde es cada
rostro. Los rostros se emparejan entre codificadores por la superposición
de sus recuadros; un rostro sin pareja cuenta como ausente. La superposición
exigida es una elección de SemioVis.

Los valores son los códigos guardados (por ejemplo
*narrative:transactional*), los mismos en ambas ediciones, de modo que los
codificadores que usaron ediciones distintas se pueden comparar igualmente
sobre las mismas categorías.

Algunos campos faltan en algunas imágenes: las cuatro etiquetas de texto e
imagen requieren que la imagen contenga texto. Una imagen en la que no se
encontró ningún rostro se codifica como *offer* (oferta), como en
el CSV del corpus: nadie mira al espectador (2.ª ed., p. 119; 3.ª ed.,
p. 118). Como no hay mirada que revisar, ese contacto solo cuenta cuando
está marcada **Contar también las etiquetas que el analista no revisó**.

**Solo etiquetas revisadas.** Por defecto, la etiqueta de un analista solo
cuenta si la confirmó o la cambió: un campo sin tocar no es un juicio, y
contarlo inflaría el acuerdo con SemioVis. El contacto cuenta como revisado
cuando lo fue la mirada de todos los rostros. Marca **Contar también las
etiquetas que el analista no revisó** para incluir los campos sin tocar, que
entonces equivalen a la etiqueta automática. La línea bajo la casilla indica
qué regla está en vigor.

## Leer la tabla {#reliability-table}

La tabla **Acuerdo por campo** tiene estas columnas:

- **Campo**, marcado *ordinal* para la distancia social y el ángulo
  vertical.
- **Imágenes**: el número de imágenes (o rostros) codificadas por al menos
  dos codificadores.
- **Acuerdo**: la proporción de pares de códigos coincidentes dentro de las
  imágenes, sobre el total de esos pares.
- **α de Krippendorff (IC 95 %)**: alfa, con un intervalo del 95 % entre
  paréntesis cuando se puede calcular.
- **κ de Cohen**: kappa para dos codificadores; con más, la columna dice
  *(media de los pares)*.
- **Lectura de α**: *Fiable (α ≥ 0,800)*, *Solo conclusiones provisionales
  (0,667–0,800)* o *No fiable (α < 0,667)*.

*n/d* significa no definido: menos de dos imágenes codificadas, o una sola
etiqueta usada por todos.

Cómo se calculan las estadísticas:

- **El α de Krippendorff** funciona con cualquier número de codificadores y
  con códigos ausentes. Es nominal para los campos nominales y ordinal para
  los dos ordinales.
- **El intervalo** remuestrea las imágenes 1000 veces con una semilla fija,
  así que es el mismo cada vez que abres la vista. No se indica con menos de
  cinco imágenes, ni cuando α no se puede calcular en demasiados
  remuestreos.
- **El κ de Cohen** se calcula para cada par de codificadores sobre las
  imágenes que ambos codificaron; para los campos ordinales usa
  ponderaciones cuadráticas.

Las lecturas son convenciones, no reglas: las de Krippendorff para α y las
franjas de Landis y Koch para κ (*Leve*, *Aceptable*, *Moderado*,
*Considerable*, *Casi perfecto*; *Pobre* por debajo de cero).

### Detalle de un campo {#reliability-detail}

Haz clic en una fila para abrir su detalle:

- **Par de codificadores**: imágenes, acuerdo y κ para cada par, con la
  lectura de Landis y Koch. Haz clic en un par para seleccionarlo.
- **Tabla de contingencia**: los códigos del par seleccionado, el primer
  codificador en las filas y el segundo en las columnas, solo para las
  categorías que haya usado alguno de los dos. La diagonal contiene los
  acuerdos.
- **Desacuerdos**: cada imagen (o rostro) en la que los códigos difieren,
  con el valor de cada codificador; se enumeran los primeros 60. Haz clic en
  uno para abrir la imagen en **Análisis**. Las imágenes de un archivo de
  proyecto que no están en la sesión no se pueden abrir.

![El detalle de un campo: el acuerdo de cada par de codificadores y la tabla de contingencia.](img/14-reliability-detail.png)

### Acuerdo alto, α bajo {#reliability-paradox}

Cuando casi todas las imágenes reciben la misma etiqueta (por ejemplo,
*offer* en 38 de 40 imágenes), α y κ pueden ser bajos aunque los
codificadores coincidan en casi todas las imágenes. Ambas estadísticas
corrigen el acuerdo esperado por azar, y con tan poca variación el acuerdo
por azar ya es alto: un solo desacuerdo pesa entonces mucho. Informa del
porcentaje de acuerdo y de la distribución de las etiquetas junto con α, y
plantéate si el campo discrimina realmente en tu corpus.

## Exportaciones {#reliability-exports}

Tres botones encima de la tabla guardan los resultados en tu carpeta
Descargas:

- **CSV de resultados**: una fila por campo, con las columnas `field`,
  `level`, `units`, `coders`, `agreement`, `alpha`, `alpha_low`,
  `alpha_high`, `kappa_mean` y `pairs` (κ y número de imágenes de cada par).
- **CSV de codificaciones**: una fila por imagen, campo y codificador, con
  las columnas `unit`, `filename`, `face`, `field`, `coder` y `value`. Úsalo
  para recalcular las estadísticas en R o Python, por ejemplo con el paquete
  `irr`.
- **JSON**: ambos, con la lista de codificadores e indicando si se
  incluyeron las etiquetas no revisadas.

## Citar las estadísticas {#reliability-citing}

Indica los codificadores, el número de imágenes, si se contaron las
etiquetas no revisadas, la edición y los ajustes de análisis, y, para cada
campo, el acuerdo, α con su intervalo y, si quieres, κ. Referencias:

- Cohen, J. (1960). A coefficient of agreement for nominal scales.
  *Educational and Psychological Measurement*, 20(1), 37–46.
- Cohen, J. (1968). Weighted kappa: Nominal scale agreement with provision
  for scaled disagreement or partial credit. *Psychological Bulletin*, 70(4),
  213–220.
- Krippendorff, K. (2011). *Computing Krippendorff's alpha-reliability*.
  Annenberg School for Communication, University of Pennsylvania.
- Krippendorff, K. (2018). *Content analysis: An introduction to its
  methodology* (4th ed.). Sage.
- Landis, J. R., & Koch, G. G. (1977). The measurement of observer agreement
  for categorical data. *Biometrics*, 33(1), 159–174.
- Zapf, A., Castell, S., Morawietz, L., & Karch, A. (2016). Measuring
  inter-rater reliability for nominal data: Which coefficients and
  confidence intervals are appropriate? *BMC Medical Research Methodology*,
  16, 93.

El intervalo bootstrap sigue a Zapf et al. (2016). La validación con
ejemplos publicados y con el paquete `irr` se describe en
[el documento de reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
*Reliability*.
