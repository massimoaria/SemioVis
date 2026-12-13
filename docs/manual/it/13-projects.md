# Progetti e secondi codificatori {#projects}

SemioVis non conserva la sessione quando esci. Per conservare il tuo lavoro,
o per passare un corpus a un altro analista, salvalo come *progetto*: un
unico file con estensione `.semiovis.json`.

## Che cosa contiene un progetto {#project-contents}

Un file di progetto contiene, per ogni immagine della sessione:

- l’immagine stessa, incorporata nel file;
- il **Contesto per l’interprete**;
- i risultati completati delle tre analisi (le analisi ancora in corso, o
  non riuscite, non vengono salvate);
- la tua revisione: le etichette che hai confermato, quelle che hai
  modificato e i tuoi interventi su partecipanti e vettori;
- i testi di interpretazione riscritti dopo le tue modifiche.

Registra inoltre le impostazioni di analisi con cui i risultati sono stati
calcolati: edizione, metodo di salienza, griglia, orientamento di codifica e
direzione di lettura.

Un file di progetto non contiene mai chiavi API né la scelta del motore di
interpretazione. Poiché le immagini sono incorporate, un file di progetto è
più grande dei file immagine che contiene.

## Salvare un progetto {#save-project}

1. Apri **Corpus** nella barra laterale.
2. Fai clic su **Salva progetto**. Il pulsante è disponibile non appena la
   sessione contiene almeno un’immagine.
3. Il file viene salvato nella cartella Download come
   `semiovis_project_<date>.semiovis.json`. Rinominalo e spostalo dove
   conservi i tuoi dati di ricerca.

Salva di nuovo ogni volta che vuoi una nuova copia: ogni salvataggio scrive
un nuovo file con l’intera sessione.

## Aprire un progetto {#open-project}

1. Fai clic su **Apri progetto**, nella schermata iniziale di **Analisi** o
   nella vista **Corpus**.
2. Scegli un file `.semiovis.json`.
3. SemioVis aggiunge le immagini del progetto alla sessione, ripristina
   risultati, revisione e interventi, e apre la prima immagine in
   **Analisi**. Nulla viene analizzato di nuovo.

Se il progetto è stato salvato con impostazioni di analisi diverse, SemioVis
adotta le impostazioni del progetto, così che i suoi risultati restino
attuali, e lo segnala con un breve messaggio, per esempio *Impostazioni di
analisi riprese dal progetto: edizione: 2ª edizione, griglia: 2 × 2*. Queste
diventano le tue impostazioni per il resto della sessione e oltre:
controllale in **Impostazioni** prima di analizzare nuove immagini.

> **Nota.** Aprire un progetto aggiunge immagini alla sessione; non la
> sostituisce. Un’immagine già presente nella sessione (lo stesso file) non
> viene aggiunta di nuovo: resta com’è, con la tua revisione attuale, e il
> messaggio la elenca sotto *Già in questa sessione, non aggiunte di nuovo*.
> Per lavorare su un progetto da solo, aprilo subito dopo aver avviato
> SemioVis, oppure rimuovi prima le altre immagini dalla striscia delle
> miniature.

Se un’immagine non può essere ripristinata, il suo nome e il motivo
compaiono sotto i pulsanti; le altre immagini vengono aperte. Un file che non
è un progetto produce *Questo non è un file di progetto SemioVis*. Un
progetto salvato da una versione più recente di SemioVis produce *Questo
progetto è stato salvato da una versione più recente di SemioVis*: aggiorna
l’app per aprirlo.

## Affidare un corpus a un secondo codificatore {#second-coder}

Il file di progetto è il modo per condividere un corpus: al secondo
codificatore servono solo SemioVis e il file, non le immagini originali.

Ciò che vede il secondo codificatore dipende da quando salvi. Un progetto
porta con sé la tua revisione, quindi un codificatore che apre un progetto
che hai già revisionato vede le tue etichette contrassegnate *Modificato da
te* e *Confermato da te*, e la sua codifica non sarebbe più indipendente.
Per una seconda codifica alla cieca:

1. Aggiungi le immagini e lascia che tutte le analisi terminino. **Analizza
   tutte** nella vista Corpus esegue quelle mancanti.
2. Prima di revisionare qualsiasi cosa, fai clic su **Salva progetto**.
   Questo file contiene solo le etichette automatiche. Consegnalo al secondo
   codificatore.
3. Revisiona le etichette nella tua sessione e salva il tuo progetto come
   file separato.
4. Il secondo codificatore apre il file che gli hai dato, subito dopo aver
   avviato SemioVis, conferma o modifica ogni etichetta senza vedere la tua
   revisione e salva il proprio progetto.
5. Confronta le codifiche in [Affidabilità](#reliability): con il tuo
   progetto revisionato aperto, mantieni *SemioVis, etichette automatiche* e
   *Questa sessione*, e fai clic su **Aggiungi il file di progetto di un
   codificatore** per aggiungere il file del secondo codificatore.

Concordate in anticipo l’edizione e le altre impostazioni di analisi.
Viaggiano con il progetto, e la vista Affidabilità avverte quando le
impostazioni dei codificatori differiscono.

Chiedi al secondo codificatore di confermare le etichette con cui è
d’accordo, invece di lasciarle intatte. Per impostazione predefinita le
statistiche di affidabilità contano solo le etichette che un codificatore ha
confermato o modificato: un’etichetta non toccata non è un giudizio.

> **Nota.** Un secondo codificatore può anche partire dalle immagini stesse,
> senza alcun progetto, e analizzarle nella propria sessione. La vista
> Affidabilità abbina le immagini in base al contenuto, o al nome del file
> quando il contenuto differisce.
