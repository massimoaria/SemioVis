# Significato rappresentazionale {#representational}

La scheda **Rappresentazionale** dell’Ispettore codifica ciò che l’immagine
mostra come accadere o come essere: chi sono i partecipanti (*participants*),
se dei vettori (*vectors*) li collegano, e quindi se l’immagine è una
struttura *narrativa* (*narrative*) o *concettuale* (*conceptual*)
(*Reading Images*, capp. 2–3). L’intestazione della scheda è
**Rappresentazionale · Cap. 2–3**.

![La scheda Rappresentazionale con un’immagine transazionale, con i livelli Partecipanti e Vettori di processo attivi.](img/05-representational-tab.png)

## Che cosa mostra la scheda {#representational-tab}

Dall’alto verso il basso:

- **Struttura**: l’etichetta principale, per esempio *Narrativo ·
  transazionale* o *Concettuale · analitico*, con una definizione di una riga
  e la sua pagina nell’edizione scelta. Sotto ci sono i pulsanti **Conferma**
  e **Modifica…** (vedi [Confermare e modificare
  un’etichetta](#confirm-change)).
- Una riga che ti invita a disegnare ciò che la macchina non ha visto, con un
  collegamento **Inizia** che seleziona lo strumento del partecipante,
  oppure, quando hai modificato la rappresentazione, un riquadro
  **Modificato da te** (vedi [Modificare la
  rappresentazione](#representational-editing)).
- **Partecipanti**: ogni partecipante rilevato o disegnato, prima persone e
  animali, poi oggetti, ciascun gruppo per confidenza. Ogni riga riporta
  l’etichetta, la confidenza del rilevamento (o *aggiunto da te*), i ruoli
  come piccole pastiglie, una matita per modificarlo e un cestino per
  rimuoverlo. Passando con il puntatore su una riga, il riquadro corrispondente
  si evidenzia sull’immagine.
- **Vettori**: i *vettori di processo* (*process vectors*), ciascuno come
  *Azione*, *Linea dello sguardo* (*eyeline*) o *Linea tra partecipanti*,
  seguito da *(disegnato da te)* se l’hai disegnato tu, e i due partecipanti che collega
  (*nessuno* quando un’estremità è libera). Sotto l’elenco: **Altre linee
  diagonali** (linee che non collegano nessuno e non hanno alcun ruolo nella
  classificazione) e **Direzione dominante**.
- **Interpretazione**: il testo per questa metafunzione (vedi [Testo di
  interpretazione e modelli](#interpretation)).
- **Tra le metafunzioni**: una riga ciascuna per struttura, contatto,
  distanza, angolazione, composizione e percorso di lettura. Fai clic su una
  riga per aprire la sua scheda.

Sull’immagine, i livelli **Partecipanti**, **Vettori di processo** e **Linee
diagonali** mostrano gli stessi elementi (vedi [Livelli](#layers)).

## Come SemioVis arriva all’etichetta {#representational-rules}

Le regole complete, con ogni soglia, sono nel [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md)
(*Representational meaning*). In sintesi:

**Partecipanti.** Un rilevatore di oggetti trova persone, animali e oggetti
(80 classi di uso comune). Ogni riquadro diventa un partecipante. Volti e
corpi vengono associati ai riquadri delle persone che li contengono.

**Vettori.** SemioVis ne costruisce di tre tipi:

- un’*azione* da un braccio teso, individuato dai punti chiave del corpo;
- una *linea dello sguardo* da un volto girato rispetto all’osservatore,
  nella direzione della testa;
- una *linea* da un bordo diagonale marcato nell’immagine. Le linee
  orizzontali e verticali vengono scartate, perché appartengono per lo più
  all’ambientazione.

Un braccio o una linea dello sguardo *raggiunge* un partecipante quando il
suo raggio incontra un altro riquadro. Una linea conta solo quando unisce due
riquadri, almeno uno dei quali è una persona o un animale. Solo i vettori che
partono da un partecipante o lo raggiungono sono **vettori di processo**; per
una narrazione il libro richiede un vettore che colleghi dei partecipanti
(2ª ed., p. 59; 3ª ed., cap. 2).

Le **strutture narrative** vengono verificate in quest’ordine, e prevale la
prima che si applica:

| Etichetta | Che cosa cerca SemioVis | Pagine |
|---|---|---|
| Bidirezionale (*bidirectional*) | Due partecipanti collegati da vettori in entrambe le direzioni | 2ª ed., p. 66; 3ª ed., pp. 61–62 |
| Transazionale (*transactional*) | Un vettore d’azione da un Attore (*Actor*) raggiunge una Meta (*Goal*) | 2ª ed., pp. 64–66; 3ª ed., pp. 60–61 |
| Di reazione (*reactional*) | Una linea dello sguardo da un Reagente (*Reacter*) raggiunge un Fenomeno (*Phenomenon*) | 2ª ed., p. 67; 3ª ed., pp. 62–63 |
| Evento (*event*) | Un vettore d’azione raggiunge una Meta ma non parte da nessun partecipante | 2ª ed., p. 64; 3ª ed., p. 60 |
| Non transazionale (*non-transactional*) | I partecipanti emettono braccia o linee dello sguardo che non raggiungono nessuno | 2ª ed., p. 63; 3ª ed., p. 59 |

Le **strutture concettuali** si usano quando non esiste alcun vettore di
processo, verificate in quest’ordine:

| Etichetta | Che cosa cerca SemioVis | Pagine |
|---|---|---|
| Classificatorio (*classificational*) | Tre o più partecipanti dello stesso tipo e di dimensioni simili allineati in una riga o in una colonna, oppure cinque o più dello stesso tipo | 2ª ed., p. 79; 3ª ed., pp. 76–80 |
| Analitico (*analytical*) | Un partecipante il cui riquadro ne contiene almeno due più piccoli: il Portatore (*Carrier*) e i suoi Attributi possessivi (*Possessive Attributes*) | 2ª ed., p. 87; 3ª ed., p. 83 |
| Simbolico (*symbolic*) | In tutti gli altri casi; il partecipante più grande è considerato il Portatore | 2ª ed., p. 105; 3ª ed., p. 102 |

Le soglie di dimensione, angolo e distanza alla base di questi test sono
scelte di SemioVis: il libro non dà numeri.

**Ruoli.** Attore e Meta derivano dai vettori d’azione, Reagente e Fenomeno
dalle linee dello sguardo, Portatore e Attributo possessivo dal test
analitico, e il solo Portatore da quello simbolico. In un’immagine non
transazionale chi emette il vettore è Attore (braccio) o Reagente (linea
dello sguardo).

### Processi che solo tu puoi assegnare {#representational-analyst-only}

Tre processi narrativi non vengono mai assegnati automaticamente, perché
dipendono da elementi che i rilevatori non vedono:

- **mentale** (*mental*): un fumetto di pensiero collega un Percettore
  (*Senser*) a un pensiero (2ª ed., p. 68; 3ª ed., pp. 63–64);
- **verbale** (*verbal*, 2ª edizione) o **di parola** (*speech*, 3ª
  edizione): un fumetto di dialogo collega un Dicente (*Sayer*) a un
  enunciato (2ª ed., p. 68; 3ª ed., pp. 63–64);
- **conversione** (*conversion*): una catena in cui un partecipante è Meta di
  un’azione e Attore della successiva (2ª ed., pp. 68–70; 3ª ed.,
  pp. 64–65).

Sceglili con **Modifica…** nel campo **Struttura**. Anche il ruolo
**Attributo simbolico** (*Symbolic Attribute*) si assegna solo a mano.

> **Nota.** Con la 3ª edizione selezionata il menu riporta *Narrativo · di
> parola*; con la 2ª, *Narrativo · verbale*. Il codice salvato è lo stesso,
> quindi progetti ed esportazioni restano confrontabili tra le edizioni.

## Rivedere l’etichetta {#representational-review}

Ci sono due modi per correggere questa scheda, e fanno cose diverse.

1. **Modificare solo l’etichetta.** Usa **Modifica…** su **Struttura** e
   scegli un altro valore. I partecipanti e i vettori restano come sono;
   l’etichetta mostra *Modificato da te* e il valore automatico resta
   indicato sotto. L’interpretazione viene riscritta in base alla tua scelta.
2. **Correggere gli elementi.** Aggiungi, rimuovi o ridefinisci partecipanti e
   vettori (vedi sotto). SemioVis ricalcola allora la struttura e i ruoli
   dalla tua versione, con le stesse regole dell’analisi automatica.

Usa il primo modo quando gli elementi sono corretti ma la lettura è diversa
(per esempio, un processo mentale); usa il secondo quando la macchina ha
mancato o inventato un partecipante o un vettore.

### Modificare la rappresentazione {#representational-editing}

Gli strumenti di disegno in alto a sinistra dell’immagine (**Partecipante**,
**Azione**, **Sguardo**, e **Osserva** per tornare allo spostamento) sono
descritti in [L’editor rappresentazionale](#editor). Nell’Ispettore puoi
anche:

- fare clic sulla matita accanto a un partecipante per rinominarlo,
  impostarne il tipo (**Persona**, **Animale**, **Oggetto**) e attivare o
  disattivare i suoi ruoli: **Attore**, **Meta**, **Reagente**, **Fenomeno**,
  **Portatore**, **Attributo possessivo**, **Attributo simbolico**. La
  legenda indica se i ruoli sono *(dai vettori)* o *(impostati da te)*;
  **Torna ai ruoli dai vettori** annulla la tua scelta;
- fare clic sul cestino accanto a un partecipante o a un vettore per
  rimuoverlo.

Ogni modifica avvia un ricalcolo. Il riquadro **Modificato da te** riassume
che cosa hai cambiato (per esempio «1 partecipante aggiunto, 1 vettore
disegnato») e mostra *Ricalcolo della struttura…* mentre lavora. Il campo
**Struttura** mostra poi lo stato *Dalle tue modifiche*. **Scarta** torna ai
partecipanti e ai vettori automatici.

I ruoli che hai impostato a mano vengono mantenuti quando la struttura viene
ricalcolata.

![L’editor dei partecipanti aperto su una riga: nome, tipo e pastiglie dei ruoli.](img/05-participant-editor.png)

## Errori tipici {#representational-errors}

- **Partecipanti mancati.** Oggetti piccoli, parzialmente nascosti o insoliti
  (loghi, figure disegnate, prodotti al di fuori delle 80 classi) spesso non
  vengono rilevati. Una lettura analitica o simbolica può allora basarsi sul
  Portatore sbagliato. Disegna il partecipante.
- **Vettori di linea spuri.** Un bordo diagonale (un tavolo, una strada,
  un’ombra) che per caso unisce una persona e un oggetto può produrre
  un’etichetta transazionale. Controlla l’elenco **Vettori**: se una *Linea
  tra partecipanti* non è un’azione, rimuovila.
- **Linee dello sguardo dalla posa della testa.** La linea dello sguardo
  segue la testa, non gli occhi. Una persona che guarda di lato con la testa
  frontale non produce alcuna linea dello sguardo; una testa girata mentre
  gli occhi guardano l’obiettivo ne produce una. Disegna o rimuovi le linee
  dello sguardo secondo necessità.
- **Braccia che indicano per caso.** Un braccio teso appoggiato a qualcosa, o
  alzato in un gesto rivolto a nessuno, può essere letto come un’azione o
  come un vettore non transazionale.
- **Ritratti di gruppo.** Cinque o più persone di dimensioni simili vengono
  considerate classificatorie anche quando interagiscono. Guarda i vettori
  prima di confermare.
- **Fumetti e didascalie.** I fumetti di dialogo e di pensiero non vengono
  riconosciuti. Imposta tu il processo mentale o verbale/di parola.
