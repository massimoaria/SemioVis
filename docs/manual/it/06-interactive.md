# Significato interactive e validity {#interactive}

La scheda **Interactive** codifica la relazione che l’immagine instaura tra le
persone rappresentate e l’osservatore: il contact, la social distance, il
vertical angle e l’horizontal angle (*Reading Images*, cap. 4) e la
modality, che la 3ª edizione chiama *validity* (cap. 5). L’intestazione
della scheda è **Interactive · Cap. 4–5**.

![La scheda Interactive per la fotografia di tre persone che parlano, con i livelli Volti e sguardo e Punto di fuga attivi.](img/06-interactive-tab.png)

## Che cosa mostra la scheda {#interactive-tab}

- **Contact**: *Demand* o *Offer* in caratteri
  grandi, seguito da quanti volti ti guardano («2 volti su 3 guardano verso
  di te») o da *nessun volto*, e dalla definizione con la sua pagina.
- **Volti**: un blocco per ogni volto, dal più grande. Ognuno inizia con una
  riga come «Volto 1 · close-up · testa girata di 12° · sembra felice»
  (l’espressione compare solo quando il modello delle espressioni è
  abbastanza sicuro), seguita da un campo **Sguardo** da confermare o
  modificare. Passando con il puntatore su un blocco, il volto si evidenzia
  sull’immagine.
- **Social distance (figura principale)**, **Angolazione verticale** e
  **Angolazione orizzontale**, ciascuna con **Conferma** e **Modifica…**.
  Il vertical angle riporta la sua relazione di power (*viewer power*,
  *equality*, *subject power*), l’horizontal angle il suo involvement
  (*high involvement*, *low involvement*).
- **Modality** (2ª edizione) o **Validity** (3ª edizione): un punteggio, un
  radar a otto assi dei marcatori e il menu **Coding orientation**.
- **Interpretazione** e **Tra le metafunctions**, come nelle altre schede.

