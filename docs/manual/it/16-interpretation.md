# Testo di interpretazione e modelli {#interpretation}

Ciascuna delle tre metafunctions è accompagnata da un breve testo di
interpretazione, mostrato nella scheda **Interpretazione** in fondo alle
schede **Representational**, **Interactive** e **Compositional**. Il testo
mette in parole le etichette e le misure, nei termini dell’edizione che hai
scelto. È una bozza da leggere con spirito critico: è scritto a partire
dagli stessi indizi automatici delle etichette, e un modello linguistico può
aggiungere cose che l’immagine non mostra.

Le etichette non dipendono mai dal testo. SemioVis calcola ogni etichetta
con le proprie regole e i propri modelli di visione; il testo si limita a
descriverle.

## La scheda Interpretazione {#interpretation-card}

- Il testo vero e proprio.
- **Rigenera**: scrive di nuovo il testo. Prima che tu abbia modificato
  qualsiasi etichetta, esegue di nuovo l’analisi della metafunction; dopo una
  modifica, riscrive il testo a partire dalle etichette corrette.
- *Riscritto dopo le tue modifiche.* compare quando il testo segue la tua
  revisione; *Impossibile riscrivere il testo dopo le tue modifiche.* quando
  la riscrittura non è riuscita.
- Una riga che indica il motore che ha scritto il testo, per esempio
  *Scritto su questo computer dal modello locale · nulla inviato online.*
  oppure *Scritto da Google Gemini (cloud): le caratteristiche estratte e
  l’immagine sono state inviate al fornitore.* Quando era stato scelto un
  modello linguistico ma nessuno ha risposto, la riga dice che il testo è
  stato scritto con regole e perché, per esempio *Scritto con regole su
  questo computer: Anthropic Claude, il motore scelto, non ha risposto.* I
  testi provenienti da progetti salvati con SemioVis 2.1 o precedenti non
  registrano il motore: per questi la riga descrive l’impostazione.

