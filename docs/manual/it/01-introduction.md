# Introduzione {#introduction}

SemioVis è un’applicazione desktop per l’analisi socio-semiotica delle
immagini. Segue la grammatica visiva di Gunther Kress e Theo van Leeuwen,
*Reading Images: The Grammar of Visual Design*, nella seconda (2006) e nella
terza (2021) edizione. Per ogni immagine propone una codifica: un insieme di
etichette, ciascuna ricavata da una regola esplicita del libro, e un breve
testo di interpretazione. Tu confermi o modifichi ogni etichetta ed esporti il
risultato come report o come tabella di dati.

L’applicazione è pensata per ricercatori e studenti che codificano immagini a
mano e vogliono una prima codifica coerente e documentata, sia per una singola
immagine sia per un corpus.

## Che cosa analizza SemioVis {#what-it-analyses}

Il libro descrive tre tipi di significato che ogni immagine produce
contemporaneamente: le *metafunzioni* (*metafunctions*). SemioVis le analizza
separatamente e assegna a ciascuna lo stesso colore in tutta l’applicazione e
nei report: ambra per la rappresentazionale, blu per l’interattiva, viola per
la composizionale.

- **Significato rappresentazionale** (*representational meaning*, capitoli
  2–3): chi e che cosa è rappresentato, e che cosa fa. SemioVis rileva i
  partecipanti (*participants*), cerca i vettori (*vectors*) che li collegano
  (un braccio, uno sguardo, una diagonale marcata) e stabilisce se la
  struttura è *narrativa* (*narrative*: i partecipanti agiscono o reagiscono)
  o *concettuale* (*conceptual*: i partecipanti sono mostrati per ciò che
  sono, cioè membri di una classe, parti di un tutto, portatori di un
  simbolo). Vedi [Significato rappresentazionale](#representational).
- **Significato interattivo** (*interactive meaning*, capitoli 4–5): come
  l’immagine si rivolge all’osservatore. Lo sguardo rivolto all’osservatore
  (domanda, *demand*) o la sua assenza (offerta, *offer*), la distanza sociale
  (*social distance*) ricavata dall’inquadratura del corpo, l’angolazione
  verticale e orizzontale, e la modalità (*modality*), cioè il grado in cui
  l’immagine pretende di essere reale. Vedi [Significato
  interattivo](#interactive).
- **Significato composizionale** (*compositional meaning*, capitolo 6): come
  sono disposti gli elementi. Composizione centrata (*centred*) o polarizzata
  (*polarized*), valore informativo (*information value*) di ogni zona,
  salienza (*salience*), incorniciatura (*framing*) e percorso di lettura
  (*reading path*). Vedi [Significato composizionale](#compositional).

All’analisi composizionale si affiancano altre tre analisi:

- **Colore** (capitolo 7): la tavolozza e i tratti distintivi del colore
  (valore, saturazione, purezza, modulazione, differenziazione, tinta e, nella
  3ª edizione, luminosità). Vedi [Colore](#colour).
- **Materialità** (*materiality*, capitolo 7): una tecnologia di produzione
  (*production technology*) suggerita (a mano, registrazione, sintesi; *hand*,
  *recording*, *synthesizing*) e la superficie (*surface*), che registri tu.
  Vedi [Materialità](#materiality).
- **Testo verbale** (capitolo 6): la scrittura letta nell’immagine e la sua
  posizione nella composizione, e la relazione tra immagine e testo, che
  codifichi tu. Vedi [Testo e immagine](#text).

## Due edizioni del libro {#editions}

L’edizione si sceglie nelle **Impostazioni**; quella predefinita è la 3ª
(2021). L’edizione determina i termini usati nell’interfaccia, nei testi di
interpretazione e nei report, i riferimenti di pagina e alcune regole. Le
differenze che contano in pratica:

| 2ª edizione (2006) | 3ª edizione (2021) |
|---|---|
| modalità | validità (*validity*) |
| composizione polarizzata | composizione oppositiva (*oppositional*) |
| processo verbale (*verbal process*) | processo di parola (*speech process*) |
| circolare è un tipo di composizione centrata (2ª ed., p. 209) | circolare è solo una forma del percorso di lettura (3ª ed., p. 215) |

I risultati calcolati con un’edizione vengono segnati come non aggiornati
quando passi all’altra, perché il loro testo è scritto con i termini
dell’altra edizione. Vedi [Edizione](#edition).

## Le etichette automatiche sono una prima codifica {#first-coding}

Ogni etichetta prodotta da SemioVis è una proposta. Le regole sono tratte dal
libro, ma le misure su cui si basano sono approssimazioni: lo sguardo è
stimato dalla posa della testa, non dagli occhi; la salienza viene da un
modello di salienza, non da un osservatore. Alcune categorie non vengono mai
assegnate automaticamente: i processi mentali, di parola (verbali) e di
conversione, la superficie dell’immagine e la relazione immagine–testo. Sul
set di test annotato distribuito con il codice sorgente, l’81% delle
etichette automatiche corrisponde a un valore accettabile (un codificatore,
24 immagini).

Considera la codifica automatica un punto di partenza. L’applicazione
registra quali etichette hai confermato, quali hai modificato e quali hai
lasciato invariate, e i report e le esportazioni mantengono visibile questa
distinzione. Vedi [Rivedere e correggere le etichette](#review).

## Privacy {#privacy}

Tutta l’analisi delle immagini avviene sul tuo computer. Non servono un
account, una connessione a internet né una chiave API. Le immagini, i
risultati e la tua revisione restano sul tuo computer.

I dati lasciano il tuo computer solo se scegli di:

- inserire nelle **Impostazioni** una chiave API per un modello linguistico
  cloud (Anthropic Claude, OpenAI, Google Gemini o Mistral). Il testo di
  interpretazione, e il suggerimento per la relazione immagine–testo, vengono
  allora scritti da quel fornitore, che riceve l’immagine, le caratteristiche
  misurate (o il testo letto nell’immagine) e il contesto che hai scritto per
  essa;
- scaricare nei **Modelli** il modello linguistico locale facoltativo, che
  richiede una connessione a internet solo per il download. Il modello gira
  poi sul tuo computer.

Le chiavi API sono conservate nell’archivio delle credenziali del sistema
operativo (Portachiavi su macOS, Gestione credenziali su Windows) e non
vengono mai scritte nei file di progetto né nelle esportazioni. Vedi [Testo
di interpretazione](#interpretation).

## Come leggere questo manuale {#how-to-read}

- Se usi SemioVis per la prima volta, leggi [Installare SemioVis](#install)
  e segui [Una prima analisi, passo dopo passo](#first-analysis). Quel
  capitolo accompagna un’immagine dal caricamento al report in quindici brevi
  passaggi.
- [L’area di lavoro](#workspace) descrive ogni pannello della schermata
  principale.
- I capitoli sul significato [rappresentazionale](#representational),
  [interattivo](#interactive) e [composizionale](#compositional), sul
  [colore](#colour), sulla [materialità](#materiality) e sul [testo
  verbale](#text) spiegano che cosa significa ogni etichetta, come la calcola
  SemioVis e dove il libro ne parla.
- [Rivedere e correggere le etichette](#review), [Lavorare con un
  corpus](#corpus), [Progetti e secondi codificatori](#projects) e
  [Affidabilità](#reliability) trattano il flusso di codifica di un progetto
  di ricerca.
- [Report](#reports), [Testo di interpretazione](#interpretation),
  [Modelli](#models) e [Impostazioni](#settings) sono capitoli di
  consultazione.
- [Risoluzione dei problemi e domande](#troubleshooting) risponde ai problemi
  pratici; il [Glossario](#glossary) definisce i termini del libro.
- Ogni regola, soglia e riferimento di pagina è elencato nel documento delle
  regole, [*SemioVis and Reading Images: how each label is
  computed*](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), per chi deve citarli o verificarli.

Nell’applicazione, i pulsanti **?** e il tasto **F1** aprono questo manuale
alla sezione dedicata alla parte della schermata che stai usando (vedi
[L’aiuto nell’app](#help)).

I nomi di pulsanti, schede e campi compaiono in grassetto, esattamente come
li mostra l’applicazione. I riferimenti di pagina sono dati per entrambe le
edizioni, nella forma «2ª ed., p. X; 3ª ed., p. Y».
