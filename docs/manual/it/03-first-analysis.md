# Una prima analisi, passo dopo passo {#first-analysis}

Questo capitolo accompagna un’immagine dal caricamento al report finito. Usa
solo l’essenziale; ogni passaggio rimanda al capitolo che lo spiega per
intero. Scegli un’immagine con delle persone, per esempio una pubblicità o
una fotografia di cronaca: buona parte dell’analisi avrà qualcosa da
mostrare.

## Caricare l’immagine {#load-image}

1. Avvia SemioVis. Quando il motore è pronto, la vista **Analisi** mostra
   **Leggi un’immagine**, con una breve descrizione delle tre metafunzioni.
2. Fai clic su **Scegli immagini** e seleziona un file, oppure trascina il
   file sulla finestra. Sono accettati file JPEG, PNG, WebP, TIFF e BMP.
3. L’immagine compare al centro, con il pannello **Livelli** a sinistra e
   l’**Ispettore** a destra. Il nome del file è mostrato nell’intestazione.

![La vista Analisi prima di caricare un’immagine, con Scegli immagini, Un’intera cartella e Apri progetto.](img/03-empty.png)

## Lasciare che le analisi vengano eseguite {#analyses-run}

4. SemioVis avvia insieme le analisi rappresentazionale, interattiva e
   composizionale. Mentre un’analisi è in corso, la sua scheda
   nell’intestazione mostra un’icona che gira, e l’Ispettore mostra *Analisi
   della metafunzione rappresentazionale…* (o interattiva, composizionale)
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
**Rappresentazionale**, **Interattiva** e **Composizionale** le
sovrapposizioni di quella metafunzione restano in evidenza e le altre vengono
attenuate.

6. **Rappresentazionale.** In alto c’è la **Struttura**, per esempio
   *Narrativo · transazionale*, con una definizione di una riga e la pagina
   del libro. Sotto ci sono i **Partecipanti** (*participants*) trovati,
   ciascuno con la confidenza del rilevamento e i suoi ruoli (Attore, Meta,
   Reagente…; *Actor*, *Goal*, *Reacter*), e i **Vettori** (*vectors*) che li
   collegano. Passa con il puntatore su un partecipante o un vettore
   dell’elenco per evidenziarlo sull’immagine. Vedi [Significato
   rappresentazionale](#representational).
7. **Interattiva.** **Contatto** (*contact*) indica se i partecipanti ti
   guardano (domanda, *demand*) oppure no (offerta, *offer*), con un’etichetta
   **Sguardo** per ogni volto. Seguono **Distanza sociale (figura
   principale)** (*social distance*), **Angolazione verticale** e
   **Angolazione orizzontale**, e il profilo di **Validità** (*validity*;
   **Modalità**, *modality*, nella 2ª edizione) con il suo punteggio e
   l’**Orientamento di codifica** (*coding orientation*). Vedi [Significato
   interattivo](#interactive).
8. **Composizionale.** **Composizione** indica il tipo, per esempio
   *Centrata · centro–margine* o *Oppositiva · Dato–Nuovo* (*Given–New*).
   Sotto ci sono **Valore informativo per zona** (*information value*), il
   **Percorso di lettura** (*reading path*; i suoi punti sono numerati
   sull’immagine) e l’**Incorniciatura** (*framing*). Vedi [Significato
   composizionale](#compositional).
9. **Colore**, **Materialità** e **Testo** derivano dall’analisi
   composizionale: la tavolozza e i tratti distintivi del colore, la
   tecnologia di produzione suggerita e la superficie, e il testo verbale
   letto nell’immagine. Vedi [Colore](#colour), [Materialità](#materiality) e
   [Testo e immagine](#text).

Ciascuna delle prime tre schede termina con un riquadro **Interpretazione**,
il testo scritto a partire dalle etichette, e un riquadro **Tra le
metafunzioni** che tiene in vista l’etichetta principale di ogni
metafunzione. Fai clic su una riga di quel riquadro per passare alla sua
scheda.

![La scheda Rappresentazionale dell’Ispettore per la fotografia di una stretta di mano, con la struttura e l’inizio dell’elenco dei partecipanti.](img/03-representational.png)

## Confermare o modificare un’etichetta {#confirm-or-change}

10. Sotto ogni etichetta ci sono due pulsanti. Fai clic su **Conferma** se
    sei d’accordo: lo stato accanto all’etichetta passa da *Automatico* a
    *Confermato da te*.
11. Se non sei d’accordo, fai clic su **Modifica…** e scegli un altro valore
    dall’elenco. Lo stato diventa *Modificato da te*, il valore automatico
    viene mostrato sotto e il testo di interpretazione di quella metafunzione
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
