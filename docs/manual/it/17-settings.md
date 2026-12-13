# Impostazioni {#settings}

Apri la finestra delle Impostazioni con l’icona **Impostazioni** in fondo
alla barra laterale, oppure con **Modifica…** sotto **Impostazioni di
analisi** nel pannello Livelli. La finestra ha due gruppi, **Analisi** e
**Interpretazione**; il primo contiene anche la **Lingua**
dell’interfaccia. Le modifiche hanno effetto quando fai clic su
**Salva**; **Annulla** o la croce chiudono la finestra senza salvare.

![La finestra delle Impostazioni con i gruppi Analisi e Interpretazione.](img/17-settings.png)

Le impostazioni vengono conservate sul tuo computer tra una sessione e
l’altra. Le chiavi API sono conservate separatamente, nell’archivio delle
credenziali di sistema (vedi [Chiavi API](#api-keys)).

## Analisi {#settings-analysis}

Queste cinque impostazioni modificano i risultati. Ogni risultato ricorda le
impostazioni con cui è stato calcolato. Quando salvi una modifica:

- l’immagine a schermo viene analizzata di nuovo;
- le altre immagini vengono aggiornate quando le apri.

Le tue conferme e modifiche vengono conservate e applicate ai nuovi
risultati. La finestra stessa lo ricorda: *Le modifiche aggiornano
l’immagine aperta; le altre si aggiornano quando le apri.*

| Impostazione | Influisce su |
|---|---|
| **Edizione di Reading Images** | ogni analisi (termini, riferimenti di pagina, testo di interpretazione) |
| **Direzione di lettura** | composizionale (e colore, materialità, testo) |
| **Orientamento di codifica** | interattiva |
| **Griglia** | composizionale (e colore, materialità, testo) |
| **Salienza** | composizionale (e colore, materialità, testo) |

I file di progetto registrano queste cinque impostazioni, e aprire un
progetto le adotta (vedi [Aprire un progetto](#open-project)).

### Lingua {#language}

**Lingua**, in cima al gruppo, sceglie la lingua dell’interfaccia, dei testi
di interpretazione e dei report: English, Italiano, Français o Español. Al
primo avvio SemioVis segue la lingua del sistema. Non è una delle cinque
impostazioni sopra: non cambia nessuna etichetta, quindi i risultati non
vengono ricalcolati. I testi di interpretazione scritti in un’altra lingua
vengono riscritti nella nuova quando apri la loro immagine. I termini del
libro compaiono tradotti, con l’originale inglese nel glossario e nei
suggerimenti; le esportazioni CSV e JSON e i file di progetto conservano i
codici inglesi, così i file di analisti che lavorano in lingue diverse si
possono confrontare.

### Edizione {#edition}

**Edizione di Reading Images** sceglie l’edizione che SemioVis segue:

- **3ª edizione (2021): validità, oppositiva** (predefinita);
- **2ª edizione (2006): modalità, polarizzata**.

L’edizione cambia:

- i termini nell’interfaccia, nei testi di interpretazione e nei report:
  *validità* (*validity*) per *modalità* (*modality*), *oppositiva*
  (*oppositional*) per *polarizzata* (*polarized*), *di parola* (*speech*)
  per il processo *verbale* (*verbal*);
- i riferimenti di pagina indicati accanto alle etichette e nei report;
- una regola: la 3ª edizione non considera più *circolare* (*circular*) un
  tipo di composizione, ma solo una forma del percorso di lettura (3ª ed.,
  p. 215). Il tratto del colore *luminosità* (*luminosity*) è trattato solo
  nella 3ª edizione.

I codici nelle esportazioni CSV e JSON non cambiano con l’edizione (vedi
[Come vengono scritti i valori](#csv-values)). Per le differenze nel
dettaglio, vedi [Due edizioni del libro](#editions) e i capitoli dedicati a
ciascuna metafunzione.

### Direzione di lettura {#reading-direction}

**Direzione di lettura** può essere **Da sinistra a destra** (predefinita) o
**Da destra a sinistra (arabo, ebraico)**. Il libro legge la sinistra di una
composizione polarizzata in orizzontale come *Dato* (*Given*) e la destra
come *Nuovo* (*New*) (2ª ed., p. 181; 3ª ed., pp. 185–190), una lettura
legata alla scrittura da sinistra a destra. Con **Da destra a sinistra** i
due lati vengono scambiati. Usala per immagini realizzate per lettori di
scritture da destra a sinistra.

### Orientamento di codifica {#coding-orientation}

**Orientamento di codifica** (*coding orientation*) stabilisce il criterio
rispetto al quale si giudica la validità (modalità) (2ª ed., pp. 165–166;
3ª ed., pp. 159–165):

- **Naturalistico** (predefinito): quanto l’immagine corrisponde a ciò che si
  vedrebbe a occhio nudo, come nella fotografia giornalistica;
- **Sensoriale**: il principio del piacere delle immagini pubblicitarie,
  gastronomiche e di moda, dove il colore intensificato aumenta la validità;
- **Tecnologico**: l’utilità pratica di un diagramma o di un progetto
  tecnico;
- **Astratto**: l’orientamento scientifico o artistico, dove la riduzione
  all’essenziale aumenta la validità.

La stessa impostazione è offerta come **Orientamento di codifica** sotto il
profilo di validità nella scheda Interattiva, dove ha effetto
immediatamente, senza passare dalla finestra. Vedi [Il significato
interattivo](#interactive).

### Griglia {#grid}

**Griglia** divide l’immagine in **3 × 3** (predefinita) o **2 × 2** zone.
Le zone sono usate per il pannello **Valore informativo per zona**, per il
livello **Griglia semiotica**, per la temperatura del colore per zona e per
il CSV delle zone. Il tipo di composizione, invece, viene deciso sui terzi
della mappa di salienza qualunque griglia tu scelga. Vedi [Il significato
composizionale](#compositional).

### Salienza {#saliency}

**Salienza** sceglie come viene calcolata la mappa di salienza. La mappa
determina la salienza, il valore informativo per zona e il percorso di
lettura.

- **Residuo spettrale** (predefinito): una misura rapida di ciò che spicca
  rispetto al resto dell’immagine.
- **Itti–Koch**: il modello classico che combina contrasti di intensità,
  colore e orientamento.
- **Appresa (UNISAL, eye-tracking; modello facoltativo)**: una rete neurale
  addestrata su dati di eye-tracking. È un modello facoltativo: quando non è
  incluso nella tua installazione, SemioVis usa al suo posto il residuo
  spettrale e la scheda **Composizionale** lo segnala. **Modelli** mostra se
  *Salienza appresa (facoltativa)* è caricata.

## Interpretazione {#settings-interpretation}

### Motore {#engine}

**Motore** sceglie chi scrive i testi di interpretazione:

| Opzione | Comportamento |
|---|---|
| **Il migliore disponibile (modello locale, poi cloud, poi regole)** | predefinita: il modello locale se è attivo, altrimenti il primo fornitore cloud con una chiave, altrimenti le regole |
| **Solo modello locale** | il modello locale; le regole se non è attivo |
| **Solo regole (veloce, senza modello)** | testo a regole, scritto su questo computer |
| **Anthropic Claude (cloud, serve una chiave)** | Claude, con la tua chiave Anthropic |
| **Google Gemini (cloud, serve una chiave)** | Gemini, con la tua chiave Google |
| **OpenAI (cloud, serve una chiave)** | OpenAI, con la tua chiave OpenAI |
| **Mistral (cloud, serve una chiave)** | Mistral, con la tua chiave Mistral |

Qualunque sia la scelta, se il motore scelto non risponde il testo viene
scritto con le regole, quindi un testo c’è sempre. Gli stessi motori sono
usati per il pulsante **Suggerisci** della relazione immagine–testo (vedi
[Testo verbale e immagine](#text)); **Solo regole** disattiva i
suggerimenti. Vedi [Testo di interpretazione](#interpretation).

Il pulsante di stato nell’intestazione mostra **Testo a regole** quando il
motore è impostato su solo regole.

### Chiavi API {#api-keys}

Quattro campi contengono le tue chiavi per **Anthropic**, **Google
Gemini**, **OpenAI** e **Mistral**. Ciascuno ha un collegamento **ottieni
una chiave** alla pagina delle chiavi del fornitore. Sono tutti facoltativi.

- I motori cloud inviano al fornitore l’immagine, le caratteristiche
  misurate e il tuo contesto. La finestra lo dichiara: *I motori cloud
  inviano al fornitore le caratteristiche estratte e l’immagine.*
- Le chiavi sono conservate su questo computer, nell’archivio delle
  credenziali di sistema (Portachiavi su macOS, Gestione credenziali su
  Windows), e vengono inviate solo al motore di analisi in esecuzione sul tuo
  computer. Non vengono mai scritte nei file di progetto né nelle
  esportazioni.
- Per rimuovere una chiave, svuota il suo campo e fai clic su **Salva**.

Se le chiavi non possono essere salvate, la finestra mostra *Non è stato
possibile salvare le chiavi API nel portachiavi di sistema.* e resta aperta.
Se il motore di analisi non riceve le nuove impostazioni, mostra *Salvato
qui, ma il motore di analisi non ha ricevuto la modifica. Verrà inviata di
nuovo al prossimo avvio.*
