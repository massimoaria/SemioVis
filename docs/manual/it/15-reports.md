# Report {#reports}

La vista **Report** trasforma l’analisi di un’immagine in un documento che
puoi leggere, stampare, modificare o pubblicare online. Riguarda l’immagine
selezionata: sceglila prima nella striscia delle miniature di **Analisi**.
Il pulsante **Esporta report** in alto a destra della finestra apre la
stessa vista. Per dati sull’intero corpus, usa invece le esportazioni della
vista **Corpus** (vedi [Esportazioni](#exports)).

![La vista Report con il formato PDF selezionato e il riepilogo della revisione.](img/15-report-view.png)

## Creare un report {#reports-making}

1. Seleziona l’immagine in **Analisi** e completa la revisione.
2. Apri **Report**. La scheda **Contenuto** elenca **Representational**,
   **Interactive** e **Compositional**, ciascuna *pronta* o *non
   analizzata*, e riassume la tua revisione: quante etichette hai
   modificato e confermato, e che cosa hai modificato tra participants e
   vectors.
3. Scegli un **Formato**: **PDF** (*Da leggere e stampare*), **Word** (*Da
   modificare e citare*) o **HTML** (*Una pagina autonoma*).
4. Fai clic su **Salva il report**. Il file viene salvato nella cartella
   Download con il nome dell’immagine seguito da `_semiovis` e
   dall’estensione, per esempio `poster_semiovis.pdf`.

Una metafunction non analizzata viene esclusa dal report. Il pulsante resta
disattivato finché almeno una non è pronta.

Il report usa l’edizione selezionata nelle Impostazioni per i suoi termini
(*modality* o *validity*, *polarized* o *oppositional*) e per il
riferimento a *Reading Images*.

## Formati {#reports-formats}

- **PDF**: A4, con frontespizio, sezioni numerate, tabelle e figure. Usalo
  per leggere, stampare o archiviare.
- **Word** (`.docx`): lo stesso contenuto come testo modificabile, con veri
  titoli e tabelle, da citare o rielaborare in un articolo.
- **HTML**: un unico file con le figure incorporate, che si apre in
  qualsiasi browser e può essere pubblicato online così com’è.

## Sezioni {#reports-sections}

I tre formati condividono la stessa struttura:

1. **Frontespizio** (un’intestazione in HTML): l’identificativo
   dell’immagine, data e ora di generazione (UTC) e una miniatura.
2. **Metadati dell’immagine**: identificativo, larghezza, altezza, formato
   e la miniatura.
3. **Analisi representational**: tipo e sottotipo di struttura, numero di
   vectors, direzione dominante, i participants con i loro ruoli, la figura
   e il testo di interpretazione.
4. **Analisi interactive**: contact, social distance, vertical angle e
   horizontal angle, il punteggio di modality (o validity) e
   il coding orientation, una tabella dei volti, il profilo degli otto
   indicatori, le figure e l’interpretazione.
5. **Analisi compositional**: tipo di composizione, sottotipo o assi,
   triptych, struttura dominante, una tabella delle zone, la tavolozza dei
   colori, il framing (punteggi di connessione e disconnessione e i
   relativi conteggi), il reading path, le figure e
   l’interpretazione.
6. **Colour e materiality**: i tratti distintivi del colore in una tabella
   (ogni valore con i suoi due poli; la luminosity solo nella 3ª edizione),
   una striscia dei colori dominanti, e la production technology con i
   suoi indizi e la surface.
7. **Testo verbale e immagine**, quando l’immagine contiene testo o hai
   codificato la relazione: il testo trovato (tra virgolette, abbreviato se
   lungo), le quattro etichette di composizione e la relazione
   immagine–testo, con una nota che precisa che segue Martinec & Salway
   (2005) e Barthes, non *Reading Images*.
8. **Revisione dell’analista** (vedi sotto).
9. **Riferimenti bibliografici**: *Reading Images* nell’edizione
   selezionata, Martinec & Salway (2005) quando è stata codificata la
   relazione immagine–testo, e SemioVis.

## Figure {#reports-figures}

Il report disegna le proprie figure; non dipende da quali livelli sono
attivi nell’area di lavoro.

- **Sovrapposizione representational**: i participants con i loro ruoli e
  i process vectors.
- **Sovrapposizione interactive**: i volti, la *demand* in blu e
  l’*offer* in grigio.
- **Sovrapposizione compositional**: la griglia semiotica con le etichette
  delle zone e il reading path, numerato a partire dal punto più
  saliente.
- **Sovrapposizione del testo verbale**: i blocchi di testo, numerati in
  ordine di lettura.
- **Diagramma interactive**: le opzioni di ciascun sistema interactive, con
  la scelta di questa immagine evidenziata.
- **Diagramma della composizione**: le dimensioni dello spazio visivo, con
  la struttura di questa immagine evidenziata.
- **Striscia dei colori**: i colori dominanti in proporzione.

I due diagrammi sono disegni originali di SemioVis basati sul cap. 4 e sul
cap. 6, non riproduzioni delle figure del libro, e le didascalie lo
dichiarano. Se il file dell’immagine non è più disponibile, le
sovrapposizioni vengono omesse e restano solo i diagrammi e la striscia dei
colori.

## Come compare la tua revisione {#reports-review}

Il report mostra la codifica dopo la tua revisione. Ogni etichetta che hai
modificato sostituisce quella automatica nella sua sezione, e
l’interpretazione è il testo riscritto dopo le tue modifiche, se c’è stato.

La sezione **Revisione dell’analista** elenca poi, in una tabella con le
colonne *Etichetta*, *Valore* e *Stato*:

- ogni etichetta che hai modificato, con il nuovo valore, contrassegnata
  *modificata dall’analista*;
- ogni etichetta che hai confermato, contrassegnata *confermata
  dall’analista*;
- i tuoi interventi sulla rappresentazione, in una riga sotto *Participants
  e vectors* (per esempio “1 participant aggiunto, 1 vector disegnato”);
- lo sguardo per volto, come *Sguardo, volto 1*, *Sguardo, volto 2* e così
  via.

Una nota spiega che le etichette non elencate non sono state né modificate
né confermate. La sezione viene omessa se non hai revisionato nulla.

Alcune sezioni indicano anche nel testo stesso chi ha impostato
un’etichetta:

- la production technology è accompagnata da *indicazione dell’analista*
  o da *stima dal file* con la sua confidenza;
- ogni etichetta testo e immagine riporta *indicato dall’analista*,
  *confermato dall’analista* o *automatico*;
- la relazione immagine–testo si chiude con *Codificata dall’analista*
  oppure, se hai accettato il suggerimento di un modello, con *Suggerita
  da:* seguito dal modello e *accettata dall’analista*.

> **Nota.** Il report registra se un’etichetta è stata impostata da te o da
> SemioVis, ma non il valore automatico che hai sostituito. Per conservarli
> entrambi, salva il progetto, che memorizza separatamente i risultati
> automatici e la tua revisione (vedi [Progetti](#projects)), oppure esporta
> il **CSV delle codifiche** della vista Affidabilità con SemioVis tra i
> codificatori (vedi [Affidabilità](#reliability-exports)).

## Problemi tipici {#reports-problems}

- **Manca una sezione.** La sua metafunction non è stata analizzata, oppure
  l’analisi non è riuscita. Eseguila dall’Inspector e salva di nuovo il
  report.
- **I termini sono quelli dell’altra edizione.** Il report segue l’edizione
  impostata nelle Impostazioni al momento del salvataggio. Cambia
  l’edizione, aggiorna i risultati e salva di nuovo.
- **L’interpretazione non corrisponde a un’etichetta modificata.** Il testo
  viene riscritto dopo ogni modifica; se la riscrittura non è riuscita,
  l’Inspector mostra *Impossibile riscrivere il testo dopo le tue
  modifiche*. Fai clic su **Rigenera** nella scheda **Interpretazione**
  prima di salvare il report.
