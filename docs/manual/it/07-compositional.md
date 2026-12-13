# Significato compositional {#compositional}

La scheda **Compositional** codifica come gli elementi dell’immagine sono
disposti in un insieme: information value, salience, framing e reading
path (*Reading Images*, cap. 6). L’intestazione della scheda è
**Compositional · Cap. 6**. Colour, materiality e testo verbale sono
calcolati nella stessa analisi e hanno schede proprie (vedi
[Colour](#colour), [Materiality](#materiality), [Testo verbale e
immagine](#text)).

![La scheda Compositional con i livelli Griglia semiotica, Reading path e Mappa di salienza attivi.](img/07-compositional-tab.png)

## Che cosa mostra la scheda {#compositional-tab}

- **Composizione**: l’etichetta principale, con **Conferma** e **Modifica…**.
- **Information value per zona**: una cella per ogni zona della griglia
  (3 × 3 o 2 × 2, impostata nelle Impostazioni), ombreggiata in base alla
  salience. Ogni cella mostra il suo ruolo nella composizione (*Given*,
  *New*, *Ideal*, *Real*, *Centre*), il suo peso e *persona* quando contiene
  una figura umana. Passa
  con il puntatore su una cella, o raggiungila con la tastiera, per
  evidenziare la zona sull’immagine.
- **Reading path**: la forma del percorso, con **Conferma** e
  **Modifica…**, e il numero di punti salienti che attraversa.
- **Framing**: due barre, **Connessione** e **Disconnessione**, e i
  conteggi su cui si basano: **Linee di cornice**, **Stacchi di colore**,
  **Spazio vuoto**, **Rime di colore**, **Rime di forma**, **Vectors
  trasversali**.
- **Interpretazione** e **Tra le metafunctions**.

I livelli **Griglia semiotica**, **Reading path**, **Linee di
cornice** e **Mappa di salienza** mostrano gli stessi elementi sull’immagine;
il cursore **Opacità della mappa** sotto l’elenco dei livelli regola quanto
la mappa la copre (vedi [Livelli](#layers)).

## La salience e la mappa di salienza {#compositional-salience}

Tutto in questa scheda parte da una *mappa di salienza*: una stima, per ogni
punto dell’immagine, di quanto attira lo sguardo. Il libro tratta la
salience come una questione di dimensione, nitidezza, contrasto tonale e
cromatico, collocazione in primo piano e presenza di persone (2ª ed.,
p. 202; 3ª ed., p. 211). Un modello di salienza approssima tutto questo, non
la lettura di un particolare osservatore.

Scegli il metodo alla voce **Salienza** nelle [Impostazioni](#settings):

- **Residuo spettrale** (predefinito): un metodo veloce che evidenzia ciò
  che si distingue dalla trama regolare dell’immagine.
- **Itti–Koch**: il modello classico costruito sul contrasto di colore,
  intensità e orientamento.
- **Appresa (UNISAL, eye-tracking; modello facoltativo)**: una rete neurale
  addestrata su dati di eye-tracking. È facoltativa; la vista **Modelli**
  mostra se è caricata.

> **Nota.** Se scegli il metodo appreso e UNISAL non è installato, l’analisi
> usa il residuo spettrale e il riquadro **Information value per zona** lo
> segnala: *Il modello di salienza appreso non è installato: è stato usato il
> residuo spettrale.* La riga **Salienza appresa (facoltativa)** nei
> **Modelli** mostra se è caricato.

Per ogni zona SemioVis calcola anche un *peso visivo* che aggiunge alla
salience media la densità dei bordi, il contrasto tonale e la nitidezza, e
registra gli altri fattori citati dal libro (contrasto di colore, quota di
primo piano ricavata dalla mappa di profondità, numero di oggetti, figure
umane). I pesi sono una scelta di SemioVis. Le celle di **Information value
per zona** mostrano questo peso.

## Information value {#compositional-information-value}

L’etichetta **Composizione** stabilisce prima se l’immagine è *centred*
o *polarized* (nella 3ª edizione, *oppositional*), poi il suo sottotipo.
Regole complete: [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Compositional meaning*.

### Composizioni centred {#compositional-centred}

L’immagine è centred quando la zona centrale contiene nettamente più
salience della periferia, o quando viene trovato un triptych (2ª ed.,
pp. 194–196; 3ª ed., pp. 198–202). Sottotipi:

- **Centred · centre–margin**: un Centre contiene il
  nucleo dell’informazione, i Margins dipendono da esso (2ª ed.,
  pp. 194–196; 3ª ed., pp. 198–202).
- **Centred · triptych**: un Mediator al centro
  fa da ponte tra due elementi laterali (2ª ed., pp. 198–200; 3ª ed.,
  pp. 202–204). SemioVis lo individua come tre fasce salienti separate da due
  avvallamenti, oppure come due lunghe linee di cornice che dividono tre
  pannelli, in orizzontale o in verticale.
- **Centred · circular**: elementi disposti attorno al Centre
  su tutti i lati, individuata quando ogni zona del margine è riempita in
  modo uniforme (2ª ed., p. 209). La 3ª edizione non considera più la
  composizione circular un tipo di composizione, ma solo una forma del
  reading path (3ª ed., p. 215). Con la 3ª edizione selezionata, una
  disposizione circular viene riportata come centre–margin, e il menu elenca
  l’opzione come *Centred · circular (2ª ed.)*.

### Composizioni polarized (oppositional) {#compositional-polarized}

In tutti gli altri casi l’immagine è polarized, lungo uno o entrambi gli
assi:

- **Given–New**: a sinistra il Given, il punto di partenza
  familiare; a destra il New, il messaggio (2ª ed., p. 181; 3ª ed.,
  pp. 185–190).
- **Ideal–Real**: in alto l’Ideal, la promessa
  generalizzata; in basso il Real, specifico e pratico (2ª ed.,
  pp. 186–187; 3ª ed., pp. 190–198).
- **Given–New e Ideal–Real**: entrambi all’opera (2ª ed., p. 197; 3ª ed.,
  pp. 202–203).

Un asse è presente quando la salience si colloca in un terzo esterno anziché
al centro, o quando un lato pesa nettamente più dell’altro. I rapporti sono
scelte di SemioVis.

### Lettura da destra a sinistra {#compositional-rtl}

Per le culture che leggono da destra a sinistra, il libro osserva che Given e
New si scambiano di posto (2ª ed., p. 181). Imposta **Direzione di
lettura** su **Da destra a sinistra (arabo, ebraico)** nelle Impostazioni.
Le etichette delle zone mettono allora il New a sinistra e il Given a
destra, il reading path lineare in avanti diventa da destra a
sinistra, e anche l’etichetta Given–New tra testo e immagine nella scheda
**Text** viene specchiata. Come ogni impostazione di analisi, una modifica
segna i risultati come non aggiornati.

## Reading path {#compositional-path}

Il reading path (2ª ed., pp. 204–208; 3ª ed., pp. 211–215) è previsto
a partire dalla mappa di salienza: fino a dieci picchi di salience, lontani
dal bordo, visitati dal più al meno saliente. Il livello **Reading path**
disegna il percorso e numera i primi nove punti.

SemioVis ne indica la forma:

- **sinistra → destra**, **destra → sinistra**, **alto → basso**: la maggior
  parte dei passi mantiene una sola direzione;
- **Z pattern**: il percorso scende tornando avanti e
  indietro almeno due volte;
- **circular**: il percorso termina vicino al punto da cui è partito;
- **irregular**: nessuno dei casi precedenti.

Il menu di **Modifica…** offre anche **Spiral (impostato da te; non
rilevato)**: SemioVis non lo assegna mai, è lì per l’analista. Le proporzioni
usate per definire un percorso lineare o circular sono scelte di SemioVis.

## Framing {#compositional-framing}

Il framing è il grado in cui gli elementi sono disconnessi o connessi
(2ª ed., pp. 203–204; 3ª ed., pp. 204–210). SemioVis conta:

- i mezzi di **disconnessione**: lunghe **Linee di cornice**, regioni di
  **Spazio vuoto** e **Stacchi di colore** (differenze di colore nette tra
  zone vicine);
- i mezzi di **connessione**: **Rime di colore** (colore simile in zone
  diverse), **Rime di forma** (contorni simili in zone diverse) e **Vectors
  trasversali** alle zone.

Le due barre li sommano in un punteggio di connessione e uno di
disconnessione da 0 a 1. Il framing non ha un’etichetta da confermare:
leggi i due punteggi insieme al livello **Linee di cornice**.

![Il riquadro Framing accanto all’immagine con il livello Linee di cornice attivo.](img/07-framing.png)

## Rivedere la scheda {#compositional-review}

1. Attiva **Mappa di salienza** e verifica se le aree calde corrispondono a
   ciò che attira il tuo sguardo. In caso contrario, prova un altro metodo
   di salienza prima di rivedere le etichette.
2. Rivedi **Composizione**. Usa **Modifica…** per scegliere una delle sei
   opzioni; l’interpretazione viene riscritta in base alla tua scelta. Le
   celle delle zone mantengono le etichette dell’analisi automatica.
3. Attiva **Reading path** e rivedi la sua forma allo stesso modo.

## Errori tipici {#compositional-errors}

- **La salience non è attenzione.** Un modello di salienza reagisce al
  contrasto e alla trama. Un cielo luminoso, uno sfondo a motivi o un bordo
  bianco possono pesare più della figura che un osservatore guarda per
  prima. Volti e testo attirano lo sguardo più di quanto prevedano questi
  modelli.
- **Centred per difetto.** Un unico soggetto al centro di uno sfondo
  uniforme è centre–margin secondo la regola, anche quando si legge come un
  ritratto symbolic senza veri Margins.
- **Assi dallo squilibrio.** Basta un lato pesante per avere un asse
  Given–New. Verifica che i due lati siano elementi separati, non una sola
  figura decentrata.
- **Triptych dalle cornici.** Due lunghe linee verticali (stipiti, colonne)
  possono produrre un triptych. Verifica che ci siano davvero tre unità di
  informazione.
- **La dimensione della griglia conta.** La scelta tra centred e
  polarized non dipende dalla griglia, ma la griglia 2 × 2 non ha una
  cella centrale: le sue zone portano le etichette Given/New e Ideal/Real
  anche in un’immagine centred, e con essa la composizione circular non
  viene mai trovata. Usa la 3 × 3 per le composizioni centred.
- **L’ordine del reading path.** La numerazione segue la salience,
  non la sequenza che un lettore seguirebbe in un’impaginazione con testo;
  consideralo una previsione.
