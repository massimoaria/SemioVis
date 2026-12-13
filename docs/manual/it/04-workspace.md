# L’area di lavoro {#workspace}

La finestra di SemioVis ha tre parti fisse: l’**intestazione** in alto, la
**barra laterale** lungo il bordo sinistro e l’area principale, che mostra la
vista scelta nella barra laterale. La maggior parte del lavoro si svolge nella
vista **Analisi**, divisa in tre colonne: **Livelli** a sinistra, l’immagine
al centro con la striscia delle miniature sotto, e l’**Ispettore** a destra.

![La vista Analisi con un’immagine caricata: intestazione, barra laterale, pannello Livelli, immagine con le sovrapposizioni, striscia delle miniature e Ispettore.](img/04-workspace.png)

## L’intestazione {#header}

Da sinistra a destra, l’intestazione mostra:

- il nome SemioVis e il nome del file dell’immagine sullo schermo;
- sei schede, **Rappresentazionale**, **Interattiva**, **Composizionale**,
  **Colore**, **Materialità** e **Testo**, che scelgono che cosa mostra
  l’[Ispettore](#inspector). Se fai clic su una scheda da un’altra vista,
  torni ad **Analisi**. Un’icona che gira su una scheda indica che la sua
  analisi è in corso; un punto rosso indica che non è riuscita. Colore,
  Materialità e Testo sono calcolati dall’analisi composizionale, quindi ne
  condividono lo stato;
- un pulsante di stato per il motore di interpretazione. Mostra **Nessun
  modello locale**, **Avvio del modello locale**, **Download del modello**
  con una percentuale, **Modello locale pronto**, oppure **Testo a regole**
  quando nelle Impostazioni hai scelto solo le regole. Fai clic per aprire
  la vista **Modelli**;
- **Esporta report**, che apre la vista **Report** per l’immagine sullo
  schermo (vedi [Report](#reports)).

## La barra laterale {#rail}

La barra laterale contiene un’icona per ogni vista. Passa con il puntatore su
un’icona per vederne il nome.

| Icona | Apre |
|---|---|
| **Analisi** | l’immagine, le sue sovrapposizioni e l’Ispettore (questo capitolo) |
| **Corpus** | tutte le immagini della sessione in un’unica tabella, con filtri, confronto ed esportazioni ([Lavorare con un corpus](#corpus)) |
| **Affidabilità** | l’accordo tra codificatori ([Affidabilità](#reliability)) |
| **Report** | il report per l’immagine sullo schermo ([Report](#reports)) |
| **Modelli** | il modello linguistico locale e lo stato dei modelli di visione ([Modelli](#models)) |
| **Guida** | questo manuale, con l’indice e un campo di ricerca ([L’aiuto nell’app](#help)) |
| **Impostazioni** (in basso) | la finestra delle Impostazioni ([Impostazioni](#settings)) |

Le **Impostazioni** sono una finestra di dialogo sopra la vista corrente, non
una vista a sé.

## Livelli {#layers}

Il pannello **Livelli** attiva e disattiva le sovrapposizioni disegnate
sull’immagine. Ogni livello ha una casella di spunta e un quadratino nel
colore della sua metafunzione. I livelli cambiano solo ciò che vedi sullo
schermo e nell’esportazione **PNG**; non cambiano l’analisi.

| Livello | Metafunzione | Attivo all’avvio | Che cosa disegna |
|---|---|---|---|
| **Partecipanti** | rappresentazionale | sì | un riquadro attorno a ogni partecipante (*participant*), con il suo nome e i suoi ruoli |
| **Vettori di processo** | rappresentazionale | sì | i vettori (*vectors*) che realizzano un processo: azioni, linee dello sguardo, linee che uniscono partecipanti |
| **Linee diagonali** | rappresentazionale | no | le altre linee marcate trovate nell’immagine, che non collegano partecipanti |
| **Volti e sguardo** | interattiva | sì | un riquadro attorno a ogni volto, con l’etichetta *Domanda* o *Offerta* (*demand*, *offer*) e la rotazione della testa in gradi, e una freccia per la direzione della testa |
| **Punto di fuga** | interattiva | no | un mirino sul punto di fuga, quando cade dentro l’immagine |
| **Griglia semiotica** | composizionale | sì | la griglia 3 × 3 o 2 × 2, con l’etichetta di ogni zona (per esempio *Centro*, *Dato*, *Ideale*; *Centre*, *Given*, *Ideal*) |
| **Percorso di lettura** | composizionale | sì | i punti salienti, numerati a partire dal più saliente |
| **Linee di cornice** | composizionale | no | le linee che dividono l’immagine in regioni separate |
| **Mappa di salienza** | composizionale | no | la mappa di salienza come sovrapposizione a colori |
| **Testo verbale** | composizionale | sì | un contorno tratteggiato attorno a ogni blocco di testo letto nell’immagine |

Il cursore **Opacità della mappa** sotto l’elenco regola quanto la mappa di
salienza copre l’immagine (60% all’avvio).

Quando è selezionata la scheda Rappresentazionale, Interattiva o
Composizionale, le sovrapposizioni delle altre due metafunzioni vengono
attenuate, così risalta quella che stai leggendo.

## L’immagine {#stage}

La colonna centrale mostra l’immagine a piena risoluzione con le
sovrapposizioni sopra.

- **Zoom**: scorri sull’immagine per ingrandirla, fino all’800%. Il livello
  di zoom compare in basso a destra con l’indicazione *doppio clic per
  adattare*.
- **Spostamento**: quando l’immagine è ingrandita, trascinala per spostarla.
- **Adatta**: fai doppio clic sull’immagine per tornare alla vista intera.
- **Evidenziazione**: passando con il puntatore su un partecipante, un
  vettore, un volto o una zona nell’Ispettore, lo evidenzi sull’immagine.
- **PNG** (in alto a destra) salva l’immagine a grandezza piena con le
  sovrapposizioni visibili in quel momento, come `<image name>_semiovis.png`.
  Prima attiva o disattiva i livelli per scegliere che cosa mostra la
  figura.

Quando è selezionata la scheda Rappresentazionale, una barra degli strumenti
in alto a sinistra offre **Osserva**, **Partecipante**, **Azione** e
**Sguardo**. **Osserva** è la modalità normale; gli altri tre disegnano
sull’immagine per correggere la lettura rappresentazionale. Vedi
[L’editor](#editor).

Puoi rilasciare file di immagine in qualsiasi punto della vista Analisi per
aggiungerli alla sessione: il messaggio *Rilascia per aggiungere le immagini*
conferma la zona di rilascio.

## La striscia delle miniature {#filmstrip}

Sotto l’immagine, la striscia delle miniature mostra una miniatura per ogni
immagine della sessione, nell’ordine in cui sono state aggiunte.

- Fai clic su una miniatura per aprire quell’immagine. Ogni analisi che le
  manca, o le cui impostazioni sono cambiate da quando è stata eseguita,
  parte subito.
- Un’icona che gira su una miniatura indica che un’analisi è in corso;
  un’icona di avviso rossa indica che un’analisi non è riuscita. Apri
  l’immagine per vedere l’errore e fai clic su **Riprova**.
- Passa con il puntatore su una miniatura e fai clic sulla piccola croce
  nell’angolo per rimuovere l’immagine dalla sessione. Le sue analisi in
  corso vengono annullate. Non si può annullare l’operazione.
- Il pulsante **+** (**Aggiungi immagini**) aggiunge file; il pulsante della
  cartella accanto (**Aggiungi una cartella di immagini**) aggiunge tutte le
  immagini di una cartella. Vedi [Aggiungere molte immagini](#adding-images).

I problemi di caricamento (un file che non è un’immagine, un file oltre i
50 MB) sono elencati accanto ai pulsanti; fai clic sulla croce per chiuderli.

## Impostazioni di analisi {#analysis-settings}

Il blocco **Impostazioni di analisi** nel pannello Livelli mostra le
impostazioni da cui dipendono i risultati correnti:

- **Lettura**: *Da sinistra a destra* o *Da destra a sinistra*;
- **Codifica**: l’orientamento di codifica (*coding orientation*:
  Naturalistico, Sensoriale, Tecnologico, Astratto);
- **Griglia**: 3 × 3 o 2 × 2;
- **Salienza**: il metodo di salienza (Residuo spettrale, Itti–Koch o
  Appresa (UNISAL)).

**Modifica…** apre la finestra delle Impostazioni. L’edizione del libro non
è elencata qui; si trova nella stessa finestra. Che cosa fa ogni
impostazione è descritto in [Impostazioni](#settings).

## Contesto per l’interprete {#context}

Quando un’immagine è aperta, il pannello Livelli termina con una casella di
testo, **Contesto per l’interprete**. Scrivici ciò che la sola immagine non
può dire: dove è stata pubblicata, chi l’ha fatta, per chi, quando. Per
esempio: *Prima pagina di un quotidiano nazionale, marzo 2020, durante il
primo lockdown.*

- Il contesto viene passato al motore di interpretazione insieme alle
  caratteristiche misurate, così il testo può collocare l’immagine nel suo
  ambito. Non cambia nessuna etichetta.
- Viene inviato con ogni nuova analisi e ogni testo riscritto. Per
  applicarlo ai testi già scritti, fai clic su **Rigenera** nei loro
  riquadri **Interpretazione**.
- Viene conservato nei file di progetto e nella colonna `context`
  dell’esportazione CSV.
- Se usi un motore cloud, il contesto viene inviato al fornitore insieme
  all’immagine.

## L’aiuto nell’app {#help}

Questo manuale fa parte dell’applicazione. Ci sono tre modi per aprirlo:

- il pulsante **?** accanto al titolo di ogni scheda dell’Ispettore, del
  pannello **Livelli**, della barra degli strumenti di modifica e di ogni
  vista (**Corpus**, **Affidabilità**, **Report**, **Modelli**,
  **Impostazioni**) apre il manuale in un pannello a destra, alla sezione su
  quella parte della schermata;
- **F1**, oppure **Cmd+?** su macOS e **Ctrl+?** su Windows, fa lo stesso
  per il punto in cui ti trovi: la scheda sullo schermo in **Analisi**, la
  vista, oppure la finestra delle Impostazioni quando è aperta;
- la vista **Guida** nella barra laterale mostra l’intero manuale con
  l’indice e un campo di ricerca.

Nel pannello dell’aiuto, i collegamenti ad altre sezioni le aprono nel
pannello stesso, e la freccia in alto torna indietro. **Apri il manuale**
mostra la stessa sezione nella vista **Guida**; **Esc** chiude il pannello.
Un PDF del manuale è allegato a ogni release sulla pagina GitHub del
progetto; la vista **Guida** vi rimanda.

![Il pannello dell’aiuto aperto dal pulsante **?** della scheda Testo.](img/04-help.png)

## L’Ispettore {#inspector}

L’Ispettore, a destra, mostra i risultati per la scheda selezionata
nell’intestazione. La prima riga indica la scheda e i capitoli del libro a
cui fa riferimento, per esempio *Rappresentazionale · Cap. 2–3*.

| Scheda | Capitoli | Contenuti principali |
|---|---|---|
| **Rappresentazionale** | 2–3 | Struttura, Partecipanti, Vettori, Interpretazione |
| **Interattiva** | 4–5 | Contatto, i Volti e il loro Sguardo, Distanza sociale, Angolazione verticale e orizzontale, Validità (Modalità) con l’Orientamento di codifica, Interpretazione |
| **Composizionale** | 6 | Composizione, Valore informativo per zona, Percorso di lettura, Incorniciatura, Interpretazione |
| **Colore** | 5–7 | Colori dominanti, Tratti distintivi del colore, Temperatura per zona |
| **Materialità** | 7 | Tecnologia di produzione, Cosa mostra il file, Superficie |
| **Testo** | 6 | Testo nella composizione, le sue quattro etichette di posizione, Relazione immagine–testo |

Anche le prime tre schede terminano con un riquadro **Tra le metafunzioni**:
una riga ciascuna per struttura, contatto, distanza, angolazione,
composizione e percorso di lettura, dopo la tua revisione. Fai clic su una
riga per passare alla sua scheda.

### Avanzamento, errori e risultati non aggiornati {#run-states}

La parte superiore dell’Ispettore riporta lo stato dell’analisi su cui si
basa la scheda:

- *Analisi della metafunzione …* con **Annulla** mentre viene eseguita per la
  prima volta; *Aggiornamento…* con **Annulla** quando viene eseguita di
  nuovo su un risultato precedente.
- *In attesa…* con un pulsante **Analizza** quando l’analisi non è stata
  avviata, per esempio dopo che l’hai annullata.
- **L’analisi non è riuscita**, il motivo e **Riprova**.
- *Le impostazioni sono cambiate dopo questa analisi.* con un pulsante
  **Aggiorna** quando il risultato è stato calcolato con impostazioni
  diverse o con un’altra edizione. Il vecchio risultato resta sullo schermo
  finché non lo aggiorni.

Le tue conferme e modifiche vengono mantenute quando un’analisi viene
eseguita di nuovo: sono applicate al nuovo risultato, e il suo testo viene
riscritto di conseguenza. Vedi [Rivedere e correggere le etichette](#review).

### Il riquadro Interpretazione {#inspector-interpretation}

Il riquadro **Interpretazione** mostra il testo per la metafunzione. Una riga
sotto il testo indica quale motore l’ha scritto: il modello locale, le
regole, un fornitore cloud, oppure *il miglior motore disponibile* quando il
motore è impostato per scegliere da solo. Dopo che hai modificato
un’etichetta, il riquadro mostra *Riscritto dopo le tue modifiche.*
**Rigenera** scrive di nuovo il testo: lo riscrive dalle tue etichette
corrette se ne hai modificate, altrimenti esegue di nuovo l’analisi. Vedi
[Il riquadro Interpretazione](#interpretation-card) nel capitolo [Testo di
interpretazione](#interpretation).
