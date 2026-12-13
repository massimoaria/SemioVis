# Colour {#colour}

La scheda **Colour** descrive il colore dell’immagine con i *tratti
distintivi* del colore (*colour features*) presentati in *Reading Images*,
cap. 7, *Materiality and meaning* (2ª ed., pp. 233–235; 3ª ed.,
pp. 244–247). Il libro non tratta il colore come una grammatica a sé: ogni
colore è una combinazione di valori su più scale, e ogni scala ha un
potenziale di significato che il contesto realizza. L’intestazione della
scheda è **Colour · Cap. 5–7**, perché il colore interviene anche nella
modality (cap. 5) e nel framing (cap. 6).

La scheda è compilata dall’analisi compositional. Non ha un’etichetta da
confermare o modificare né un proprio testo di interpretazione: è una
descrizione da leggere insieme alle altre schede.

![La scheda Colour per un manifesto saturo, con i colori dominanti e le scale dei tratti.](img/08-colour-tab.png)

## Che cosa mostra la scheda {#colour-tab}

- **Tavolozza**: una striscia dei colori dominanti, ciascuno largo quanto la
  sua quota dell’immagine.
- **Colori dominanti**: una riga per ogni colore della tavolozza con il suo
  codice esadecimale, una breve descrizione nei termini del libro (per
  esempio «chiaro, intenso, warm, puro») e la sua quota dell’immagine.
- **Tratti distintivi del colore**: una scala per ogni tratto, da 0 a 1, con
  i suoi due poli, il suo valore e una definizione di una riga con la
  pagina.
- **Temperatura per zona**: ogni zona della griglia come *warm*, *neutral* o
  *cool*, e una frase su quante coppie di zone il colore collega e separa
  (vedi [Framing](#compositional-framing)).

## I tratti distintivi {#colour-features}

| Scala | Poli (da 0 a 1) | Che cosa misura SemioVis | Pagine |
|---|---|---|---|
| **Value** | da scuro a chiaro | Luminosità media | 2ª ed., p. 233; 3ª ed., p. 245 |
| **Saturation** | da pallido, spento a intenso | Saturazione media | 2ª ed., pp. 233–234; 3ª ed., p. 245 |
| **Purity** | da ibrido a puro | Quanto le tinte si avvicinano a una tinta con un unico nome comune (rosso, arancione, giallo, verde, blu, viola, rosa); i grigi sono esclusi | 2ª ed., p. 234; 3ª ed., pp. 245–246 |
| **Modulation** | da piatto a modulato | Variazione del colore all’interno delle regioni | 2ª ed., p. 234; 3ª ed., p. 246 |
| **Differentiation** | da monocromo a tavolozza varia | Numero di tinte distinte in uso | 2ª ed., pp. 234–235; 3ª ed., p. 247 |
| **Hue** | da blu, cool a rosso, warm | Calore delle tinte, dal blu al rosso-arancio | 2ª ed., p. 235; 3ª ed., p. 247 |
| **Transparency** | da opaco a trasparente | Non misurata | 3ª ed., p. 246 |
| **Luminosity** | da opaco a luminoso | Quota di pixel molto chiari e saturi, i colori che sembrano risplendere | 3ª ed., pp. 246–247 |

Transparency e luminosity sono tratti della 3ª edizione: la scheda li mostra
solo quando è selezionata la 3ª edizione. La transparency è elencata ma
sempre vuota, perché nei pixel un colore trasparente non si distingue da uno
pallido.

Purity e hue sono calcolate solo sui pixel colorati. In un’immagine in
bianco e nero o quasi grigia mostrano un trattino e *nessun colore da
misurare*.

Ogni misura, compresi l’elenco delle tinte focali e la scala del calore, è
una scelta di SemioVis: il libro definisce le scale ma non indica come
misurarle (dettagli nel [documento delle regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Colour*).

> **Nota.** **Saturation**, **Differentiation** e **Modulation** sono gli
> stessi numeri dei tre marcatori del colore della modality o validity nella
> scheda **Interactive**, quindi le due schede non sono mai in disaccordo
> (vedi [Modality o validity](#interactive-modality)).

## Leggere la scheda {#colour-reading}

1. Parti dalla tavolozza e dai colori dominanti: ti dicono quali colori
   reggono l’immagine e in quale proporzione.
2. Leggi le scale come un profilo. Un valore vicino al centro di una scala
   dice poco; è agli estremi che un potenziale di significato ha più
   probabilità di realizzarsi (saturation intensa, tavolozza monocroma,
   colore piatto).
3. Metti in relazione il profilo con il contesto. Le definizioni sotto ogni
   scala indicano il potenziale di significato; se si applichi dipende dal
   genere, dalla cultura e dal resto dell’immagine.
4. Guarda **Temperatura per zona** insieme alla scheda **Compositional**:
   il colore può staccare il Given dal New, oppure fare
   rima tra le zone e legarle insieme.

## Errori tipici {#colour-errors}

- **Illuminazione e bilanciamento del bianco.** Una dominante calda dovuta
  alla luce al tungsteno o a un tramonto alza la scala della hue per
  ragioni fotografiche, non progettuali.
- **Compressione e rumore.** Gli artefatti JPEG e il rumore del sensore
  aumentano la modulation; una grafica piatta molto compressa può sembrare
  modulata.
- **Bordi e sfondi.** Un ampio bordo bianco o nero conta in ogni misura.
  Ritaglia l’immagine se il bordo non fa parte di ciò che analizzi.
- **Ciano e altre tinte miste.** Ciano, turchese e tinte simili contano come
  ibride sulla scala della purity, seguendo l’esempio di colore misto del
  libro; un colore di marca di questo tipo non è «impuro» in nessun altro
  senso.
- **La luminosity non è il lustre.** La misura individua il colore che
  risplende, simile a quello di uno schermo. Le superfici riflettenti
  (metallo, lucido) non vengono rilevate.
