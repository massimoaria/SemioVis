# Revisione e correzione delle etichette {#review}

SemioVis propone; tu decidi. Ogni classificazione nell’Inspector può essere
confermata o modificata, e la lettura representational può essere corretta
disegnando sull’immagine. Le tue decisioni sono conservate separatamente dai
risultati automatici e applicate sopra di essi. Ciò ha tre conseguenze:

- eseguire di nuovo un’analisi, o aggiornarla dopo un cambio di
  impostazioni, non fa mai perdere la tua revisione;
- il valore automatico viene sempre conservato, quindi puoi tornarci;
- report, esportazioni e statistiche di affidabilità sanno distinguere le
  etichette impostate da te da quelle impostate dalla macchina.

## Conferma o modifica {#confirm-change}

Ogni etichetta revisionabile mostra il nome, il valore, uno stato e due
pulsanti.

![Un’etichetta nella scheda Interactive dopo una modifica: lo stato Modificato da te, l’etichetta automatica sotto e il pulsante che la ripristina.](img/11-changed-label.png)

1. Leggi il valore. Per l’etichetta principale di una scheda (Struttura,
   Composizione, Production technology) segue una definizione di una riga
   con la pagina del libro.
2. Fai clic su **Conferma** se il valore è corretto. Lo stato diventa
   *Confermato da te* e il pulsante **Conferma** scompare.
3. Fai clic su **Modifica…** se è sbagliato. Si apre un elenco con tutti i
   valori che il campo può assumere; quello automatico è contrassegnato
   *(automatico)*. Scegli un valore.
4. Lo stato diventa *Modificato da te*, e una riga sottostante conserva il
   valore automatico, per esempio *Etichetta automatica: Offer*.
5. Per annullare una modifica, fai clic sul pulsante con la freccia circolare
   (**Torna all’etichetta automatica**) accanto a **Modifica…**, oppure
   scegli nell’elenco il valore contrassegnato *(automatico)*. L’etichetta
   torna ad *Automatico*, non a *Confermato*.

Un’etichetta che modifichi dopo averla confermata perde la conferma: da quel
momento è *Modificato da te*.

### Le parole di stato {#status-words}

