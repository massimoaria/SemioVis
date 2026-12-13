# Installing SemioVis {#install}

SemioVis runs on:

- **macOS 14 (Sonoma) or later on Apple Silicon** (M1 and later);
- **Windows x64**.

Download the installer for your system from the Releases page of the
project's GitHub repository. The file names carry the version number:

| System | File |
|---|---|
| macOS, Apple Silicon | `SemioVis_<version>_aarch64.dmg` |
| Windows x64 | `SemioVis_<version>_x64-setup.exe` |

The vision models are included in the installer. Nothing else needs to be
installed, and no account or internet connection is needed to analyse
images.

## macOS {#install-macos}

SemioVis is not signed with an Apple developer certificate, so macOS blocks
it the first time unless you remove the quarantine flag that the browser set
on the download.

1. Open the file `SemioVis_<version>_aarch64.dmg`.
2. Drag **SemioVis** onto the **Applications** folder in the window that
   opens.
3. In the same window, double-click **Install SemioVis.command**. A Terminal
   window opens, removes the quarantine flag from
   `/Applications/SemioVis.app` and reports *Done*. Press any key to close it.
4. Open SemioVis from the Applications folder or Launchpad.

If the script reports that `SemioVis.app` was not found in
`/Applications`, step 2 has not finished: drag the app to Applications and
run the script again.

> **Note.** You can do step 3 by hand. Open Terminal and run
> `xattr -cr /Applications/SemioVis.app`. This is exactly what the script
> does. Repeat it after installing a new version.

## Windows {#install-windows}

1. Run `SemioVis_<version>_x64-setup.exe`.
2. Windows SmartScreen may warn that the publisher is unknown, because the
   installer is not code-signed. Click **More info**, then **Run anyway**.
3. Follow the installer's steps. SemioVis appears in the Start menu.

## First start {#first-start}

When SemioVis starts, it launches its analysis engine in the background and
shows **Starting SemioVis** with the message *Loading the analysis
engine…*. This usually takes a few seconds. On the first launch after
installation it can take longer, and after 20 seconds the message changes to
*The first launch takes longer while the engine initialises…*.

The main window opens as soon as the engine answers. The vision models may
still be loading at that point: if you add an image straight away, its
analyses wait until the models are ready and then run on their own.

If the engine does not start within 90 seconds, the screen shows **SemioVis
could not start**, the reason, and the **Log folder** where the file
`backend.log` records what happened. See [Troubleshooting](#troubleshooting).

The interpretation texts are written from rules until you choose otherwise.
To have them written by a language model, either download the local model
in **Models** (see [Models](#models)) or add a cloud key in **Settings**
(see [Interpretation text](#interpretation)). Both are optional.

## Where SemioVis keeps its files {#data-locations}

SemioVis keeps working files in the application's data folder, named after
its identifier `com.semiovis.desktop`:

| | macOS | Windows |
|---|---|---|
| Data (uploaded copies of images, generated reports, the local language model in `llm`) | `~/Library/Application Support/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop` |
| Log (`backend.log`) | `~/Library/Logs/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop\logs` |

- The copies of your images in `uploads` and the reports in `reports` are
  working files: when SemioVis starts, it deletes those older than 24 hours.
  The files you keep are the ones you export (reports, tables, project
  files), which are saved to your Downloads folder.
- The local language model, if you download it, takes about 1.9 GB (2B
  variant) or 3.4 GB (4B variant) in the `llm` folder and stays there until
  you remove it.
- API keys are not stored in these folders but in the system credential
  store (Keychain on macOS, Credential Manager on Windows), under the name
  *SemioVis*.

> **Note.** The session itself (the images you added, their results and your
> review) is held in memory and is not kept when you quit. To keep your work,
> use **Save project** before closing the app. See [Projects](#projects).

## Updating {#updating}

Install the new version over the old one in the same way. On macOS, replace
the app in Applications and run **Install SemioVis.command** again. Your
settings, keys and the downloaded local model are kept.

## Uninstalling {#uninstall}

**macOS**

1. Quit SemioVis and drag `SemioVis.app` from Applications to the Bin.
2. To remove its data as well, delete the folders
   `~/Library/Application Support/com.semiovis.desktop` and
   `~/Library/Logs/com.semiovis.desktop`. The first one contains the local
   language model if you downloaded it.
3. To remove stored API keys, open **Keychain Access** and delete the
   entries named *SemioVis*, or clear the keys in **Settings** before
   uninstalling.

**Windows**

1. Open **Settings → Apps → Installed apps**, find SemioVis and choose
   **Uninstall**.
2. To remove its data as well, delete the folder
   `%LOCALAPPDATA%\com.semiovis.desktop`.
3. To remove stored API keys, open **Credential Manager → Windows
   Credentials** and delete the entries for SemioVis, or clear the keys in
   **Settings** before uninstalling.

Project files and exports you saved elsewhere are not affected.
