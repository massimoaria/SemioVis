# Una prima analisi, passo dopo passo {#first-analysis}

Questo capitolo accompagna un’immagine dal caricamento al report finito. Usa
solo l’essenziale; ogni passaggio rimanda al capitolo che lo spiega per
intero. Scegli un’immagine con delle persone, per esempio una pubblicità o
una fotografia di cronaca: buona parte dell’analisi avrà qualcosa da
mostrare.

## Caricare l’immagine {#load-image}

1. Avvia SemioVis. Quando il motore è pronto, la vista **Analisi** mostra
   **Leggi un’immagine**, con una breve descrizione delle tre metafunctions.
2. Fai clic su **Scegli immagini** e seleziona un file, oppure trascina il
   file sulla finestra. Sono accettati file JPEG, PNG, WebP, TIFF e BMP.
3. L’immagine compare al centro, con il pannello **Livelli** a sinistra e
   l’**Ispettore** a destra. Il nome del file è mostrato nell’intestazione.

![La vista Analisi prima di caricare un’immagine, con Scegli immagini, Un’intera cartella e Apri progetto.](img/03-empty.png)

## Lasciare che le analisi vengano eseguite {#analyses-run}

4. SemioVis avvia insieme le analisi representational, interactive e
   compositional. Mentre un’analisi è in corso, la sua scheda
   nell’intestazione mostra un’icona che gira, e l’Ispettore mostra *Analisi
   della metafunction representational…* (o interactive, compositional)
   con un pulsante **Annulla**. Ogni analisi richiede pochi secondi; la prima
   dopo l’avvio può richiedere di più, mentre i modelli finiscono di
   caricarsi.
5. Se vuoi, scrivi una frase sull’immagine in **Contesto per l’interprete**,
   nel pannello Livelli: da dove viene, chi l’ha fatta, per chi. Il contesto
   viene usato dai testi di interpretazione. Per applicarlo a un testo già
   scritto, fai clic su **Rigenera** nella scheda **Interpretazione** di quel
   testo.

## Leggere l’Ispettore, scheda per scheda {#read-tabs}

Le sei schede dell’intestazione scelgono che cosa mostra l’Ispettore. Le
sovrapposizioni sull’immagine si adeguano: nelle schede
**Representational**, **Interactive** e **Compositional** le
sovrapposizioni di quella metafunction restano in evidenza e le altre vengono
attenuate.

6. **Representational.** In alto c’è la **Struttura**, per esempio
   *Narrative · transactional*, con una definizione di una riga e la pagina
   del libro. Sotto ci sono i **Participants** trovati,
   ciascuno con la confidenza del rilevamento e i suoi ruoli (Actor, Goal,
   Reacter…), e i **Vectors** che li
   collegano. Passa con il puntatore su un participant o un vector
   dell’elenco per evidenziarlo sull’immagine. Vedi [Significato
   representational](#representational).
7. **Interactive.** **Contact** indica se i participants ti
   guardano (demand) oppure no (offer), con un’etichetta
   **Sguardo** per ogni volto. Seguono **Social distance (figura
   principale)**, **Angolazione verticale** e
   **Angolazione orizzontale**, e il profilo di **Validity** (**Modality**
   nella 2ª edizione) con il suo punteggio e
   il **Coding orientation**. Vedi [Significato
   interactive](#interactive).
8. **Compositional.** **Composizione** indica il tipo, per esempio
   *Centred · centre–margin* o *Oppositional · Given–New*.
   Sotto ci sono **Information value per zona**, il
   **Reading path** (i suoi punti sono numerati
   sull’immagine) e il **Framing**. Vedi [Significato
   compositional](#compositional).
9. **Colour**, **Materiality** e **Text** derivano dall’analisi
   compositional: la tavolozza e i tratti distintivi del colore, la
   production technology suggerita e la surface, e il testo verbale
   letto nell’immagine. Vedi [Colour](#colour), [Materiality](#materiality) e
   [Testo e immagine](#text).

Ciascuna delle prime tre schede termina con un riquadro **Interpretazione**,
il testo scritto a partire dalle etichette, e un riquadro **Tra le
metafunctions** che tiene in vista l’etichetta principale di ogni
metafunction. Fai clic su una riga di quel riquadro per passare alla sua
scheda.

![La scheda Representational dell’Ispettore per la fotografia di una stretta di mano, con la struttura e l’inizio dell’elenco dei participants.](img/03-representational.png)

## Confermare o modificare un’etichetta {#confirm-or-change}

10. Sotto ogni etichetta ci sono due pulsanti. Fai clic su **Conferma** se
    sei d’accordo: lo stato accanto all’etichetta passa da *Automatico* a
    *Confermato da te*.
11. Se non sei d’accordo, fai clic su **Modifica…** e scegli un altro valore
    dall’elenco. Lo stato diventa *Modificato da te*, il valore automatico
    viene mostrato sotto e il testo di interpretazione di quella metafunction
    viene riscritto in base alla tua scelta (*Riscritto dopo le tue
    modifiche.*). Il pulsante con la freccia circolare accanto a **Modifica…**
    riporta l’etichetta al valore automatico.

Le etichette che non tocchi restano *Automatico*. I report e le esportazioni
registrano lo stato di ogni etichetta. Vedi [Rivedere e correggere le
etichette](#review).

## Esportare un report {#export-report}

12. Fai clic su **Esporta report** in alto a destra. Si apre la vista
    **Report**, che elenca sotto **Contenuto** quali analisi sono pronte e
    quante etichette hai modificato o confermato.
13. Scegli un **Formato**: **PDF** da leggere e stampare, **Word** da
    modificare e citare, **HTML** per una pagina autonoma.
14. Fai clic su **Salva il report**. Quando il file è stato scritto, la vista
    mostra *Salvato nella cartella Download.* Il file prende il nome
    dall’immagine, per esempio `poster_semiovis.pdf`.

Vedi [Report](#reports) per sapere che cosa contiene un report.

## Conservare il tuo lavoro {#keep-work}

15. La sessione non viene salvata quando esci. Per conservare l’immagine, i
    suoi risultati e la tua revisione, apri la vista **Corpus** e fai clic su
    **Salva progetto**. Vedi [Progetti e secondi codificatori](#projects).
