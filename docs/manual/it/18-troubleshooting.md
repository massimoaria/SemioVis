# Risoluzione dei problemi e domande {#troubleshooting}

La maggior parte dei problemi lascia una traccia nel file di log
`backend.log`. La sua cartella è indicata nella schermata di errore quando
SemioVis non riesce ad avviarsi, ed è elencata in [Dove SemioVis conserva i
suoi file](#data-locations): su macOS `~/Library/Logs/com.semiovis.desktop`,
su Windows `%LOCALAPPDATA%\com.semiovis.desktop\logs`. Allegalo quando
segnali un problema.

## Installazione e avvio {#trouble-start}

### macOS dice che SemioVis “è danneggiata” o “non può essere aperta” {#macos-says-semiovis-is-damaged-or-cannot-be-opened}

L’app non è firmata digitalmente, e macOS blocca le app non firmate
provenienti da internet. Rimuovi l’attributo di quarantena: fai doppio clic
su **Install SemioVis.command** nell’immagine disco, oppure apri il Terminale
ed esegui `xattr -cr /Applications/SemioVis.app`. Ripeti l’operazione dopo
ogni aggiornamento. Vedi [macOS](#install-macos).

### Lo script Install SemioVis.command dice che l’app non è stata trovata {#the-install-semioviscommand-script-says-the-app-was-not-found}

Lo script cerca `/Applications/SemioVis.app`. Trascina prima SemioVis
dall’immagine disco nella cartella Applicazioni, poi esegui di nuovo lo
script. Se tieni l’app altrove, esegui `xattr -cr` su quel percorso nel
Terminale.

### Windows mostra “Windows ha protetto il PC” {#windows-shows-windows-protected-your-pc}

È l’avviso di SmartScreen per un programma di installazione di un editore
sconosciuto. Fai clic su **Ulteriori informazioni**, poi su **Esegui
comunque**.

### SemioVis resta a lungo su “Avvio di SemioVis” {#semiovis-stays-on-starting-semiovis-for-a-long-time}

Il primo avvio dopo l’installazione o un aggiornamento è più lento dei
successivi. Dopo 20 secondi il messaggio diventa *Il primo avvio richiede
più tempo, mentre il motore si inizializza…*. Attendi: gli avvii successivi
richiedono pochi secondi.

### SemioVis mostra “Impossibile avviare SemioVis” {#semiovis-shows-semiovis-could-not-start}

Il motore di analisi non ha risposto entro 90 secondi, oppure non è stato
possibile avviarlo. La schermata indica il motivo e la cartella dei log.
Chiudi SemioVis e aprilo di nuovo. Se l’errore si ripete, guarda la fine di
`backend.log` nella cartella dei log. Su macOS, verifica di aver rimosso
l’attributo di quarantena (vedi sopra): il motore è un programma separato
all’interno dell’app e viene bloccato allo stesso modo.

## Aggiungere immagini {#trouble-images}

### Un’immagine viene rifiutata {#an-image-is-refused}

Il messaggio accanto alla striscia delle miniature indica il motivo:

- *non è un’immagine*, *Il file non è un’immagine leggibile* oppure
  *Formato di immagine non supportato*: SemioVis legge JPEG, PNG, WebP, TIFF
  e BMP. Formati come HEIC (le foto dell’iPhone), GIF, SVG o PDF vanno prima
  convertiti, per esempio in JPEG.
- *File troppo grande (massimo 50 MB)* oppure *Immagine troppo grande
  (massimo 100 megapixel)*: riduci l’immagine prima di aggiungerla. L’analisi
  usa comunque al massimo 1600 pixel sul lato più lungo.

### Ho aggiunto una cartella e mancano alcuni file {#i-added-a-folder-and-some-files-are-missing}

Da una cartella vengono aggiunti solo i file immagine, sottocartelle
comprese; il messaggio indica quanti altri file sono stati ignorati. I file
immagine in un formato che SemioVis non sa leggere, come HEIC, vengono
rifiutati uno per uno con il relativo motivo (vedi sopra).

## Analisi {#trouble-analyses}

### La prima analisi dopo l’avvio richiede molto tempo {#the-first-analysis-after-starting-takes-a-long-time}

La finestra si apre prima che i modelli di visione abbiano finito di
caricarsi. Le analisi avviate in quel lasso di tempo attendono i modelli e
poi partono da sole; nel frattempo l’Inspector mostra *Analisi della
metafunzione …*. Le analisi successive richiedono pochi secondi ciascuna.

### Un’analisi non è riuscita {#an-analysis-failed}

L’Inspector mostra **L’analisi non è riuscita** con il motivo, e un pallino
rosso compare sulla scheda e sulla miniatura. Fai clic su **Riprova**. Due
motivi frequenti:

- *L’analisi ha richiesto troppo tempo ed è stata interrotta.*: una
  richiesta viene interrotta dopo due minuti. Può succedere su un computer
  lento mentre si analizzano molte immagini; riprova quando la coda è più
  corta.
- *Il motore di analisi non risponde.*: il motore si è arrestato. Se puoi,
  salva il tuo lavoro con **Salva progetto**, poi riavvia SemioVis.

### I risultati mostrano “Le impostazioni sono cambiate dopo questa analisi” {#results-show-settings-changed-since-this-analysis}

Hai modificato un’impostazione da cui il risultato dipende (edizione,
direzione di lettura, orientamento di codifica, griglia o metodo di
salienza), oppure hai aperto un progetto che le ha modificate. Il vecchio
risultato resta a schermo finché non viene ricalcolato. Fai clic su
**Aggiorna** nell’Inspector, oppure apri l’immagine dalla striscia delle
miniature o dalla tabella del Corpus: i risultati non aggiornati di
un’immagine vengono aggiornati quando la apri. Le tue conferme e modifiche
vengono conservate. Vedi [Impostazioni di analisi](#settings-analysis).

### Un partecipante, un volto o un vettore non è stato rilevato {#a-participant-a-face-or-a-vector-was-missed}

Il rilevamento è automatico e può mancare partecipanti piccoli, in parte
nascosti o insoliti. Nella scheda Rappresentazionale, disegna con l’editor il
partecipante o il vettore mancante; la struttura viene ricalcolata dal tuo
disegno. Un volto mancato non può essere disegnato: imposta il **Contatto**
tramite i volti trovati e annota la differenza nei tuoi appunti. Vedi
[L’editor](#editor).

### L’etichetta dello sguardo è sbagliata anche se la persona mi guarda chiaramente {#the-gaze-label-is-wrong-although-the-person-clearly-looks-at-me}

Lo sguardo viene stimato dalla posa della testa, non dagli occhi. Una testa
girata di lato con gli occhi rivolti all’obiettivo viene letta come
*offerta* (*offer*). Modifica lo **Sguardo** di quel volto. Vedi [Il
significato interattivo](#interactive).

### La fotografia di un dipinto è etichettata “registrazione” {#a-photograph-of-a-painting-is-labelled-recording}

Come file, un dipinto riprodotto è una fotografia o una scansione. Modifica
la **Tecnologia di produzione** in *A mano*. Vedi
[Materialità](#materiality).

### La scheda Materialità o Testo mi chiede di eseguire di nuovo l’analisi {#the-materiality-or-text-tab-asks-me-to-run-the-analysis-again}

Il risultato è stato calcolato da una versione precedente di SemioVis, o
proviene da un file di progetto precedente, che non misurava la materialità
o il testo verbale. Esegui di nuovo l’analisi composizionale: **Rigenera**
nella scheda Interpretazione della scheda Composizionale lo fa, purché tu non
abbia modificato un’etichetta composizionale (altrimenti riscrive solo il
testo).

### Ho scelto la salienza appresa ma non è cambiato nulla {#i-chose-learned-saliency-but-nothing-changed}

Il modello di salienza appreso (UNISAL) è facoltativo. Quando non fa parte
della tua installazione, SemioVis usa al suo posto il residuo spettrale, e
la scheda **Composizionale** lo segnala sotto **Valore informativo per
zona**. **Modelli** elenca *Salienza appresa (facoltativa)* con un pallino
grigio quando non è caricata.

## Testo verbale {#trouble-text}

### La scheda Testo dice che non è stato trovato testo, ma il testo c’è {#the-text-tab-says-no-text-was-found-but-there-is-text}

Il lettore di testo gestisce meglio la scrittura latina stampata. Scrittura a
mano, caratteri curvi, stilizzati o decorativi e corpi molto piccoli vengono
spesso persi o letti male, e pochi caratteri isolati non vengono contati come
testo. Le quattro etichette di collocazione hanno bisogno di testo su cui
lavorare, quindi per quell’immagine non vengono proposte; puoi comunque
annotare il testo in **Contesto per l’interprete**. Vedi [Testo verbale e
immagine](#text).

### Il testo letto contiene errori {#the-text-that-was-read-contains-errors}

Il testo è mostrato solo a titolo di riferimento; non può essere modificato.
Le righe lette con bassa confidenza appaiono in grigio. Verifica e correggi
le etichette (**Ideale–Reale**, **Dato–Nuovo**, **Incorniciatura tra testo e
immagine**, **Elemento più saliente**), non il testo.

### La scheda Testo dice che il lettore di testo non è installato {#the-text-tab-says-the-text-reader-is-not-installed}

Il modello OCR è incluso nell’app. Se manca, l’installazione è incompleta:
reinstalla SemioVis. **Modelli** mostra se *Testo verbale (OCR)* è caricato.

### Non c’è il pulsante Suggerisci per la relazione immagine–testo {#there-is-no-suggest-button-for-the-imagetext-relation}

**Suggerisci** ha bisogno di un modello linguistico: il modello locale in
esecuzione, oppure una chiave cloud nelle **Impostazioni**, e un motore
diverso da **Solo regole**. In mancanza di questo la scheda riporta *Per
avere un suggerimento, installa il modello locale (Modelli) o aggiungi una
chiave cloud (Impostazioni).* Puoi sempre codificare la relazione a mano.

## Testo di interpretazione {#trouble-interpretation}

### L’interpretazione sembra un elenco di etichette {#the-interpretation-reads-like-a-list-of-labels}

È stata scritta con le regole. Succede quando non è disponibile alcun
modello linguistico, o quando il motore scelto non ha risposto: SemioVis
ripiega allora sulle regole, così che un testo ci sia sempre. Controlla:

- il pulsante di stato nell’intestazione: **Nessun modello locale** significa
  che il modello locale non è installato o non è attivo. Scaricalo in
  **Modelli**;
- il **Motore** nelle **Impostazioni**, e che la chiave per un motore cloud
  sia inserita e valida;
- la tua connessione a internet, per un motore cloud.

Poi fai clic su **Rigenera**. Una chiamata non riuscita a un fornitore cloud
viene registrata in `backend.log`.

### La nota dice che il motore scelto non ha risposto {#the-note-says-the-chosen-engine-did-not-answer}

Il testo è stato scritto con le regole perché il modello linguistico che hai
scelto non ha risposto. Controlla i punti qui sopra, poi fai clic su
**Rigenera**.

### Il testo non è stato riscritto dopo che ho modificato un’etichetta {#the-text-was-not-rewritten-after-i-changed-a-label}

Le modifiche a **Tecnologia di produzione**, **Superficie** e alla relazione
immagine–testo non riscrivono mai il testo: non ne fanno parte. Per le altre
etichette, se la scheda riporta *Impossibile riscrivere il testo dopo le tue
modifiche.*, fai clic su **Rigenera**. Vedi [L’interpretazione segue le tue
modifiche](#rewrite).

### Il download del modello locale si è interrotto o non è riuscito {#the-local-model-download-stopped-or-failed}

Il download richiede una connessione a internet e 2–4 GB di spazio libero su
disco. L’errore viene mostrato in **Modelli**; fai di nuovo clic su
**Scarica**. **Annulla** interrompe un download in corso. Vedi
[Modelli](#models).

## Sessioni e file {#trouble-files}

### Ho chiuso SemioVis e le mie immagini sono sparite {#i-quit-semiovis-and-my-images-are-gone}

La sessione non viene conservata quando esci. Solo i file di progetto
conservano immagini, risultati e revisione: salvane uno con **Salva
progetto** nella vista Corpus prima di chiudere. Vedi [Progetti e secondi
codificatori](#projects).

### Aprire un progetto non ha ripristinato la mia revisione di un’immagine {#opening-a-project-did-not-bring-back-my-review-of-an-image}

Un’immagine già presente nella sessione non viene aggiunta di nuovo, quindi
viene mantenuta la versione della sessione, con la sua revisione attuale. Il
messaggio sotto **Apri progetto** elenca queste immagini. Per ottenere la
versione del progetto, rimuovi l’immagine dalla striscia delle miniature e
apri di nuovo il progetto.

### Le mie impostazioni sono cambiate dopo aver aperto un progetto {#my-settings-changed-after-opening-a-project}

Un progetto porta con sé le sue impostazioni di analisi, così che i suoi
risultati restino attuali. Il messaggio sotto **Apri progetto** elenca le
impostazioni riprese dal progetto. Se serve, ripristinale nelle
**Impostazioni**.

### Dove sono i miei report e le mie esportazioni? {#where-are-my-reports-and-exports}

Nella cartella Download. I report prendono il nome dall’immagine
(`<image>_semiovis.pdf`, `.docx` o `.html`), le esportazioni dal loro
contenuto e dalla data (`semiovis_corpus_<date>.csv`). Vedi
[Esportazioni](#exports) e [Report](#reports).

### SemioVis invia le mie immagini da qualche parte? {#does-semiovis-send-my-images-anywhere}

No, a meno che tu non usi un motore cloud. Tutta l’analisi delle immagini
avviene sul tuo computer. Con un motore cloud, l’immagine, le sue
caratteristiche misurate e il tuo contesto vengono inviati a quel fornitore
per scrivere il testo di interpretazione o suggerire la relazione
immagine–testo. Vedi [Privacy](#privacy).
