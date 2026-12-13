# Ajustes {#settings}

Abre el cuadro de diálogo de ajustes con el icono **Ajustes** al pie de la
barra lateral, o con **Cambiar…** bajo **Ajustes de análisis** en el panel
Capas. El cuadro de diálogo tiene dos grupos, **Análisis** e
**Interpretación**; el primero incluye también el **Idioma** de la
interfaz. Los cambios se aplican al hacer clic en **Guardar**;
**Cancelar** o la cruz cierran el cuadro de diálogo sin guardar.

![El cuadro de diálogo Ajustes con los grupos Análisis e Interpretación.](img/17-settings.png)

Los ajustes se conservan en tu ordenador de una sesión a otra. Las claves
API se guardan aparte, en el almacén de credenciales del sistema (consulta
[Claves API](#api-keys)).

## Análisis {#settings-analysis}

Estos cinco ajustes modifican los resultados. Cada resultado recuerda los
ajustes con los que se calculó. Cuando guardas un cambio:

- la imagen en pantalla se vuelve a analizar;
- las demás imágenes se ponen al día cuando las abres.

Tus confirmaciones y cambios se conservan y se aplican a los nuevos
resultados. El propio cuadro de diálogo lo indica: *Estos cambios actualizan
la imagen abierta; las demás se actualizan al abrirlas.*

| Ajuste | Afecta a |
|---|---|
| **Edición de Reading Images** | todos los análisis (términos, números de página, texto de interpretación) |
| **Dirección de lectura** | composicional (y color, materialidad, texto) |
| **Orientación de codificación** | interactiva |
| **Cuadrícula** | composicional (y color, materialidad, texto) |
| **Prominencia** | composicional (y color, materialidad, texto) |

Los archivos de proyecto registran estos cinco ajustes, y al abrir un
proyecto se adoptan (consulta [Abrir un proyecto](#open-project)).

### Idioma {#language}

**Idioma**, al principio del grupo, elige el idioma de la interfaz, de los
textos de interpretación y de los informes: English, Italiano, Français o
Español. En el primer inicio SemioVis sigue el idioma del sistema. No es uno
de los cinco ajustes anteriores: no cambia ninguna etiqueta, así que los
resultados no se vuelven a analizar. Los textos de interpretación escritos
en otro idioma se reescriben en el nuevo cuando abres su imagen. Los
términos del libro aparecen traducidos, con el original inglés en el
glosario y en las descripciones emergentes; las exportaciones CSV y JSON y
los archivos de proyecto conservan los códigos en inglés, de modo que se
pueden comparar los archivos de analistas que trabajan en idiomas
distintos.

### Edición {#edition}

**Edición de Reading Images** elige la edición que sigue SemioVis:

- **3.ª edición (2021): validez, oposicional** (predeterminada);
- **2.ª edición (2006): modalidad, polarizada**.

La edición cambia:

- los términos de la interfaz, los textos de interpretación y los informes:
  *validez* (*validity*) en lugar de modalidad (*modality*), *oposicional*
  (*oppositional*) en lugar de polarizada (*polarized*), *de habla*
  (*speech*) en lugar de verbal para el proceso verbal;
- los números de página que se indican junto a las etiquetas y en los
  informes;
- una regla: la 3.ª edición ya no cuenta lo *circular* como tipo de
  composición, solo como forma del recorrido de lectura (3.ª ed., p. 215).
  El rasgo del color *luminosidad* (*luminosity*) solo se trata en la
  3.ª edición.

Los códigos de las exportaciones CSV y JSON no cambian con la edición
(consulta [Cómo se escriben los valores](#csv-values)). Para las diferencias
en detalle, consulta [Dos ediciones del libro](#editions) y los capítulos
dedicados a cada metafunción.

### Dirección de lectura {#reading-direction}

La **Dirección de lectura** es **Izquierda → derecha** (predeterminada) o
**De derecha a izquierda (árabe, hebreo)**. El libro lee la izquierda de una
composición polarizada en horizontal como el Dado (*Given*) y la derecha
como el Nuevo (*New*) (2.ª ed., p. 181; 3.ª ed., pp. 185–190), una lectura
ligada a la escritura de izquierda a derecha. Con **De derecha a izquierda**
los dos lados se intercambian. Úsala para imágenes creadas para lectores de
escrituras que van de derecha a izquierda.

### Orientación de codificación {#coding-orientation}

La **Orientación de codificación** (*coding orientation*) fija el criterio
con el que se juzga la validez (modalidad) (2.ª ed., pp. 165–166; 3.ª ed.,
pp. 159–165):

- **Naturalista** (predeterminada): en qué medida la imagen se corresponde
  con lo que se vería a simple vista, como en la fotografía de prensa;
- **Sensorial**: el principio del placer de la publicidad y de las imágenes
  de comida y moda, donde el color intensificado aumenta la validez;
- **Tecnológico**: la utilidad práctica de un diagrama o un plano;
- **Abstracto**: la orientación científica o artística, donde la reducción a
  lo esencial aumenta la validez.

El mismo ajuste se ofrece como **Orientación de codificación** bajo el
perfil de validez en la pestaña Interactiva, donde se aplica de inmediato,
sin el cuadro de diálogo. Consulta [El significado interactivo](#interactive).

### Cuadrícula {#grid}

**Cuadrícula** divide la imagen en zonas de **3 × 3** (predeterminada) o
**2 × 2**. Las zonas se usan para el panel **Valor de la información por
zona**, la capa **Cuadrícula semiótica**, la temperatura del color por zona
y el CSV de zonas. El tipo de composición, en cambio, se decide sobre
tercios del mapa de prominencia, sea cual sea la cuadrícula elegida.
Consulta [El significado composicional](#compositional).

### Prominencia {#saliency}

**Prominencia** elige cómo se calcula el mapa de prominencia. El mapa
determina la prominencia (*salience*), el valor de la información
(*information value*) por zona y el recorrido de lectura (*reading path*).

- **Residuo espectral** (predeterminado): una medida rápida de lo que
  destaca respecto al resto de la imagen.
- **Itti–Koch**: el modelo clásico que combina contrastes de intensidad,
  color y orientación.
- **Aprendida (UNISAL, seguimiento ocular; modelo opcional)**: una red
  neuronal entrenada con datos de seguimiento ocular. Es un modelo opcional:
  cuando no está incluido en tu instalación, SemioVis usa en su lugar el
  residuo espectral y la pestaña **Composicional** lo indica. **Modelos**
  muestra si *Prominencia aprendida (opcional)* está cargado.

## Interpretación {#settings-interpretation}

### Motor {#engine}

**Motor** elige quién escribe los textos de interpretación:

| Opción | Comportamiento |
|---|---|
| **El mejor disponible (modelo local, luego nube, luego reglas)** | predeterminado: el modelo local si está en marcha; si no, el primer proveedor en la nube con clave; si no, las reglas |
| **Solo modelo local** | el modelo local; las reglas si no está en marcha |
| **Solo reglas (rápido, sin modelo)** | texto basado en reglas, escrito en este ordenador |
| **Anthropic Claude (nube, requiere clave)** | Claude, con tu clave de Anthropic |
| **Google Gemini (nube, requiere clave)** | Gemini, con tu clave de Google |
| **OpenAI (nube, requiere clave)** | OpenAI, con tu clave de OpenAI |
| **Mistral (nube, requiere clave)** | Mistral, con tu clave de Mistral |

Sea cual sea la elección, si el motor elegido no responde, el texto se
escribe a partir de reglas, de modo que siempre hay un texto. Los mismos
motores se usan para el botón **Sugerir** de la relación imagen–texto
(consulta [Texto e imagen](#text)); **Solo reglas** desactiva las
sugerencias. Consulta [Texto de interpretación](#interpretation).

El botón de estado de la cabecera muestra **Texto basado en reglas** cuando
el motor está configurado en solo reglas.

### Claves API {#api-keys}

Cuatro campos guardan tus propias claves de **Anthropic**, **Google
Gemini**, **OpenAI** y **Mistral**. Cada uno tiene un enlace **obtener una
clave** a la página de claves del proveedor. Todas son opcionales.

- Los motores en la nube envían al proveedor la imagen, las características
  medidas y tu contexto. El cuadro de diálogo lo indica: *Los motores en la
  nube envían al proveedor las características extraídas y la imagen.*
- Las claves se guardan en este ordenador, en el almacén de credenciales del
  sistema (Llavero en macOS, Administrador de credenciales en Windows), y
  solo se envían al motor de análisis que se ejecuta en tu ordenador. Nunca
  se escriben en los archivos de proyecto ni en las exportaciones.
- Para eliminar una clave, vacía su campo y haz clic en **Guardar**.

Si las claves no se pueden guardar, el cuadro de diálogo muestra *No se
pudieron guardar las claves API en el llavero del sistema.* y permanece
abierto. Si el motor de análisis no recibe los nuevos ajustes, muestra
*Guardado aquí, pero el motor de análisis no recibió el cambio. Se enviará
de nuevo en el próximo inicio.*
