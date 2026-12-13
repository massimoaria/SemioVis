# Revisione e correzione delle etichette {#review}

SemioVis propone; tu decidi. Ogni classificazione nell’Inspector può essere
confermata o modificata, e la lettura rappresentazionale può essere corretta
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

![Un’etichetta nella scheda Interattiva dopo una modifica: lo stato Modificato da te, l’etichetta automatica sotto e il pulsante che la ripristina.](img/11-changed-label.png)

1. Leggi il valore. Per l’etichetta principale di una scheda (Struttura,
   Composizione, Tecnologia di produzione) segue una definizione di una riga
   con la pagina del libro.
2. Fai clic su **Conferma** se il valore è corretto. Lo stato diventa
   *Confermato da te* e il pulsante **Conferma** scompare.
3. Fai clic su **Modifica…** se è sbagliato. Si apre un elenco con tutti i
   valori che il campo può assumere; quello automatico è contrassegnato
   *(automatico)*. Scegli un valore.
4. Lo stato diventa *Modificato da te*, e una riga sottostante conserva il
   valore automatico, per esempio *Etichetta automatica: Offerta*.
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
| *Dalle tue modifiche* | (solo Struttura) il valore segue i partecipanti e i vettori che hai modificato; vedi [L’editor](#editor) |
| *Suggerita, indizi abbastanza chiari* / *Suggerita, indizi deboli* | (solo Tecnologia di produzione) il suggerimento automatico, con il grado di chiarezza degli indizi presenti nel file |

### Quali etichette si possono revisionare {#reviewable-labels}

| Scheda | Etichette con Conferma e Modifica… |
|---|---|
| **Rappresentazionale** | **Struttura** |
| **Interattiva** | **Sguardo** di ciascun volto; **Distanza sociale (figura principale)**, quando è stato possibile misurare una distanza; **Angolazione verticale**; **Angolazione orizzontale** |
| **Composizionale** | **Composizione**; **Percorso di lettura** |
| **Materialità** | **Tecnologia di produzione** |
| **Testo** | **Ideale–Reale**; **Dato–Nuovo**; **Incorniciatura tra testo e immagine**; **Elemento più saliente** |

Alcuni elementi si codificano in modo diverso:

- Il **Contatto** (*contact*) nella scheda Interattiva non si imposta
  direttamente. Segue la maggioranza delle etichette **Sguardo** dei volti,
  quindi modifica lo sguardo dei volti.
- La **Superficie** (*surface*) nella scheda Materialità è un semplice
  elenco (**Non impostato**, Carta, Tela, Muro, Schermo, Cartellone,
  Confezione, Tessuto, Altro). Il file non può rivelare la superficie, quindi
  non c’è un valore automatico da confermare.
- Anche la **Relazione immagine–testo** nella scheda Testo (**Status**,
  **Relazione logico-semantica**, **Barthes**) non ha valore automatico.
  Scegli ciascun valore dal suo elenco, oppure chiedi a un modello con
  **Suggerisci** e poi **Accetta** o **Chiudi** la sua proposta. Vedi
  [Testo verbale e immagine](#text).
- L’**Orientamento di codifica** (*coding orientation*) nella scheda
  Interattiva è un’impostazione, non un’etichetta: modificarlo avvia una
  nuova analisi dell’immagine. Vedi
  [Orientamento di codifica](#coding-orientation).
- Il colore non ha etichette revisionabili: i suoi tratti sono misure.

Le categorie che SemioVis non rileva mai si raggiungono tramite
**Modifica…**. L’elenco **Struttura** contiene tutti i tipi narrativi e
concettuali, compresi i processi mentali, di parola (verbali nella 2ª
edizione) e di conversione, che solo tu puoi impostare. Nella 3ª edizione
l’elenco **Composizione** offre ancora *Centrata · circolare (2ª ed.)*,
segnalata come categoria della 2ª edizione.

### L’interpretazione segue le tue modifiche {#rewrite}

Quando modifichi un’etichetta, SemioVis invia il risultato corretto al
motore di interpretazione e il testo di quella metafunzione viene riscritto
nei tuoi termini. Mentre viene scritto, il testo appare in grigio; al termine
la scheda riporta *Riscritto dopo le tue modifiche.* Se il motore non riesce
a scriverlo, la scheda riporta *Impossibile riscrivere il testo dopo le tue
modifiche.*; fai clic su **Rigenera** per riprovare.

Due tipi di campo non avviano una riscrittura, perché non fanno parte di
alcun testo di interpretazione:

- i campi di materialità: **Tecnologia di produzione** e **Superficie**;
- i campi della relazione immagine–testo: **Status**, **Relazione
  logico-semantica** e **Barthes**.

Le quattro etichette di collocazione del testo verbale (**Ideale–Reale**,
**Dato–Nuovo**, **Incorniciatura tra testo e immagine**, **Elemento più
saliente**) appartengono alla lettura composizionale, quindi modificarle
riscrive il testo composizionale.

Confermare un’etichetta non riscrive mai nulla: il testo è già coerente con
essa.

> **Nota.** Se torni al valore automatico per tutti i campi modificati di una
> metafunzione, il testo riscritto viene eliminato e ritorna il testo
> originale.

### Dove compare la revisione {#review-appears}

- **Vista Report**: *La tua revisione: N etichette modificate, M
  confermate*, seguita da un riepilogo delle tue modifiche a partecipanti e
  vettori. Il report segnala quali etichette hai impostato tu e quali la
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

## L’editor: partecipanti, vettori e linee dello sguardo {#editor}

La lettura rappresentazionale dipende da ciò che i rilevatori hanno trovato:
un *partecipante* (*participant*) mancato o un braccio non rilevato possono
trasformare un’immagine transazionale in una non transazionale. Invece di
limitarti a sovrascrivere l’etichetta **Struttura**, puoi correggere gli
elementi da cui viene calcolata. Dopo ogni intervento SemioVis ricalcola la
struttura e i ruoli con le stesse regole dell’analisi automatica e riscrive
il testo rappresentazionale.

L’editor lavora nella scheda **Rappresentazionale**. In alto a sinistra
dell’immagine compare una barra degli strumenti:

| Strumento | Uso |
|---|---|
| **Osserva** | la modalità normale: scorri per ingrandire, trascina per spostarti |
| **Partecipante** | trascina un riquadro attorno a un partecipante sfuggito alla macchina |
| **Azione** | trascina dall’*Attore* (*Actor*) alla *Meta* (*Goal*): un braccio, uno strumento, una linea di movimento |
| **Sguardo** | trascina dagli occhi del *Reagente* (*Reacter*) a ciò che guarda |

Mentre è attivo uno strumento di disegno, un suggerimento sotto la barra
ripete che cosa fare. Premi **Esc** per smettere di disegnare e tornare a
**Osserva**. Un clic breve non fa nulla: si disegna solo trascinando.

![La barra degli strumenti di modifica con lo strumento Azione selezionato, pronta a disegnare un vettore da un partecipante a un altro.](img/11-editor.png)

### Aggiungere un partecipante {#add-participant}

1. Seleziona **Partecipante** (oppure fai clic su **Inizia** nel
   suggerimento sotto l’etichetta Struttura).
2. Trascina un riquadro attorno alla persona, all’animale o all’oggetto.
3. Il nuovo partecipante compare nell’elenco **Partecipanti** come
   *partecipante*, contrassegnato *aggiunto da te*. Per impostazione
   predefinita è una persona.
4. Fai clic sulla sua icona a matita per assegnargli un nome e un tipo
   (**Persona**, **Animale**, **Oggetto**). Premi Invio o fai clic altrove
   per mantenere il nome.

### Disegnare un’azione o una linea dello sguardo {#draw-vector}

1. Seleziona **Azione** o **Sguardo**.
2. Premi sul partecipante da cui parte il *vettore* (*vector*) (l’Attore, o
   gli occhi del Reagente) e trascina fino al partecipante che raggiunge (la
   Meta, o il *Fenomeno*, *Phenomenon*). Rilascia.
3. Il vettore viene collegato al partecipante sotto il punto di partenza e a
   quello sotto il punto d’arrivo. Dove i riquadri si sovrappongono, si usa
   il riquadro più piccolo sotto il punto. Un vettore che non termina su
   alcun partecipante non ha Meta né Fenomeno, come in un’azione non
   transazionale.
4. Il vettore compare nell’elenco **Vettori** come *Azione (disegnato da te)* o
   *Linea dello sguardo (disegnato da te)*, con i due partecipanti che collega.

Disegna prima i partecipanti, poi i vettori tra di essi.

### Rimuovere, rinominare e assegnare i ruoli {#edit-participants}

Nell’elenco **Partecipanti**:

- l’icona a matita apre l’editor del partecipante: nome, tipo e **Ruoli**;
- l’icona del cestino rimuove il partecipante. I vettori che puntavano a lui
  perdono quell’estremità.

Nell’elenco **Vettori**, l’icona del cestino rimuove un vettore, automatico o
disegnato.

I ruoli (Attore, Meta, Reagente, Fenomeno, *Portatore* (*Carrier*),
*Attributo possessivo* (*Possessive Attribute*), *Attributo simbolico*
(*Symbolic Attribute*)) di norma derivano dai vettori, e l’editor indica
*Ruoli (dai vettori)*. Fai clic su un ruolo per attivarlo o disattivarlo: da
quel momento i ruoli del partecipante sono *impostati da te* e vengono
mantenuti quando la struttura viene ricalcolata. **Torna ai ruoli dai
vettori** ripristina i ruoli calcolati.

### Seguire e scartare le tue modifiche {#discard-edits}

Dopo il primo intervento, un riquadro sotto l’etichetta Struttura riporta
**Modificato da te**, con un riepilogo come *1 partecipante aggiunto, 1
vettore disegnato*, e lo stato del ricalcolo: *Ricalcolo della struttura…*,
*Struttura e ruoli seguono le tue modifiche.* oppure, in caso di errore,
*Impossibile ricalcolare la struttura; modifica di nuovo per riprovare.*
L’etichetta Struttura mostra lo stato *Dalle tue modifiche*.

**Scarta** elimina tutti gli interventi e ripristina i partecipanti e i
vettori automatici. L’operazione non può essere annullata.

Interventi e modifiche delle etichette si combinano: prima vengono applicati
gli interventi, poi l’eventuale valore scelto con **Modifica…** per la
Struttura. Se modifichi la Struttura a mano, quel valore prevale su quello
ricalcolato dai tuoi interventi.

Gli interventi sono elencati nel report, nella colonna `editor_changes` del
CSV e nel CSV dei partecipanti, dove i partecipanti disegnati da te hanno
`added_by_analyst` impostato a 1.
