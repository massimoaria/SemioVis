# Testo verbale e immagine {#text}

Molte immagini combinano una figura e una scritta: manifesti, pubblicità,
copertine, infografiche, meme. *Reading Images* tratta la scrittura come uno
degli elementi della pagina, letto con gli stessi tre sistemi che valgono per
il resto della composizione: *valore informativo* (*information value*),
*salienza* (*salience*) e *incorniciatura* (*framing*) (*Composition and the
multimodal text*, 2ª ed., pp. 177–178; 3ª ed., pp. 182–184). La scheda
**Testo** applica questo principio alla scrittura che SemioVis trova
nell’immagine e ti permette poi di codificare la relazione tra testo e
immagine. L’intestazione della scheda è **Testo · Cap. 6**.

La scheda viene compilata dall’analisi composizionale.

![La scheda Testo per un manifesto, con il livello Testo verbale attivo e la relazione immagine–testo codificata.](img/10-text-tab.png)

## Lettura del testo (OCR) {#text-ocr}

SemioVis legge la scrittura con un modello di riconoscimento ottico dei
caratteri, PP-OCRv6 small, sul tuo computer: in questa fase nulla viene
inviato in rete. Il livello **Testo verbale** contorna ciascun blocco
trovato, numerato in ordine di lettura (vedi [Livelli](#layers)).

La scheda **Testo nella composizione** indica la quota dell’immagine coperta
dal testo, il numero di blocchi e il testo di ciascun blocco. I blocchi letti
con bassa confidenza sono mostrati in grigio; passa il puntatore su un blocco
per vederne la confidenza.

SemioVis considera l’immagine come dotata di testo solo quando ce n’è
abbastanza: almeno 3 caratteri e una quota minima dell’immagine (soglie
scelte da SemioVis, vedi [il documento delle regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Verbal text and image*). Altrimenti la scheda
mostra **Nessun testo verbale trovato**, perché non è stata rilevata alcuna
scritta oppure perché sono stati letti solo pochi caratteri.

> **Nota.** Il testo è mostrato a titolo di riferimento. Non puoi correggerlo
> nell’app: correggi invece le etichette. L’OCR legge meglio il testo stampato
> nitido; scrittura a mano, caratteri curvi o decorativi, testo in prospettiva
> e corpi molto piccoli vengono spesso persi o letti male.

## Le quattro etichette di composizione {#text-labels}

Ogni etichetta ha **Conferma** e **Modifica…** come nelle altre schede.
SemioVis confronta il centro del testo con il centro dell’immagine, dove il
centro dell’immagine è il centro della salienza esterna al testo.

| Etichetta | Opzioni | Pagine |
|---|---|---|
| **Ideale–Reale** | **Immagine Ideale (in alto), testo Reale (in basso)**; **Testo Ideale (in alto), immagine Reale (in basso)**; **Nessuno dei due sopra l’altro** | 2ª ed., pp. 186–187; 3ª ed., pp. 190–191 |
| **Dato–Nuovo** | **Immagine Dato (a sinistra), testo Nuovo (a destra)**; **Testo Dato (a sinistra), immagine Nuovo (a destra)**; **Nessuno dei due accanto all’altro** | 2ª ed., p. 183 |
| **Incorniciatura tra testo e immagine** | **Segregati: una linea li divide**; **Separati: spazio vuoto tra loro**; **Integrati: testo sovrapposto all’immagine** | 2ª ed., p. 178; 3ª ed., pp. 183, 204–208 |
| **Elemento più saliente** | **L’immagine**; **Il testo** | 2ª ed., p. 205; 3ª ed., pp. 211–215 |

In sintesi:

- **Ideale–Reale** (*Ideal–Real*) e **Dato–Nuovo** (*Given–New*): quando i
  due centri sono abbastanza distanti sull’asse verticale (o orizzontale),
  quello in alto (o a sinistra) è Ideale (o Dato). Altrimenti la risposta è
  *nessuno dei due*. La distanza è una scelta di SemioVis.
- **Incorniciatura**: *segregati* (*segregated*) quando una lunga linea di
  cornice corre tra testo e immagine; altrimenti *separati* (*separated*)
  quando lo sfondo attorno al testo è uniforme; altrimenti *integrati*
  (*integrated*), con il testo sovrapposto all’immagine. Che cosa conti come
  linea lunga e come sfondo uniforme è una scelta di SemioVis.
- **Elemento più saliente**: *il testo* quando il punto più forte della mappa
  di salienza cade su un blocco di testo, oppure quando il testo raccoglie
  almeno metà della salienza totale; altrimenti *l’immagine*.

Il passo su immagine e testo come Dato e Nuovo si trova solo nella 2ª
edizione. Con la 3ª edizione selezionata l’etichetta compare comunque, con il
riferimento *(2ª ed., p. 183)*.

Con **Direzione di lettura** impostata da destra a sinistra, l’etichetta
Dato–Nuovo viene specchiata: il Dato è a destra, e le opzioni lo indicano,
per esempio **Immagine Dato (a destra), testo Nuovo (a sinistra)**.

## La relazione immagine–testo {#text-relation}

La scheda **Relazione immagine–testo** registra come testo e immagine si
relazionano sul piano del significato. Queste categorie **non fanno parte di
*Reading Images*** e nessuna regola di SemioVis le assegna: le codifichi tu.

- **Status**, secondo Martinec & Salway (2005): se testo e immagine sono
  sullo stesso piano o se uno dipende dall’altro. Opzioni: **Eguale ·
  indipendente**, **Eguale · complementare**, **Diseguale · immagine
  subordinata al testo**, **Diseguale · testo subordinato all’immagine**.
- **Relazione logico-semantica**, secondo Martinec & Salway (2005): come uno
  sviluppa l’altro. Opzioni: **Elaborazione · esposizione**, **Elaborazione
  · esemplificazione**, **Estensione**, **Aumento · tempo**, **Aumento ·
  luogo**, **Aumento · causa o scopo**, **Proiezione · locuzione
  (discorso)**, **Proiezione · idea (pensiero)**.
- **Barthes**: **Ancoraggio** (*anchorage*), quando il testo fissa quale dei
  possibili significati dell’immagine è quello inteso, oppure **Ricambio**
  (*relay*), quando testo e immagine portano ciascuno una parte del
  messaggio. Sono termini di Roland Barthes, discussi nel libro (2ª ed.,
  p. 18; 3ª ed., pp. 20–21).

Ogni menu parte da **Non impostato**. I tre campi non entrano in alcun testo
di interpretazione.

Riferimento: Martinec, R., & Salway, A. (2005). A system for image–text
relations in new (and old) media. *Visual Communication*, 4(3), 337–371.

### Il pulsante Suggerisci {#text-suggest}

Se è disponibile un modello linguistico, **Suggerisci** gli chiede di proporre
tutti e tre i valori, con una motivazione di una frase. Mentre lavora, il
pulsante mostra **Richiesta al modello…**. Il suggerimento compare in un
riquadro intitolato *Suggerimento (fonte: …): verificalo prima di
accettarlo*:

1. Leggi lo status, la relazione e il valore di Barthes proposti, e la
   motivazione.
2. Fai clic su **Accetta** per impostare tutti e tre i valori, oppure su
   **Chiudi** per scartarli.
3. Dopo l’accettazione, la scheda riporta *Suggerimento accettato da te
   (fonte: …)*, e il report indica quale modello ha suggerito le etichette.
4. Se poi modifichi a mano uno qualsiasi dei tre valori, la nota viene
   rimossa: la codifica è tua.

Il modello deve rispondere con valori presi dagli elenchi qui sopra; qualsiasi
altra risposta viene rifiutata con un messaggio, e puoi riprovare o
codificare la relazione da solo.

**Suggerisci** usa gli stessi motori, nello stesso ordine, del testo di
interpretazione (vedi [I motori](#engines)). Senza il modello locale e senza
una chiave cloud, oppure con il motore impostato su **Solo regole (veloce,
senza modello)**, al posto del pulsante compare la riga *Per avere un
suggerimento, installa il modello locale (Modelli) o aggiungi una chiave
cloud (Impostazioni).*

### Che cosa viene inviato quando risponde un modello cloud {#text-suggest-privacy}

Quando il suggerimento arriva da un fornitore cloud (Anthropic, OpenAI,
Gemini o Mistral), a quel fornitore parte una richiesta con:

- l’immagine, come JPEG della copia che SemioVis analizza (al massimo 1600 px
  sul lato lungo);
- il testo letto dall’OCR, con tutti i blocchi uniti, troncato a 1.500
  caratteri;
- il testo che hai scritto in **Contesto per l’interprete**, se presente;
- istruzioni fisse che definiscono i tre insiemi di valori.

Nient’altro del progetto viene inviato: nessun’altra etichetta, nessuna
revisione, nessun nome di file. Con il modello locale la stessa richiesta
resta sul tuo computer.

## Errori tipici {#text-errors}

- **Testo dentro l’immagine.** Insegne, etichette sui prodotti e scritte sui
  vestiti vengono lette come testo e possono trasformare una fotografia in
  un’immagine “con testo”. Decidi se quella scritta fa parte
  dell’impaginazione che stai analizzando.
- **Titoli non rilevati.** I caratteri stilizzati dei titoli sono spesso il
  testo più saliente e quello che più facilmente sfugge, il che sposta tutti
  i centri.
- **Testo distribuito sulla pagina.** Quando il testo si trova sia sopra sia
  sotto l’immagine, i centri possono coincidere, dando *nessuno dei due* su
  entrambi gli assi. Codifica tu la disposizione dominante.
- **Incorniciatura su sfondo movimentato.** Un testo su un pannello uniforme
  sovrapposto a una fotografia può essere letto come *separati* o come
  *integrati*; verifica quale dei due intende il progetto grafico.
- **Suggerimenti del modello.** Un modello linguistico può fraintendere la
  relazione, soprattutto in caso di ironia, metafora o testo che rimanda a
  qualcosa fuori dall’immagine. Tratta ogni suggerimento come una bozza.
