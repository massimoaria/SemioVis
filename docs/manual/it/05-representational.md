# Significato representational {#representational}

La scheda **Representational** dell’Ispettore codifica ciò che l’immagine
mostra come accadere o come essere: chi sono i participants, se dei vectors
li collegano, e quindi se l’immagine è una struttura *narrative* o
*conceptual* (*Reading Images*, capp. 2–3). L’intestazione della scheda è
**Representational · Cap. 2–3**.

![La scheda Representational con un’immagine transactional, con i livelli Participants e Vectors di process attivi.](img/05-representational-tab.png)

## Che cosa mostra la scheda {#representational-tab}

Dall’alto verso il basso:

- **Struttura**: l’etichetta principale, per esempio *Narrative ·
  transactional* o *Conceptual · analytical*, con una definizione di una riga
  e la sua pagina nell’edizione scelta. Sotto ci sono i pulsanti **Conferma**
  e **Modifica…** (vedi [Confermare e modificare
  un’etichetta](#confirm-change)).
- Una riga che ti invita a disegnare ciò che la macchina non ha visto, con un
  collegamento **Inizia** che seleziona lo strumento del participant,
  oppure, quando hai modificato la rappresentazione, un riquadro
  **Modificato da te** (vedi [Modificare la
  rappresentazione](#representational-editing)).
- **Participants**: ogni participant rilevato o disegnato, prima persone e
  animali, poi oggetti, ciascun gruppo per confidenza. Ogni riga riporta
  l’etichetta, la confidenza del rilevamento (o *aggiunto da te*), i ruoli
  come piccole pastiglie, una matita per modificarlo e un cestino per
  rimuoverlo. Passando con il puntatore su una riga, il riquadro corrispondente
  si evidenzia sull’immagine.
- **Vectors**: i *process vectors*, ciascuno come
  *Azione*, *Eyeline* o *Linea tra participants*,
  seguito da *(disegnato da te)* se l’hai disegnato tu, e i due participants che collega
  (*nessuno* quando un’estremità è libera). Sotto l’elenco: **Altre linee
  diagonali** (linee che non collegano nessuno e non hanno alcun ruolo nella
  classificazione) e **Direzione dominante**.
- **Interpretazione**: il testo per questa metafunction (vedi [Testo di
  interpretazione e modelli](#interpretation)).
- **Tra le metafunctions**: una riga ciascuna per struttura, contact,
  distanza, angolazione, composizione e reading path. Fai clic su una
  riga per aprire la sua scheda.

Sull’immagine, i livelli **Participants**, **Vectors di process** e **Linee
diagonali** mostrano gli stessi elementi (vedi [Livelli](#layers)).

## Come SemioVis arriva all’etichetta {#representational-rules}

Le regole complete, con ogni soglia, sono nel [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md)
(*Representational meaning*). In sintesi:

**Participants.** Un rilevatore di oggetti trova persone, animali e oggetti
(80 classi di uso comune). Ogni riquadro diventa un participant. Volti e
corpi vengono associati ai riquadri delle persone che li contengono.

**Vectors.** SemioVis ne costruisce di tre tipi:

- un’*azione* da un braccio teso, individuato dai punti chiave del corpo;
- un *eyeline* da un volto girato rispetto all’osservatore,
  nella direzione della testa;
- una *linea* da un bordo diagonale marcato nell’immagine. Le linee
  orizzontali e verticali vengono scartate, perché appartengono per lo più
  all’ambientazione.

Un braccio o un eyeline *raggiunge* un participant quando il
suo raggio incontra un altro riquadro. Una linea conta solo quando unisce due
riquadri, almeno uno dei quali è una persona o un animale. Solo i vectors che
partono da un participant o lo raggiungono sono **process vectors**; per
una narrazione il libro richiede un vector che colleghi dei participants
(2ª ed., p. 59; 3ª ed., cap. 2).

Le **strutture narrative** vengono verificate in quest’ordine, e prevale la
prima che si applica:

| Etichetta | Che cosa cerca SemioVis | Pagine |
|---|---|---|
| Bidirectional | Due participants collegati da vectors in entrambe le direzioni | 2ª ed., p. 66; 3ª ed., pp. 61–62 |
| Transactional | Un vector d’azione da un Actor raggiunge un Goal | 2ª ed., pp. 64–66; 3ª ed., pp. 60–61 |
| Reactional | Un eyeline da un Reacter raggiunge un Phenomenon | 2ª ed., p. 67; 3ª ed., pp. 62–63 |
| Event | Un vector d’azione raggiunge un Goal ma non parte da nessun participant | 2ª ed., p. 64; 3ª ed., p. 60 |
| Non-transactional | I participants emettono braccia o eyelines che non raggiungono nessuno | 2ª ed., p. 63; 3ª ed., p. 59 |

Le **strutture conceptual** si usano quando non esiste alcun process
vector, verificate in quest’ordine:

| Etichetta | Che cosa cerca SemioVis | Pagine |
|---|---|---|
| Classificational | Tre o più participants dello stesso tipo e di dimensioni simili allineati in una riga o in una colonna, oppure cinque o più dello stesso tipo | 2ª ed., p. 79; 3ª ed., pp. 76–80 |
| Analytical | Un participant il cui riquadro ne contiene almeno due più piccoli: il Carrier e i suoi Possessive Attributes | 2ª ed., p. 87; 3ª ed., p. 83 |
| Symbolic | In tutti gli altri casi; il participant più grande è considerato il Carrier | 2ª ed., p. 105; 3ª ed., p. 102 |

Le soglie di dimensione, angolo e distanza alla base di questi test sono
scelte di SemioVis: il libro non dà numeri.

**Ruoli.** Actor e Goal derivano dai vectors d’azione, Reacter e Phenomenon
dagli eyelines, Carrier e Possessive Attribute dal test
analytical, e il solo Carrier da quello symbolic. In un’immagine
non-transactional chi emette il vector è Actor (braccio) o Reacter
(eyeline).

### Processi che solo tu puoi assegnare {#representational-analyst-only}

Tre processi narrative non vengono mai assegnati automaticamente, perché
dipendono da elementi che i rilevatori non vedono:

- **mental**: un fumetto di pensiero collega un Senser
  a un pensiero (2ª ed., p. 68; 3ª ed., pp. 63–64);
- **verbal** (2ª edizione) o **speech** (3ª
  edizione): un fumetto di dialogo collega un Sayer a un
  enunciato (2ª ed., p. 68; 3ª ed., pp. 63–64);
- **conversion**: una catena in cui un participant è Goal di
  un’azione e Actor della successiva (2ª ed., pp. 68–70; 3ª ed.,
  pp. 64–65).

Sceglili con **Modifica…** nel campo **Struttura**. Anche il ruolo
**Symbolic Attribute** si assegna solo a mano.

> **Nota.** Con la 3ª edizione selezionata il menu riporta *Narrative ·
> speech*; con la 2ª, *Narrative · verbal*. Il codice salvato è lo stesso,
> quindi progetti ed esportazioni restano confrontabili tra le edizioni.

## Rivedere l’etichetta {#representational-review}

Ci sono due modi per correggere questa scheda, e fanno cose diverse.

1. **Modificare solo l’etichetta.** Usa **Modifica…** su **Struttura** e
   scegli un altro valore. I participants e i vectors restano come sono;
   l’etichetta mostra *Modificato da te* e il valore automatico resta
   indicato sotto. L’interpretazione viene riscritta in base alla tua scelta.
2. **Correggere gli elementi.** Aggiungi, rimuovi o ridefinisci participants e
   vectors (vedi sotto). SemioVis ricalcola allora la struttura e i ruoli
   dalla tua versione, con le stesse regole dell’analisi automatica.

Usa il primo modo quando gli elementi sono corretti ma la lettura è diversa
(per esempio, un processo mental); usa il secondo quando la macchina ha
mancato o inventato un participant o un vector.

### Modificare la rappresentazione {#representational-editing}

Gli strumenti di disegno in alto a sinistra dell’immagine (**Participant**,
**Azione**, **Sguardo**, e **Osserva** per tornare allo spostamento) sono
descritti in [L’editor representational](#editor). Nell’Ispettore puoi
anche:

- fare clic sulla matita accanto a un participant per rinominarlo,
  impostarne il tipo (**Persona**, **Animale**, **Oggetto**) e attivare o
  disattivare i suoi ruoli: **Actor**, **Goal**, **Reacter**, **Phenomenon**,
  **Carrier**, **Possessive Attribute**, **Symbolic Attribute**. La
  legenda indica se i ruoli sono *(dai vectors)* o *(impostati da te)*;
  **Torna ai ruoli dai vectors** annulla la tua scelta;
- fare clic sul cestino accanto a un participant o a un vector per
  rimuoverlo.

Ogni modifica avvia un ricalcolo. Il riquadro **Modificato da te** riassume
che cosa hai cambiato (per esempio «1 participant aggiunto, 1 vector
disegnato») e mostra *Ricalcolo della struttura…* mentre lavora. Il campo
**Struttura** mostra poi lo stato *Dalle tue modifiche*. **Scarta** torna ai
participants e ai vectors automatici.

I ruoli che hai impostato a mano vengono mantenuti quando la struttura viene
ricalcolata.

![L’editor dei participants aperto su una riga: nome, tipo e pastiglie dei ruoli.](img/05-participant-editor.png)

## Errori tipici {#representational-errors}

- **Participants mancati.** Oggetti piccoli, parzialmente nascosti o insoliti
  (loghi, figure disegnate, prodotti al di fuori delle 80 classi) spesso non
  vengono rilevati. Una lettura analytical o symbolic può allora basarsi sul
  Carrier sbagliato. Disegna il participant.
- **Vectors di linea spuri.** Un bordo diagonale (un tavolo, una strada,
  un’ombra) che per caso unisce una persona e un oggetto può produrre
  un’etichetta transactional. Controlla l’elenco **Vectors**: se una *Linea
  tra participants* non è un’azione, rimuovila.
- **Eyelines dalla posa della testa.** L’eyeline
  segue la testa, non gli occhi. Una persona che guarda di lato con la testa
  frontale non produce alcun eyeline; una testa girata mentre
  gli occhi guardano l’obiettivo ne produce uno. Disegna o rimuovi gli
  eyelines secondo necessità.
- **Braccia che indicano per caso.** Un braccio teso appoggiato a qualcosa, o
  alzato in un gesto rivolto a nessuno, può essere letto come un’azione o
  come un vector non-transactional.
- **Ritratti di gruppo.** Cinque o più persone di dimensioni simili vengono
  considerate classificational anche quando interagiscono. Guarda i vectors
  prima di confermare.
- **Fumetti e didascalie.** I fumetti di dialogo e di pensiero non vengono
  riconosciuti. Imposta tu il processo mental o verbal/speech.
