# Texto verbal e imagen {#text}

Muchas imágenes combinan una figura con escritura: carteles, anuncios,
portadas, infografías, memes. *Reading Images* trata la escritura como uno de
los elementos de la página, que se lee con los mismos tres sistemas que el
resto de la composición: el valor de la información (*information value*), la
prominencia (*salience*) y el enmarcado (*framing*) (*Composition and the
multimodal text*, 2.ª ed., pp. 177–178; 3.ª ed., pp. 182–184). La pestaña
**Texto** aplica esto a la escritura que SemioVis encuentra en la imagen y
luego te permite codificar la relación entre texto e imagen. El encabezado de
la pestaña dice **Texto · Cap. 6**.

La pestaña se rellena con el análisis composicional.

![La pestaña Texto de un cartel, con la capa Texto verbal activada y la relación imagen–texto codificada.](img/10-text-tab.png)

## Lectura del texto (OCR) {#text-ocr}

SemioVis lee la escritura con un modelo de reconocimiento óptico de
caracteres, PP-OCRv6 small, en tu ordenador: en este paso no se envía nada a
internet. La capa **Texto verbal** delimita cada bloque encontrado, numerado
en orden de lectura (consulta [Capas](#layers)).

La tarjeta **Texto en la composición** indica la proporción de la imagen
cubierta por texto, el número de bloques y el texto de cada bloque. Los
bloques leídos con poca confianza aparecen en gris; pasa el puntero sobre un
bloque para ver su confianza.

SemioVis considera que la imagen tiene texto solo cuando hay suficiente: al
menos 3 caracteres y una proporción mínima de la imagen (umbrales elegidos por
SemioVis; consulta [el documento de reglas](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Verbal text and image*). En caso contrario, la
pestaña dice **No se ha encontrado texto verbal**, ya sea porque no se detectó
escritura o porque solo se leyeron unos pocos caracteres.

> **Nota.** El texto se muestra como referencia. No puedes corregirlo en la
> aplicación: corrige las etiquetas en su lugar. El OCR lee mejor el texto
> impreso nítido; la escritura a mano, las letras curvas o decorativas, el
> texto en perspectiva y los cuerpos de letra muy pequeños a menudo se pasan
> por alto o se leen mal.

## Las cuatro etiquetas de composición {#text-labels}

Cada etiqueta tiene **Confirmar** y **Cambiar…**, como en las demás pestañas.
SemioVis compara el centro del texto con el centro de la imagen, donde el
centro de la imagen es el centro de la prominencia situada fuera del texto.

| Etiqueta | Opciones | Páginas |
|---|---|---|
| **Ideal–Real** | **Imagen Ideal (arriba), texto Real (abajo)**; **Texto Ideal (arriba), imagen Real (abajo)**; **Ninguno encima del otro** | 2.ª ed., pp. 186–187; 3.ª ed., pp. 190–191 |
| **Dado–Nuevo** (*Given–New*) | **Imagen Dado (a la izquierda), texto Nuevo (a la derecha)**; **Texto Dado (a la izquierda), imagen Nuevo (a la derecha)**; **Ninguno junto al otro** | 2.ª ed., p. 183 |
| **Enmarcado entre texto e imagen** | **Segregados: una línea los divide**; **Separados: espacio vacío entre ellos**; **Integrados: texto sobre la imagen** | 2.ª ed., p. 178; 3.ª ed., pp. 183, 204–208 |
| **Elemento más prominente** | **La imagen**; **El texto** | 2.ª ed., p. 205; 3.ª ed., pp. 211–215 |

En síntesis:

- **Ideal–Real** y **Dado–Nuevo**: cuando los dos centros están lo bastante
  alejados en el eje vertical (u horizontal), el superior (o el de la
  izquierda) es el Ideal (o el Dado). En caso contrario, la respuesta es
  *ninguno*. La distancia es una elección de SemioVis.
- **Enmarcado**: *segregados* (*segregated*) cuando una línea de marco larga
  pasa entre el texto y la imagen; si no, *separados* (*separated*) cuando el
  fondo alrededor del texto es liso; si no, *integrados* (*integrated*), con
  el texto sobre la imagen. Qué cuenta como línea larga y como fondo liso es
  una elección de SemioVis.
- **Elemento más prominente**: *el texto* cuando el punto más fuerte del mapa
  de prominencia cae sobre un bloque de texto, o cuando el texto concentra al
  menos la mitad de toda la prominencia; si no, *la imagen*.

El pasaje sobre imagen y texto como Dado y Nuevo solo está en la 2.ª edición.
Con la 3.ª edición seleccionada, la etiqueta sigue apareciendo, con la
referencia *(2.ª ed., p. 183)*.

Con **Dirección de lectura** configurada de derecha a izquierda, la etiqueta
Dado–Nuevo se invierte: el Dado está a la derecha, y las opciones lo indican,
por ejemplo **Imagen Dado (a la derecha), texto Nuevo (a la izquierda)**.

## La relación imagen–texto {#text-relation}

La tarjeta **Relación imagen–texto** registra cómo se relacionan texto e
imagen en el plano del significado. Estas categorías **no forman parte de
*Reading Images***, y ninguna regla de SemioVis las asigna: las codificas tú.

- **Estatus** (*status*), según Martinec & Salway (2005): si texto e imagen
  son iguales o uno depende del otro. Opciones: **Igual · independiente**,
  **Igual · complementario**, **Desigual · imagen subordinada al texto**,
  **Desigual · texto subordinado a la imagen**.
- **Relación lógico-semántica**, según Martinec & Salway (2005): cómo uno
  desarrolla al otro. Opciones: **Elaboración · exposición**, **Elaboración
  · ejemplificación**, **Extensión**, **Realce · tiempo**, **Realce ·
  lugar**, **Realce · causa o finalidad**, **Proyección · locución
  (habla)**, **Proyección · idea (pensamiento)**. Términos originales:
  elaboración (*elaboration*), extensión (*extension*), realce
  (*enhancement*), proyección (*projection*).
- **Barthes**: **Anclaje** (*anchorage*), cuando el texto fija cuál de los
  significados posibles de la imagen es el pretendido, o **Relevo**
  (*relay*), cuando texto e imagen llevan cada uno una parte del mensaje. Son
  términos de Roland Barthes, que el libro comenta (2.ª ed., p. 18; 3.ª ed.,
  pp. 20–21).

Cada menú empieza en **Sin definir**. Los tres campos no entran en ningún
texto de interpretación.

Referencia: Martinec, R., & Salway, A. (2005). A system for image–text
relations in new (and old) media. *Visual Communication*, 4(3), 337–371.

### El botón Sugerir {#text-suggest}

Si hay un modelo de lenguaje disponible, **Sugerir** le pide que proponga los
tres valores con una justificación de una frase. Mientras trabaja, el botón
dice **Consultando al modelo…**. La sugerencia aparece en un recuadro con el
encabezado *Sugerido por …: revísalo antes de aceptarlo*:

1. Lee el estatus, la relación y el valor de Barthes propuestos, y la
   justificación.
2. Haz clic en **Aceptar** para asignar los tres, o en **Descartar** para
   desecharlos.
3. Tras aceptar, la tarjeta indica *Sugerido por …, aceptado por ti*, y el
   informe dice qué modelo sugirió las etiquetas.
4. Si después cambias a mano cualquiera de los tres, la nota desaparece: la
   codificación es tuya.

El modelo debe responder con valores de las listas anteriores; cualquier otra
respuesta se rechaza con un mensaje, y puedes volver a intentarlo o codificar
la relación tú mismo.

**Sugerir** usa los mismos motores, en el mismo orden, que el texto de
interpretación (consulta [Los motores](#engines)). Sin el modelo local y sin
una clave de nube, o con el motor configurado en **Solo reglas (rápido, sin
modelo)**, el botón se sustituye por la línea *Para obtener una sugerencia,
instala el modelo local (Modelos) o añade una clave de nube (Ajustes).*

### Qué se envía cuando responde un modelo en la nube {#text-suggest-privacy}

Cuando la sugerencia procede de un proveedor en la nube (Anthropic, OpenAI,
Gemini o Mistral), se envía una única solicitud a ese proveedor con:

- la imagen, como JPEG de la copia que analiza SemioVis (como máximo 1600 px
  en el lado largo);
- el texto leído por el OCR, con todos los bloques unidos, cortado a 1500
  caracteres;
- el texto que hayas escrito en **Contexto para el intérprete**, si lo hay;
- instrucciones fijas que definen los tres conjuntos de valores.

No se envía nada más del proyecto: ni otras etiquetas, ni la revisión, ni el
nombre del archivo. Con el modelo local, la misma solicitud se queda en tu
ordenador.

## Errores habituales {#text-errors}

- **Texto dentro de la imagen.** Los rótulos, las etiquetas de productos y la
  escritura en la ropa se leen como texto, y pueden convertir una fotografía
  en una imagen «con texto». Decide si esa escritura forma parte de la
  maquetación que estás analizando.
- **Titulares no detectados.** La tipografía de titular estilizada suele ser
  el texto más prominente y el que más fácilmente se pasa por alto, lo que
  desplaza todos los centros.
- **Texto repartido por la página.** Cuando hay texto tanto encima como
  debajo de la imagen, los centros pueden coincidir y dar *ninguno* en ambos
  ejes. Codifica tú mismo la disposición dominante.
- **Enmarcado sobre un fondo cargado.** Un texto sobre un panel liso colocado
  encima de una fotografía puede leerse como *separados* o como
  *integrados*; comprueba cuál pretende el diseño.
- **Sugerencias del modelo.** Un modelo de lenguaje puede interpretar mal la
  relación, sobre todo con la ironía, la metáfora o un texto que remite a algo
  fuera de la imagen. Trata cada sugerencia como un borrador.
