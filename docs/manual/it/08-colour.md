# Colore {#colour}

La scheda **Colore** descrive il colore dell’immagine con i *tratti
distintivi* del colore (*colour features*) presentati in *Reading Images*,
cap. 7, *Materiality and meaning* (2ª ed., pp. 233–235; 3ª ed.,
pp. 244–247). Il libro non tratta il colore come una grammatica a sé: ogni
colore è una combinazione di valori su più scale, e ogni scala ha un
potenziale di significato che il contesto realizza. L’intestazione della
scheda è **Colore · Cap. 5–7**, perché il colore interviene anche nella
modalità (*modality*, cap. 5) e nell’incorniciatura (*framing*, cap. 6).

La scheda è compilata dall’analisi composizionale. Non ha un’etichetta da
confermare o modificare né un proprio testo di interpretazione: è una
descrizione da leggere insieme alle altre schede.

![La scheda Colore per un manifesto saturo, con i colori dominanti e le scale dei tratti.](img/08-colour-tab.png)

## Che cosa mostra la scheda {#colour-tab}

- **Tavolozza**: una striscia dei colori dominanti, ciascuno largo quanto la
  sua quota dell’immagine.
- **Colori dominanti**: una riga per ogni colore della tavolozza con il suo
  codice esadecimale, una breve descrizione nei termini del libro (per
  esempio «chiaro, intenso, caldo, puro») e la sua quota dell’immagine.
- **Tratti distintivi del colore**: una scala per ogni tratto, da 0 a 1, con
  i suoi due poli, il suo valore e una definizione di una riga con la
  pagina.
- **Temperatura per zona**: ogni zona della griglia come *caldo*, *neutro* o
  *freddo*, e una frase su quante coppie di zone il colore collega e separa
  (vedi [Incorniciatura](#compositional-framing)).

## I tratti distintivi {#colour-features}

| Scala | Poli (da 0 a 1) | Che cosa misura SemioVis | Pagine |
|---|---|---|---|
| **Valore** (*value*) | da scuro a chiaro | Luminosità media | 2ª ed., p. 233; 3ª ed., p. 245 |
| **Saturazione** (*saturation*) | da pallido, spento a intenso | Saturazione media | 2ª ed., pp. 233–234; 3ª ed., p. 245 |
| **Purezza** (*purity*) | da ibrido a puro | Quanto le tinte si avvicinano a una tinta con un unico nome comune (rosso, arancione, giallo, verde, blu, viola, rosa); i grigi sono esclusi | 2ª ed., p. 234; 3ª ed., pp. 245–246 |
| **Modulazione** (*modulation*) | da piatto a modulato | Variazione del colore all’interno delle regioni | 2ª ed., p. 234; 3ª ed., p. 246 |
| **Differenziazione** (*differentiation*) | da monocromo a tavolozza varia | Numero di tinte distinte in uso | 2ª ed., pp. 234–235; 3ª ed., p. 247 |
| **Tinta** (*hue*) | da blu, freddo a rosso, caldo | Calore delle tinte, dal blu al rosso-arancio | 2ª ed., p. 235; 3ª ed., p. 247 |
| **Trasparenza** (*transparency*) | da opaco a trasparente | Non misurata | 3ª ed., p. 246 |
| **Luminosità** (*luminosity*) | da opaco a luminoso | Quota di pixel molto chiari e saturi, i colori che sembrano risplendere | 3ª ed., pp. 246–247 |

Trasparenza e luminosità sono tratti della 3ª edizione: la scheda li mostra
solo quando è selezionata la 3ª edizione. La trasparenza è elencata ma
sempre vuota, perché nei pixel un colore trasparente non si distingue da uno
pallido.

Purezza e tinta sono calcolate solo sui pixel colorati. In un’immagine in
bianco e nero o quasi grigia mostrano un trattino e *nessun colore da
misurare*.

Ogni misura, compresi l’elenco delle tinte focali e la scala del calore, è
una scelta di SemioVis: il libro definisce le scale ma non indica come
misurarle (dettagli nel [documento delle regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Colour*).

> **Nota.** **Saturazione**, **Differenziazione** e **Modulazione** sono gli
> stessi numeri dei tre marcatori del colore della modalità o validità nella
> scheda **Interattiva**, quindi le due schede non sono mai in disaccordo
> (vedi [Modalità o validità](#interactive-modality)).

## Leggere la scheda {#colour-reading}

1. Parti dalla tavolozza e dai colori dominanti: ti dicono quali colori
   reggono l’immagine e in quale proporzione.
2. Leggi le scale come un profilo. Un valore vicino al centro di una scala
   dice poco; è agli estremi che un potenziale di significato ha più
   probabilità di realizzarsi (saturazione intensa, tavolozza monocroma,
   colore piatto).
3. Metti in relazione il profilo con il contesto. Le definizioni sotto ogni
   scala indicano il potenziale di significato; se si applichi dipende dal
   genere, dalla cultura e dal resto dell’immagine.
4. Guarda **Temperatura per zona** insieme alla scheda **Composizionale**:
   il colore può staccare il Dato (*Given*) dal Nuovo (*New*), oppure fare
   rima tra le zone e legarle insieme.

## Errori tipici {#colour-errors}

- **Illuminazione e bilanciamento del bianco.** Una dominante calda dovuta
  alla luce al tungsteno o a un tramonto alza la scala della tinta per
  ragioni fotografiche, non progettuali.
- **Compressione e rumore.** Gli artefatti JPEG e il rumore del sensore
  aumentano la modulazione; una grafica piatta molto compressa può sembrare
  modulata.
- **Bordi e sfondi.** Un ampio bordo bianco o nero conta in ogni misura.
  Ritaglia l’immagine se il bordo non fa parte di ciò che analizzi.
- **Ciano e altre tinte miste.** Ciano, turchese e tinte simili contano come
  ibride sulla scala della purezza, seguendo l’esempio di colore misto del
  libro; un colore di marca di questo tipo non è «impuro» in nessun altro
  senso.
- **La luminosità non è la lucentezza.** La misura individua il colore che
  risplende, simile a quello di uno schermo. Le superfici riflettenti
  (metallo, lucido) non vengono rilevate.
