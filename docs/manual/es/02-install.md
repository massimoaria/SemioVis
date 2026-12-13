# Instalar SemioVis {#install}

SemioVis funciona en:

- **macOS 14 (Sonoma) o posterior en Apple Silicon** (M1 y posteriores);
- **Windows x64**.

Descarga el instalador para tu sistema desde la página Releases del
repositorio de GitHub del proyecto. Los nombres de archivo llevan el número
de versión:

| Sistema | Archivo |
|---|---|
| macOS, Apple Silicon | `SemioVis_<version>_aarch64.dmg` |
| Windows x64 | `SemioVis_<version>_x64-setup.exe` |

Los modelos de visión vienen incluidos en el instalador. No hay que instalar
nada más, y no se necesita cuenta ni conexión a internet para analizar
imágenes.

## macOS {#install-macos}

SemioVis no está firmado con un certificado de desarrollador de Apple, así
que macOS lo bloquea la primera vez, a menos que elimines la marca de
cuarentena que el navegador puso en la descarga.

1. Abre el archivo `SemioVis_<version>_aarch64.dmg`.
2. Arrastra **SemioVis** a la carpeta **Aplicaciones** en la ventana que se
   abre.
3. En esa misma ventana, haz doble clic en **Install SemioVis.command**. Se
   abre una ventana de Terminal, que elimina la marca de cuarentena de
   `/Applications/SemioVis.app` e indica *Done*. Pulsa cualquier tecla para
   cerrarla.
4. Abre SemioVis desde la carpeta Aplicaciones o desde Launchpad.

Si el script indica que no se encontró `SemioVis.app` en `/Applications`, el
paso 2 no ha terminado: arrastra la aplicación a Aplicaciones y vuelve a
ejecutar el script.

> **Nota.** Puedes hacer el paso 3 a mano. Abre Terminal y ejecuta
> `xattr -cr /Applications/SemioVis.app`. Es exactamente lo que hace el
> script. Repítelo después de instalar una versión nueva.

## Windows {#install-windows}

1. Ejecuta `SemioVis_<version>_x64-setup.exe`.
2. Windows SmartScreen puede advertir de que el editor es desconocido,
   porque el instalador no tiene firma de código. Haz clic en **Más
   información** y después en **Ejecutar de todas formas**.
3. Sigue los pasos del instalador. SemioVis aparece en el menú Inicio.

## Primer inicio {#first-start}

Al arrancar, SemioVis inicia su motor de análisis en segundo plano y muestra
**Iniciando SemioVis** con el mensaje *Cargando el motor de análisis…*.
Normalmente tarda unos segundos. En el primer inicio tras la instalación
puede tardar más y, pasados 20 segundos, el mensaje cambia a *El primer
inicio tarda más mientras se inicializa el motor…*.

La ventana principal se abre en cuanto el motor responde. En ese momento es
posible que los modelos de visión aún se estén cargando: si añades una
imagen enseguida, sus análisis esperan hasta que los modelos estén listos y
luego se ejecutan solos.

Si el motor no arranca en 90 segundos, la pantalla muestra **SemioVis no
pudo iniciarse**, el motivo y la **Carpeta de registros** donde el archivo
`backend.log` deja constancia de lo ocurrido. Consulta [Solución de
problemas](#troubleshooting).

Los textos de interpretación se redactan a partir de reglas hasta que elijas
otra cosa. Para que los redacte un modelo de lenguaje, descarga el modelo
local en **Modelos** (consulta [Modelos](#models)) o añade una clave de nube
en **Ajustes** (consulta [Texto de interpretación](#interpretation)). Ninguna
de las dos es obligatoria.

## Dónde guarda SemioVis sus archivos {#data-locations}

SemioVis guarda sus archivos de trabajo en la carpeta de datos de la
aplicación, que lleva el nombre de su identificador `com.semiovis.desktop`:

| | macOS | Windows |
|---|---|---|
| Datos (copias subidas de las imágenes, informes generados, el modelo de lenguaje local en `llm`) | `~/Library/Application Support/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop` |
| Registro (`backend.log`) | `~/Library/Logs/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop\logs` |

- Las copias de tus imágenes en `uploads` y los informes en `reports` son
  archivos de trabajo: al arrancar, SemioVis elimina los que tienen más de 24
  horas. Los archivos que conservas son los que exportas (informes, tablas,
  archivos de proyecto), que se guardan en tu carpeta Descargas.
- El modelo de lenguaje local, si lo descargas, ocupa unos 1,9 GB (variante
  2B) o 3,4 GB (variante 4B) en la carpeta `llm` y permanece allí hasta que
  lo elimines.
- Las claves API no se guardan en estas carpetas, sino en el almacén de
  credenciales del sistema (Llavero en macOS, Administrador de credenciales
  en Windows), con el nombre *SemioVis*.

> **Nota.** La sesión en sí (las imágenes que añadiste, sus resultados y tu
> revisión) se mantiene en memoria y no se conserva al salir. Para conservar
> tu trabajo, usa **Guardar proyecto** antes de cerrar la aplicación.
> Consulta [Proyectos](#projects).

## Actualizar {#updating}

Instala la versión nueva encima de la antigua de la misma manera. En macOS,
sustituye la aplicación en Aplicaciones y vuelve a ejecutar **Install
SemioVis.command**. Se conservan tus ajustes, tus claves y el modelo local
descargado.

## Desinstalar {#uninstall}

**macOS**

1. Sal de SemioVis y arrastra `SemioVis.app` desde Aplicaciones a la
   Papelera.
2. Para eliminar también sus datos, borra las carpetas
   `~/Library/Application Support/com.semiovis.desktop` y
   `~/Library/Logs/com.semiovis.desktop`. La primera contiene el modelo de
   lenguaje local, si lo descargaste.
3. Para eliminar las claves API guardadas, abre **Acceso a Llaveros** y
   borra las entradas llamadas *SemioVis*, o vacía las claves en **Ajustes**
   antes de desinstalar.

**Windows**

1. Abre **Configuración → Aplicaciones → Aplicaciones instaladas**, busca
   SemioVis y elige **Desinstalar**.
2. Para eliminar también sus datos, borra la carpeta
   `%LOCALAPPDATA%\com.semiovis.desktop`.
3. Para eliminar las claves API guardadas, abre **Administrador de
   credenciales → Credenciales de Windows** y borra las entradas de
   SemioVis, o vacía las claves en **Ajustes** antes de desinstalar.

Los archivos de proyecto y las exportaciones que guardaste en otro lugar no
se ven afectados.
