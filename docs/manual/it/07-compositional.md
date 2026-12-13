# Significato composizionale {#compositional}

La scheda **Composizionale** codifica come gli elementi dell’immagine sono
disposti in un insieme: valore informativo (*information value*), salienza
(*salience*), incorniciatura (*framing*) e percorso di lettura (*reading
path*) (*Reading Images*, cap. 6). L’intestazione della scheda è
**Composizionale · Cap. 6**. Colore, materialità e testo verbale sono
calcolati nella stessa analisi e hanno schede proprie (vedi
[Colore](#colour), [Materialità](#materiality), [Testo verbale e
immagine](#text)).

![La scheda Composizionale con i livelli Griglia semiotica, Percorso di lettura e Mappa di salienza attivi.](img/07-compositional-tab.png)

## Che cosa mostra la scheda {#compositional-tab}

- **Composizione**: l’etichetta principale, con **Conferma** e **Modifica…**.
- **Valore informativo per zona**: una cella per ogni zona della griglia
  (3 × 3 o 2 × 2, impostata nelle Impostazioni), ombreggiata in base alla
  salienza. Ogni cella mostra il suo ruolo nella composizione (*Dato*,
  *Nuovo*, *Ideale*, *Reale*, *Centro*; *Given*, *New*, *Ideal*, *Real*,
  *Centre*), il suo peso e *persona* quando contiene una figura umana. Passa
  con il puntatore su una cella, o raggiungila con la tastiera, per
  evidenziare la zona sull’immagine.
- **Percorso di lettura**: la forma del percorso, con **Conferma** e
  **Modifica…**, e il numero di punti salienti che attraversa.
- **Incorniciatura**: due barre, **Connessione** e **Disconnessione**, e i
  conteggi su cui si basano: **Linee di cornice**, **Stacchi di colore**,
  **Spazio vuoto**, **Rime di colore**, **Rime di forma**, **Vettori
  trasversali**.
- **Interpretazione** e **Tra le metafunzioni**.

I livelli **Griglia semiotica**, **Percorso di lettura**, **Linee di
cornice** e **Mappa di salienza** mostrano gli stessi elementi sull’immagine;
il cursore **Opacità della mappa** sotto l’elenco dei livelli regola quanto
la mappa la copre (vedi [Livelli](#layers)).

## La salienza e la mappa di salienza {#compositional-salience}

Tutto in questa scheda parte da una *mappa di salienza*: una stima, per ogni
punto dell’immagine, di quanto attira lo sguardo. Il libro tratta la
salienza come una questione di dimensione, nitidezza, contrasto tonale e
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
> usa il residuo spettrale e il riquadro **Valore informativo per zona** lo
> segnala: *Il modello di salienza appreso non è installato: è stato usato il
> residuo spettrale.* La riga **Salienza appresa (facoltativa)** nei
> **Modelli** mostra se è caricato.

Per ogni zona SemioVis calcola anche un *peso visivo* che aggiunge alla
salienza media la densità dei bordi, il contrasto tonale e la nitidezza, e
registra gli altri fattori citati dal libro (contrasto di colore, quota di
primo piano ricavata dalla mappa di profondità, numero di oggetti, figure
umane). I pesi sono una scelta di SemioVis. Le celle di **Valore informativo
per zona** mostrano questo peso.

## Valore informativo {#compositional-information-value}

L’etichetta **Composizione** stabilisce prima se l’immagine è *centrata*
(*centred*) o *polarizzata* (*polarized*; nella 3ª edizione, *oppositiva*,
*oppositional*), poi il suo sottotipo. Regole complete: [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Compositional meaning*.

### Composizioni centrate {#compositional-centred}

L’immagine è centrata quando la zona centrale contiene nettamente più
salienza della periferia, o quando viene trovato un trittico (2ª ed.,
pp. 194–196; 3ª ed., pp. 198–202). Sottotipi:

- **Centrata · centro–margine** (*centre–margin*): un Centro contiene il
  nucleo dell’informazione, i Margini dipendono da esso (2ª ed.,
  pp. 194–196; 3ª ed., pp. 198–202).
- **Centrata · trittico** (*triptych*): un Mediatore (*Mediator*) al centro
  fa da ponte tra due elementi laterali (2ª ed., pp. 198–200; 3ª ed.,
  pp. 202–204). SemioVis lo individua come tre fasce salienti separate da due
  avvallamenti, oppure come due lunghe linee di cornice che dividono tre
  pannelli, in orizzontale o in verticale.
- **Centrata · circolare** (*circular*): elementi disposti attorno al Centro
  su tutti i lati, individuata quando ogni zona del margine è riempita in
  modo uniforme (2ª ed., p. 209). La 3ª edizione non considera più la
  circolare un tipo di composizione, ma solo una forma del percorso di
  lettura (3ª ed., p. 215). Con la 3ª edizione selezionata, una disposizione
  circolare viene riportata come centro–margine, e il menu elenca l’opzione
  come *Centrata · circolare (2ª ed.)*.

### Composizioni polarizzate (oppositive) {#compositional-polarized}

In tutti gli altri casi l’immagine è polarizzata, lungo uno o entrambi gli
assi:

- **Dato–Nuovo** (*Given–New*): a sinistra il Dato, il punto di partenza
  familiare; a destra il Nuovo, il messaggio (2ª ed., p. 181; 3ª ed.,
  pp. 185–190).
- **Ideale–Reale** (*Ideal–Real*): in alto l’Ideale, la promessa
  generalizzata; in basso il Reale, specifico e pratico (2ª ed.,
  pp. 186–187; 3ª ed., pp. 190–198).
- **Dato–Nuovo e Ideale–Reale**: entrambi all’opera (2ª ed., p. 197; 3ª ed.,
  pp. 202–203).

Un asse è presente quando la salienza si colloca in un terzo esterno anziché
al centro, o quando un lato pesa nettamente più dell’altro. I rapporti sono
scelte di SemioVis.

### Lettura da destra a sinistra {#compositional-rtl}

Per le culture che leggono da destra a sinistra, il libro osserva che Dato e
Nuovo si scambiano di posto (2ª ed., p. 181). Imposta **Direzione di
lettura** su **Da destra a sinistra (arabo, ebraico)** nelle Impostazioni.
Le etichette delle zone mettono allora il Nuovo a sinistra e il Dato a
destra, il percorso di lettura lineare in avanti diventa da destra a
sinistra, e anche l’etichetta Dato–Nuovo tra testo e immagine nella scheda
**Testo** viene specchiata. Come ogni impostazione di analisi, una modifica
segna i risultati come non aggiornati.

## Percorso di lettura {#compositional-path}

Il percorso di lettura (2ª ed., pp. 204–208; 3ª ed., pp. 211–215) è previsto
a partire dalla mappa di salienza: fino a dieci picchi di salienza, lontani
dal bordo, visitati dal più al meno saliente. Il livello **Percorso di
lettura** disegna il percorso e numera i primi nove punti.

SemioVis ne indica la forma:

- **sinistra → destra**, **destra → sinistra**, **alto → basso**: la maggior
  parte dei passi mantiene una sola direzione;
- **schema a Z** (*Z pattern*): il percorso scende tornando avanti e
  indietro almeno due volte;
- **circolare**: il percorso termina vicino al punto da cui è partito;
- **irregolare**: nessuno dei casi precedenti.

Il menu di **Modifica…** offre anche **Spirale (impostato da te; non
rilevato)**: SemioVis non la assegna mai, è lì per l’analista. Le proporzioni
usate per definire un percorso lineare o circolare sono scelte di SemioVis.

## Incorniciatura {#compositional-framing}

L’incorniciatura è il grado in cui gli elementi sono disconnessi o connessi
(2ª ed., pp. 203–204; 3ª ed., pp. 204–210). SemioVis conta:

- i mezzi di **disconnessione**: lunghe **Linee di cornice**, regioni di
  **Spazio vuoto** e **Stacchi di colore** (differenze di colore nette tra
  zone vicine);
- i mezzi di **connessione**: **Rime di colore** (colore simile in zone
  diverse), **Rime di forma** (contorni simili in zone diverse) e **Vettori
  trasversali** alle zone.

Le due barre li sommano in un punteggio di connessione e uno di
disconnessione da 0 a 1. L’incorniciatura non ha un’etichetta da confermare:
leggi i due punteggi insieme al livello **Linee di cornice**.

![Il riquadro Incorniciatura accanto all’immagine con il livello Linee di cornice attivo.](img/07-framing.png)

## Rivedere la scheda {#compositional-review}

1. Attiva **Mappa di salienza** e verifica se le aree calde corrispondono a
   ciò che attira il tuo sguardo. In caso contrario, prova un altro metodo
   di salienza prima di rivedere le etichette.
2. Rivedi **Composizione**. Usa **Modifica…** per scegliere una delle sei
   opzioni; l’interpretazione viene riscritta in base alla tua scelta. Le
   celle delle zone mantengono le etichette dell’analisi automatica.
3. Attiva **Percorso di lettura** e rivedi la sua forma allo stesso modo.

## Errori tipici {#compositional-errors}

- **La salienza non è attenzione.** Un modello di salienza reagisce al
  contrasto e alla trama. Un cielo luminoso, uno sfondo a motivi o un bordo
  bianco possono pesare più della figura che un osservatore guarda per
  prima. Volti e testo attirano lo sguardo più di quanto prevedano questi
  modelli.
- **Centrata per difetto.** Un unico soggetto al centro di uno sfondo
  uniforme è centro–margine secondo la regola, anche quando si legge come un
  ritratto simbolico senza veri margini.
- **Assi dallo squilibrio.** Basta un lato pesante per avere un asse
  Dato–Nuovo. Verifica che i due lati siano elementi separati, non una sola
  figura decentrata.
- **Trittici dalle cornici.** Due lunghe linee verticali (stipiti, colonne)
  possono produrre un trittico. Verifica che ci siano davvero tre unità di
  informazione.
- **La dimensione della griglia conta.** La scelta tra centrata e
  polarizzata non dipende dalla griglia, ma la griglia 2 × 2 non ha una
  cella centrale: le sue zone portano le etichette Dato/Nuovo e Ideale/Reale
  anche in un’immagine centrata, e con essa la composizione circolare non
  viene mai trovata. Usa la 3 × 3 per le composizioni centrate.
- **L’ordine del percorso di lettura.** La numerazione segue la salienza,
  non la sequenza che un lettore seguirebbe in un’impaginazione con testo;
  consideralo una previsione.