| Stato | Significato |
|---|---|
| *Automatico* | il valore calcolato da SemioVis, non ancora revisionato |
| *Confermato da te* | hai concordato con il valore automatico |
| *Modificato da te* | hai scelto un valore diverso |
| *Dalle tue modifiche* | (solo Struttura) il valore segue i participants e i vectors che hai modificato; vedi [L’editor](#editor) |
| *Suggerita, indizi abbastanza chiari* / *Suggerita, indizi deboli* | (solo Production technology) il suggerimento automatico, con il grado di chiarezza degli indizi presenti nel file |

### Quali etichette si possono revisionare {#reviewable-labels}

| Scheda | Etichette con Conferma e Modifica… |
|---|---|
| **Representational** | **Struttura** |
| **Interactive** | **Sguardo** di ciascun volto; **Social distance (figura principale)**, quando è stato possibile misurare una distanza; **Angolazione verticale**; **Angolazione orizzontale** |
| **Compositional** | **Composizione**; **Reading path** |
| **Materiality** | **Production technology** |
| **Text** | **Ideal–Real**; **Given–New**; **Framing tra testo e immagine**; **Elemento con più salience** |

Alcuni elementi si codificano in modo diverso:

- Il **Contact** nella scheda Interactive non si imposta
  direttamente. Segue la maggioranza delle etichette **Sguardo** dei volti,
  quindi modifica lo sguardo dei volti.
- La **Surface** nella scheda Materiality è un semplice
  elenco (**Non impostato**, Carta, Tela, Muro, Schermo, Cartellone,
  Confezione, Tessuto, Altro). Il file non può rivelare la surface, quindi
  non c’è un valore automatico da confermare.
- Anche la **Relazione immagine–testo** nella scheda Text (**Status**,
  **Relazione logico-semantica**, **Barthes**) non ha valore automatico.
  Scegli ciascun valore dal suo elenco, oppure chiedi a un modello con
  **Suggerisci** e poi **Accetta** o **Chiudi** la sua proposta. Vedi
  [Testo verbale e immagine](#text).
- Il **Coding orientation** nella scheda
  Interactive è un’impostazione, non un’etichetta: modificarlo avvia una
  nuova analisi dell’immagine. Vedi
  [Coding orientation](#coding-orientation).
- Il colore non ha etichette revisionabili: i suoi tratti sono misure.

Le categorie che SemioVis non rileva mai si raggiungono tramite
**Modifica…**. L’elenco **Struttura** contiene tutti i tipi narrative e
conceptual, compresi i processi mental, speech (verbal nella 2ª
edizione) e conversion, che solo tu puoi impostare. Nella 3ª edizione
l’elenco **Composizione** offre ancora *Centred · circular (2ª ed.)*,
segnalata come categoria della 2ª edizione.

### L’interpretazione segue le tue modifiche {#rewrite}

Quando modifichi un’etichetta, SemioVis invia il risultato corretto al
motore di interpretazione e il testo di quella metafunction viene riscritto
nei tuoi termini. Mentre viene scritto, il testo appare in grigio; al termine
la scheda riporta *Riscritto dopo le tue modifiche.* Se il motore non riesce
a scriverlo, la scheda riporta *Impossibile riscrivere il testo dopo le tue
modifiche.*; fai clic su **Rigenera** per riprovare.

Due tipi di campo non avviano una riscrittura, perché non fanno parte di
alcun testo di interpretazione:

- i campi di materiality: **Production technology** e **Surface**;
- i campi della relazione immagine–testo: **Status**, **Relazione
  logico-semantica** e **Barthes**.

Le quattro etichette di collocazione del testo verbale (**Ideal–Real**,
**Given–New**, **Framing tra testo e immagine**, **Elemento con più
salience**) appartengono alla lettura compositional, quindi modificarle
riscrive il testo compositional.

Confermare un’etichetta non riscrive mai nulla: il testo è già coerente con
essa.

> **Nota.** Se torni al valore automatico per tutti i campi modificati di una
> metafunction, il testo riscritto viene eliminato e ritorna il testo
> originale.

### Dove compare la revisione {#review-appears}

- **Vista Report**: *La tua revisione: N etichette modificate, M
  confermate*, seguita da un riepilogo delle tue modifiche a participants e
  vectors. Il report segnala quali etichette hai impostato tu e quali la
  macchina. Vedi [Report](#reports).
- **Corpus**: la colonna e il filtro **Revisione** (*Automatica*,
  *Confermata*, *Modificata da te*). Vedi [La tabella del corpus](#corpus-table).
- **Esportazione CSV**: le colonne `review`, `changed_fields` e
  `editor_changes`. Vedi [Esportazioni](#exports).
- I **file di progetto** conservano ogni conferma, modifica e intervento,
  oltre ai testi riscritti. Vedi [Progetti e secondi codificatori](#projects).
- **Affidabilità** conta, per impostazione predefinita, solo le etichette
  che un codificatore ha confermato o modificato. Vedi
  [Affidabilità](#reliability).

## L’editor: participants, vectors ed eyelines {#editor}

La lettura representational dipende da ciò che i rilevatori hanno trovato:
un *participant* mancato o un braccio non rilevato possono
trasformare un’immagine transactional in una non-transactional. Invece di
limitarti a sovrascrivere l’etichetta **Struttura**, puoi correggere gli
elementi da cui viene calcolata. Dopo ogni intervento SemioVis ricalcola la
struttura e i ruoli con le stesse regole dell’analisi automatica e riscrive
il testo representational.

L’editor lavora nella scheda **Representational**. In alto a sinistra
dell’immagine compare una barra degli strumenti:

| Strumento | Uso |
|---|---|
| **Osserva** | la modalità normale: scorri per ingrandire, trascina per spostarti |
| **Participant** | trascina un riquadro attorno a un participant sfuggito alla macchina |
| **Azione** | trascina dall’*Actor* al *Goal*: un braccio, uno strumento, una linea di movimento |
| **Sguardo** | trascina dagli occhi del *Reacter* a ciò che guarda |

Mentre è attivo uno strumento di disegno, un suggerimento sotto la barra
ripete che cosa fare. Premi **Esc** per smettere di disegnare e tornare a
**Osserva**. Un clic breve non fa nulla: si disegna solo trascinando.

![La barra degli strumenti di modifica con lo strumento Azione selezionato, pronta a disegnare un vector da un participant a un altro.](img/11-editor.png)

### Aggiungere un participant {#add-participant}

1. Seleziona **Participant** (oppure fai clic su **Inizia** nel
   suggerimento sotto l’etichetta Struttura).
2. Trascina un riquadro attorno alla persona, all’animale o all’oggetto.
3. Il nuovo participant compare nell’elenco **Participants** come
   *participant*, contrassegnato *aggiunto da te*. Per impostazione
   predefinita è una persona.
4. Fai clic sulla sua icona a matita per assegnargli un nome e un tipo
   (**Persona**, **Animale**, **Oggetto**). Premi Invio o fai clic altrove
   per mantenere il nome.

### Disegnare un’azione o un eyeline {#draw-vector}

1. Seleziona **Azione** o **Sguardo**.
2. Premi sul participant da cui parte il *vector* (l’Actor, o
   gli occhi del Reacter) e trascina fino al participant che raggiunge (il
   Goal, o il *Phenomenon*). Rilascia.
3. Il vector viene collegato al participant sotto il punto di partenza e a
   quello sotto il punto d’arrivo. Dove i riquadri si sovrappongono, si usa
   il riquadro più piccolo sotto il punto. Un vector che non termina su
   alcun participant non ha Goal né Phenomenon, come in un’azione
   non-transactional.
4. Il vector compare nell’elenco **Vectors** come *Azione (disegnato da te)* o
   *Eyeline (disegnato da te)*, con i due participants che collega.

Disegna prima i participants, poi i vectors tra di essi.

### Rimuovere, rinominare e assegnare i ruoli {#edit-participants}

Nell’elenco **Participants**:

- l’icona a matita apre l’editor del participant: nome, tipo e **Ruoli**;
- l’icona del cestino rimuove il participant. I vectors che puntavano a lui
  perdono quell’estremità.

Nell’elenco **Vectors**, l’icona del cestino rimuove un vector, automatico o
disegnato.

I ruoli (Actor, Goal, Reacter, Phenomenon, *Carrier*,
*Possessive Attribute*, *Symbolic Attribute*) di norma derivano dai
vectors, e l’editor indica *Ruoli (dai vectors)*. Fai clic su un ruolo per attivarlo o disattivarlo: da
quel momento i ruoli del participant sono *impostati da te* e vengono
mantenuti quando la struttura viene ricalcolata. **Torna ai ruoli dai
vectors** ripristina i ruoli calcolati.

### Seguire e scartare le tue modifiche {#discard-edits}

Dopo il primo intervento, un riquadro sotto l’etichetta Struttura riporta
**Modificato da te**, con un riepilogo come *1 participant aggiunto, 1
vector disegnato*, e lo stato del ricalcolo: *Ricalcolo della struttura…*,
*Struttura e ruoli seguono le tue modifiche.* oppure, in caso di errore,
*Impossibile ricalcolare la struttura; modifica di nuovo per riprovare.*
L’etichetta Struttura mostra lo stato *Dalle tue modifiche*.

**Scarta** elimina tutti gli interventi e ripristina i participants e i
vectors automatici. L’operazione non può essere annullata.

Interventi e modifiche delle etichette si combinano: prima vengono applicati
gli interventi, poi l’eventuale valore scelto con **Modifica…** per la
Struttura. Se modifichi la Struttura a mano, quel valore prevale su quello
ricalcolato dai tuoi interventi.

Gli interventi sono elencati nel report, nella colonna `editor_changes` del
CSV e nel CSV dei participants, dove i participants disegnati da te hanno
`added_by_analyst` impostato a 1.