Quando modifichi un’etichetta con **Modifica…**, il testo di quella
metafunction viene riscritto automaticamente (vedi [Confermare e modificare
un’etichetta](#confirm-change)). I campi di materiality e la relazione
immagine–testo non entrano in alcun testo, quindi modificarli non riscrive
nulla.

![La scheda Interpretazione dopo la modifica di un’etichetta, con la nota del testo riscritto e la riga del motore.](img/16-interpretation-card.png)

## I motori {#engines}

SemioVis può scrivere il testo con tre tipi di motore. Con l’impostazione
predefinita li prova in quest’ordine e usa il primo che risponde:

1. **Il modello locale**: un modello visione-linguaggio (Qwen3.5) che gira
   sul tuo computer, se lo hai scaricato in **Modelli**. Nulla lascia il tuo
   computer.
2. **Un modello cloud**, se hai inserito una tua chiave API nelle
   Impostazioni: Anthropic Claude, OpenAI, Google Gemini o Mistral, provati
   in quest’ordine tra quelli dotati di chiave. L’immagine e le
   caratteristiche misurate vengono inviate a quel fornitore (vedi [Che cosa
   viene inviato](#interpretation-sent)).
3. **Regole**: un testo strutturato composto da SemioVis stesso a partire
   dalle etichette, sempre disponibile, sul tuo computer.

Se un motore non riesce (nessuna risposta, un errore, un timeout), si prova
il successivo; ottieni sempre un testo.

L’intestazione della finestra mostra lo stato del modello locale in un
piccolo pulsante: *Modello locale pronto*, *Avvio del modello locale*,
*Download del modello …%*, *Nessun modello locale*, oppure *Testo a
regole* quando il motore è impostato sulle regole. Fai clic su di esso per
aprire **Modelli**.

### Scegliere il motore {#interpretation-engine}

In **Impostazioni**, sotto **Interpretazione**, il menu **Motore** offre:

- **Il migliore disponibile (modello locale, poi cloud, poi regole)**:
  l’ordine predefinito descritto sopra.
- **Solo modello locale**.
- **Solo regole (veloce, senza modello)**.
- **Anthropic Claude (cloud, serve una chiave)**, **Google Gemini (cloud,
  serve una chiave)**, **OpenAI (cloud, serve una chiave)**, **Mistral
  (cloud, serve una chiave)**: un solo fornitore.

Con un unico motore scelto, il testo a regole resta comunque la soluzione di
riserva se quel motore non può rispondere; la scheda lo segnala. Scegli
**Solo regole** quando ti servono testi identici ogni volta, o quando
l’immagine non deve essere elaborata da alcun modello linguistico.

La stessa impostazione del motore vale per il pulsante **Suggerisci** della
scheda **Text** (vedi [Il pulsante Suggerisci](#text-suggest)). Con **Solo
regole** non c’è alcun suggerimento.

### Il testo a regole {#interpretation-rules}

Le regole trasformano ogni etichetta in una o più frasi nei termini del
libro, per esempio la struttura e i ruoli, il contact e la distanza, oppure
la composizione e il reading path, e aggiungono il testo verbale
quando è presente. Sono scritte nei termini della 2ª edizione e riscritte per
la 3ª edizione quando è selezionata. Non guardano l’immagine al di là delle
misure e non possono notare nulla che sfugga alle etichette.

### Che cosa si chiede a un modello linguistico {#interpretation-prompt}

I modelli locali e cloud ricevono la stessa richiesta: le caratteristiche
misurate della metafunction come dati strutturati, il testo che hai scritto
in **Contesto per l’interprete** (vedi [Contesto](#context)), una nota su
quale edizione usare per i termini e l’istruzione di scrivere circa 150–200
parole di prosa accademica nella lingua dell’interfaccia (vedi
[Lingua](#language)), trattando le caratteristiche come indizi che
possono essere sbagliati. La richiesta di analisi include anche l’immagine.

## Che cosa viene inviato a un fornitore cloud {#interpretation-sent}

Solo quando è un motore cloud a scrivere il testo qualcosa lascia il tuo
computer. Per ogni metafunction, al fornitore parte una richiesta con:

- **durante l’analisi**: l’immagine, come JPEG della copia che SemioVis
  analizza (al massimo 1600 px sul lato lungo), le caratteristiche misurate
  di quella metafunction (etichette, nomi e riquadri dei participants,
  conteggi dei vectors, salience delle zone, conteggi del framing;
  per il testo compositional anche i primi blocchi di testo verbale, fino a
  600 caratteri), il tuo testo di contesto e le istruzioni;
- **dopo che hai modificato un’etichetta**: le caratteristiche corrette, il
  tuo testo di contesto e le istruzioni, senza l’immagine.

Analizzare un’immagine con un motore cloud comporta quindi l’invio
dell’immagine fino a tre volte, una per metafunction. **Suggerisci** nella
scheda **Text** invia un’ulteriore richiesta (vedi [Che cosa viene inviato
quando risponde un modello cloud](#text-suggest-privacy)).

Il nome del file, il file di progetto, le tue altre immagini e le tue chiavi
API per altri fornitori non vengono inviati. A ciò che ciascun fornitore
riceve si applicano le sue condizioni.

> **Nota.** In modalità predefinita, la riga del motore nella scheda riporta
> *Scritto dal miglior motore disponibile: …* quando il modello locale non è
> attivo. Se hai inserito una chiave cloud, significa che viene usato il
> modello cloud. Scegli **Solo modello locale** o **Solo regole** se le
> immagini devono restare sul tuo computer.

## Aggiungere una chiave cloud {#interpretation-keys}

1. Apri **Impostazioni** (l’ingranaggio in fondo alla barra laterale
   sinistra).
2. Sotto **Interpretazione**, trova il campo del fornitore: **Anthropic**,
   **Google Gemini**, **OpenAI** o **Mistral**. Il collegamento **ottieni una
   chiave** accanto a ciascuno apre la pagina del fornitore per crearne una.
3. Incolla la chiave e fai clic su **Salva**.

Le chiavi sono conservate nell’archivio delle credenziali del sistema
operativo (Portachiavi su macOS, Gestione credenziali su Windows), non in un
file, e vengono passate solo al motore di analisi di SemioVis sul tuo
computer, che le usa per chiamare il fornitore. Non vengono mai scritte nei
file di progetto né nelle esportazioni. Per rimuovere una chiave, svuota il
suo campo e fai clic su **Salva**.

Se l’archivio delle credenziali rifiuta la chiave, la finestra di dialogo
riporta *Non è stato possibile salvare le chiavi API nel portachiavi di
sistema.*

I modelli cloud usati in questa versione sono Claude Opus 5.5 (Anthropic),
GPT-4o (OpenAI), Gemini 2.5 Flash (Google) e Mistral Small (Mistral). L’uso
di un fornitore viene addebitato dal fornitore stesso sulla tua chiave.

## Modelli {#models}

La vista **Modelli** elenca i modelli che SemioVis esegue sul tuo computer.
La prima riga enuncia il principio: le immagini non lasciano mai il computer,
a meno che tu non scelga un interprete cloud.

![La vista Modelli con il modello 4B consigliato per questo computer e i modelli di analisi delle immagini caricati.](img/16-models-view.png)

### Il modello linguistico locale {#models-local}

La scheda **Interpretazione · modello linguistico locale** mostra lo stato
del modello (*Non attivo*, *Download in corso*, *Avvio*, *Pronto* o
*Errore*) e quanta memoria ha il computer. Sono offerte due varianti:

| Variante | Download | Uso |
|---|---|---|
| **Qwen3.5 4B (qualità migliore, consigliati 16 GB di RAM)** | 3,4 GB | Testi migliori; richiede più memoria |
| **Qwen3.5 2B (più veloce, per 8 GB di RAM)** | 1,9 GB | Più veloce, per computer con meno memoria |

La variante adatta al tuo computer è contrassegnata *consigliato qui*: il
modello 4B sui computer con 16 GB di memoria o più, il modello 2B sotto
questa soglia. La memoria indicata è quella installata, come dichiarata dal
produttore del computer. Entrambi sono rilasciati dal team Qwen con licenza
Apache-2.0.

Per installarne uno:

1. Apri **Modelli** e fai clic su **Scarica** accanto alla variante.
2. Una barra di avanzamento mostra il download. **Annulla** lo interrompe;
   un successivo **Scarica** riprende da dove si era fermato.
3. Al termine del download ne viene verificata l’integrità, il modello si
   avvia (*Avvio*) e dopo una breve attesa è *Pronto*. La variante viene
   contrassegnata *Installato* e *in uso*.

Da quel momento il modello si avvia in background ogni volta che SemioVis
si avvia. I file vengono scaricati da Hugging Face, solo quando fai clic su
**Scarica**.

Per liberare spazio sul disco, fai clic su **Rimuovi** accanto a una variante
installata e conferma: i suoi file vengono eliminati dal computer. Se era il
modello in uso, diventa in uso l’altra variante, se è installata; altrimenti
i testi vengono da un motore cloud o dalle regole. Puoi scaricarla di nuovo in
qualsiasi momento.

Se la vista riporta *L’esecutore del modello non è incluso in questa build*,
questa copia di SemioVis non può eseguire un modello locale: i testi
provengono dalle regole o da un motore cloud.

Un modello locale richiede tempo e memoria: scrivere i tre testi di
un’immagine può richiedere da pochi secondi a un minuto o più, a seconda del
computer.

### I modelli di visione {#models-vision}

La scheda **Analisi delle immagini** elenca i modelli su cui si basano le
etichette, con un pallino che indica se ciascuno è caricato. Sono tutti
inclusi nell’app e girano sul tuo computer.

| Riga in Modelli | Modello | Licenza | Usato per |
|---|---|---|---|
| **Oggetti e participants** | YOLOX-s | Apache-2.0 | Participants (80 classi di oggetti) |
| **Persone e posa del corpo** | RTMO-s | Apache-2.0 | Corpi e punti chiave: vectors delle braccia, inquadrature, rotazione del busto |
| **Volti e posa della testa** | YuNet | MIT | Volti e posa della testa: sguardo, eyelines, angolazioni |
| **Espressioni facciali** | FER+ | MIT | L’espressione mostrata da ciascun volto |
| **Profondità** | MiDaS v2.1 small | MIT | Quota di primo piano nella salience |
| **Testo verbale (OCR)** | PP-OCRv6 small | Apache-2.0 | La scheda **Text** |
| **Saliency appresa (facoltativa)** | UNISAL | Apache-2.0 | Il metodo di saliency appreso |

UNISAL è facoltativo e può mancare in una build; gli altri metodi di
saliency non ne hanno bisogno (vedi [La salience e la mappa di
saliency](#compositional-salience)). Le linee, il colore e gli altri metodi
di saliency vengono calcolati direttamente dai pixel, senza un modello.

SemioVis stesso è rilasciato con licenza MIT; ogni modello incluso è sotto
licenza Apache-2.0 o MIT.
