# Installare SemioVis {#install}

SemioVis funziona su:

- **macOS 14 (Sonoma) o successivo su Apple Silicon** (M1 e successivi);
- **Windows x64**.

Scarica il programma di installazione per il tuo sistema dalla pagina
Releases del repository GitHub del progetto. I nomi dei file contengono il
numero di versione:

| Sistema | File |
|---|---|
| macOS, Apple Silicon | `SemioVis_<version>_aarch64.dmg` |
| Windows x64 | `SemioVis_<version>_x64-setup.exe` |

I modelli di visione sono inclusi nel programma di installazione. Non serve
installare nient’altro, e per analizzare le immagini non servono né un
account né una connessione a internet.

## macOS {#install-macos}

SemioVis non è firmato con un certificato sviluppatore Apple, quindi al primo
avvio macOS lo blocca, a meno che tu non rimuova l’attributo di quarantena che
il browser ha applicato al file scaricato.

1. Apri il file `SemioVis_<version>_aarch64.dmg`.
2. Nella finestra che si apre, trascina **SemioVis** sulla cartella
   **Applicazioni**.
3. Nella stessa finestra, fai doppio clic su **Install SemioVis.command**. Si
   apre una finestra del Terminale che rimuove l’attributo di quarantena da
   `/Applications/SemioVis.app` e scrive *Done*. Premi un tasto qualsiasi per
   chiuderla.
4. Apri SemioVis dalla cartella Applicazioni o da Launchpad.

Se lo script segnala che `SemioVis.app` non è stato trovato in
`/Applications`, il passaggio 2 non è terminato: trascina l’app in
Applicazioni ed esegui di nuovo lo script.

> **Nota.** Puoi eseguire il passaggio 3 a mano. Apri il Terminale ed esegui
> `xattr -cr /Applications/SemioVis.app`. È esattamente ciò che fa lo script.
> Ripetilo dopo aver installato una nuova versione.

## Windows {#install-windows}

1. Esegui `SemioVis_<version>_x64-setup.exe`.
2. Windows SmartScreen potrebbe avvisare che l’editore è sconosciuto, perché
   il programma di installazione non ha una firma digitale. Fai clic su
   **Ulteriori informazioni**, poi su **Esegui comunque**.
3. Segui i passaggi del programma di installazione. SemioVis compare nel menu
   Start.

## Primo avvio {#first-start}

All’avvio, SemioVis lancia in background il proprio motore di analisi e
mostra **Avvio di SemioVis** con il messaggio *Caricamento del motore di
analisi…*. Di solito bastano pochi secondi. Al primo avvio dopo
l’installazione può volerci di più, e dopo 20 secondi il messaggio diventa
*Il primo avvio richiede più tempo, mentre il motore si inizializza…*.

La finestra principale si apre non appena il motore risponde. In quel momento
i modelli di visione potrebbero essere ancora in caricamento: se aggiungi
subito un’immagine, le sue analisi attendono che i modelli siano pronti e poi
partono da sole.

Se il motore non si avvia entro 90 secondi, la schermata mostra **Impossibile
avviare SemioVis**, il motivo e la **Cartella dei log**, dove il file
`backend.log` registra che cosa è successo. Vedi [Risoluzione dei
problemi](#troubleshooting).

I testi di interpretazione sono scritti dalle regole finché non scegli
altrimenti. Per farli scrivere da un modello linguistico, scarica il modello
locale nei **Modelli** (vedi [Modelli](#models)) oppure aggiungi una chiave
cloud nelle **Impostazioni** (vedi [Testo di interpretazione](#interpretation)).
Entrambe le cose sono facoltative.

## Dove SemioVis conserva i suoi file {#data-locations}

SemioVis conserva i file di lavoro nella cartella dei dati dell’applicazione,
che prende il nome dal suo identificatore `com.semiovis.desktop`:

| | macOS | Windows |
|---|---|---|
| Dati (copie caricate delle immagini, report generati, il modello linguistico locale in `llm`) | `~/Library/Application Support/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop` |
| Log (`backend.log`) | `~/Library/Logs/com.semiovis.desktop` | `%LOCALAPPDATA%\com.semiovis.desktop\logs` |

- Le copie delle tue immagini in `uploads` e i report in `reports` sono file
  di lavoro: all’avvio, SemioVis elimina quelli più vecchi di 24 ore. I file
  che conservi sono quelli che esporti (report, tabelle, file di progetto),
  salvati nella cartella Download.
- Il modello linguistico locale, se lo scarichi, occupa circa 1,9 GB
  (variante 2B) o 3,4 GB (variante 4B) nella cartella `llm` e vi rimane
  finché non lo rimuovi.
- Le chiavi API non sono salvate in queste cartelle ma nell’archivio delle
  credenziali del sistema (Portachiavi su macOS, Gestione credenziali su
  Windows), con il nome *SemioVis*.

> **Nota.** La sessione stessa (le immagini che hai aggiunto, i loro risultati
> e la tua revisione) è tenuta in memoria e non viene conservata quando esci.
> Per conservare il tuo lavoro, usa **Salva progetto** prima di chiudere
> l’app. Vedi [Progetti](#projects).

## Aggiornare {#updating}

Installa la nuova versione sopra la vecchia, nello stesso modo. Su macOS,
sostituisci l’app in Applicazioni ed esegui di nuovo **Install
SemioVis.command**. Le impostazioni, le chiavi e il modello locale scaricato
vengono mantenuti.

## Disinstallare {#uninstall}

**macOS**

1. Esci da SemioVis e trascina `SemioVis.app` da Applicazioni al Cestino.
2. Per rimuovere anche i suoi dati, elimina le cartelle
   `~/Library/Application Support/com.semiovis.desktop` e
   `~/Library/Logs/com.semiovis.desktop`. La prima contiene il modello
   linguistico locale, se lo hai scaricato.
3. Per rimuovere le chiavi API salvate, apri **Accesso Portachiavi** ed
   elimina le voci denominate *SemioVis*, oppure cancella le chiavi nelle
   **Impostazioni** prima di disinstallare.

**Windows**

1. Apri **Impostazioni → App → App installate**, trova SemioVis e scegli
   **Disinstalla**.
2. Per rimuovere anche i suoi dati, elimina la cartella
   `%LOCALAPPDATA%\com.semiovis.desktop`.
3. Per rimuovere le chiavi API salvate, apri **Gestione credenziali →
   Credenziali di Windows** ed elimina le voci di SemioVis, oppure cancella le
   chiavi nelle **Impostazioni** prima di disinstallare.

I file di progetto e le esportazioni salvati altrove non vengono toccati.