Sull’immagine, **Volti e sguardo** contorna ogni volto, con linea blu
continua per una demand e grigia tratteggiata per un’offer, con
un’etichetta che indica lo sguardo e la rotazione della testa (per esempio
«Demand · 8°»), e **Punto di fuga** segna il punto usato per il vertical
angle, quando ne è stato trovato uno (vedi [Livelli](#layers)).

## Contact {#interactive-contact}

Il contact viene codificato **per volto** e riassunto per l’immagine. Un
volto è una *demand* quando la testa è rivolta verso l’osservatore, un’*offer*
negli altri casi (2ª ed., p. 118 e pp. 119–120; 3ª ed., p. 117 e
pp. 118–119). Il contact dell’immagine è quello della maggioranza dei volti:
demand solo quando più della metà dei volti sono demand. Un’immagine senza
volti viene mostrata come offer.

Il libro definisce la demand come uno sguardo che incontra quello
dell’osservatore, e non indica alcun angolo. SemioVis stima la posa della
testa, non la direzione degli occhi, e considera frontale un volto entro una
tolleranza di rotazione e inclinazione che è una scelta di SemioVis (valori
nel [documento delle regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Interactive meaning*).

Per rivedere, imposta lo **Sguardo** di ogni volto. L’intestazione
**Contact** segue le tue scelte; non ha pulsanti propri.

## Social distance {#interactive-distance}

La social distance si legge dal *piano*, cioè da quanta parte del corpo
della figura principale mostra l’inquadratura (2ª ed., pp. 124–129; 3ª ed.,
pp. 123–129). La figura principale è la persona con il volto più grande o,
in assenza di volti, la persona più grande. SemioVis trova la parte del corpo
visibile più in basso (testa, spalle, vita, ginocchia, caviglie) dai punti
chiave della posa e fa corrispondere il piano a una distanza:

| Piano | Distanza |
|---|---|
| extreme close-up | intimate |
| close-up, medium close | personal |
| medium, medium long | social |
| long | public |
| very long | very public |

Quando la figura è visibile per intero, la sua altezza nell’inquadratura
distingue medium long, long e very long. Senza punti chiave si usa
l’altezza del riquadro della persona; senza un corpo, la dimensione del
volto. La corrispondenza tra i piani e le cinque distanze del libro, e i
limiti di altezza, sono scelte di SemioVis.

Il campo compare solo quando l’immagine contiene un volto o una persona.
Rivedilo con **Modifica…**: le opzioni sono **Intimate**, **Personal**,
**Social**, **Public**, **Very public**.

## Vertical angle {#interactive-vertical}

Il vertical angle realizza il power (2ª ed., p. 140; 3ª ed.,
pp. 138–140): l’**High angle** dà potere
all’osservatore, l’**Eye level** esprime equality,
il **Low angle** dà potere al participant.

SemioVis cerca il punto in cui convergono le linee quasi verticali. Linee che
convergono sotto l’immagine indicano che la fotocamera guardava verso il
basso (high angle); sopra, verso l’alto (low angle);
un punto molto lontano, o verticali parallele, indicano l’eye level. I
contorni delle persone sono esclusi. Quando le linee verticali sono troppo
poche, si usa invece l’inclinazione dei volti rivolti all’osservatore; in
loro assenza il risultato è l’eye level. Il numero di linee necessario
e la distanza considerata «lontana» sono scelte di SemioVis.

## Horizontal angle {#interactive-horizontal}

L’horizontal angle realizza l’involvement (2ª ed.,
p. 136; 3ª ed., pp. 133–138): **Frontal** per l’involvement,
**Oblique** per il distacco (*detachment*). SemioVis usa,
nell’ordine, la rotazione mediana dei volti, la rotazione del busto della
persona principale (dal rapporto tra la larghezza delle spalle e la lunghezza
del busto) e, nelle scene senza persone, la posizione orizzontale del punto
di fuga. I limiti tra frontal e oblique sono scelte di SemioVis.

## Modality o validity {#interactive-modality}

La 3ª edizione rinomina la modality *validity*; l’app segue l’edizione che
hai scelto nelle [Impostazioni](#edition). SemioVis misura gli otto
marcatori del libro (2ª ed., pp. 160–161; 3ª ed., pp. 156–158) su una scala
da 0 a 1. Sul radar sono indicati come:

- **Saturation**, **Differentiation**, **Modulation** (i tre marcatori
  del colore);
- **Contesto** (contextualization), **Dettaglio**
  (representation), **Depth**,
  **Illumination**, **Brightness**.

I marcatori sono mostrati come un profilo, non sommati, perché nella stessa
immagine possono muoversi in direzioni opposte. Il contorno blu continuo è
*questa immagine*; il contorno tratteggiato indica, per ogni marcatore, il
valore più reale per il coding orientation corrente.

### Coding orientation {#interactive-coding}

Ciò che conta come «reale» dipende dal coding orientation (2ª ed.,
pp. 165–166; 3ª ed., pp. 159–165). Sceglilo nel menu **Coding
orientation** in fondo al riquadro, oppure nelle Impostazioni:

- **Naturalistic**: il criterio del realismo fotografico; il
  punteggio è massimo quando i marcatori si collocano vicino a un livello
  fotografico tipico.
- **Sensory**: di più è più reale (immagini sature, profonde,
  riccamente modulate, come nella pubblicità di cibi o profumi).
- **Technological**: di meno è più reale (l’aspetto ridotto
  di un diagramma o di un progetto tecnico).
- **Abstract**: la riduzione di colore, contesto, dettaglio e
  profondità conta come più reale (immagini scientifiche e artistiche).

Il **punteggio** è calcolato per l’orientamento scelto. Le formule e la norma
fotografica sono scelte di SemioVis che seguono la forma delle scale del
libro; non sono valori tratti dal libro (vedi il [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Modality /
validity*).

Cambiare l’orientamento segna come non aggiornati i risultati interactive
dell’immagine: l’Ispettore mostra **Le impostazioni sono cambiate dopo questa
analisi.** con un pulsante **Aggiorna**. L’orientamento è un’impostazione di
analisi, quindi vale per l’intera sessione, non per una sola immagine (vedi
[Impostazioni di analisi](#analysis-settings)).

> **Nota.** Il punteggio di modality e il coding orientation non hanno
> i pulsanti **Conferma** o **Modifica…**. Scegli l’orientamento adatto al
> contesto dell’immagine; il profilo in sé è una misura, non un’etichetta.

![Il radar della validity (modality): il profilo di questa immagine confrontato con la validity massima per il coding orientation.](img/06-modality-radar.png)

## Errori tipici {#interactive-errors}

- **Occhi e testa.** Una testa girata di tre quarti con gli occhi
  sull’obiettivo è una demand nel senso del libro, ma può essere codificata
  come offer; una testa frontale con gli occhi rivolti altrove può essere
  codificata come demand. Controlla ogni volto.
- **Volti mancati.** Profili, volti molto piccoli, volti in ombra e volti
  disegnati spesso non vengono rilevati; il contact viene allora deciso dai
  volti trovati, oppure impostato su offer. L’affidabilità considera
  un’immagine senza volti rilevati come priva di etichetta di contact (vedi
  [Affidabilità](#reliability)).
- **Corpi tagliati.** Una figura tagliata dal bordo dell’inquadratura, o
  nascosta dietro un tavolo, può essere letta come un piano più ravvicinato
  del previsto.
- **Più persone.** La distanza è codificata solo per la figura principale.
  Nelle scene di gruppo, decidi su quale figura debba basarsi la lettura.
- **Architettura e fotocamere inclinate.** Le verticali convergenti degli
  edifici sono un buon indizio; una fotocamera ruotata o una scena senza
  verticali non lo sono, e il ripiego sull’inclinazione dei volti è debole.
- **Orientamento lasciato su quello predefinito.** Il punteggio è relativo
  all’orientamento. Un diagramma valutato con l’orientamento naturalistic
  sembra avere una modality bassa per la ragione sbagliata.
