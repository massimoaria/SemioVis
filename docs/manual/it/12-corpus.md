# Lavorare con un corpus {#corpus}

Una *sessione* è l’insieme delle immagini che hai aggiunto da quando
SemioVis è stato avviato. Compaiono tutte nella striscia delle miniature e
nella vista **Corpus**, che le elenca in un’unica tabella con le etichette
dopo la tua revisione, ti permette di filtrarle e confrontarle ed esporta la
codifica come dati per R, Python o un foglio di calcolo.

## Aggiungere molte immagini {#adding-images}

Ci sono tre modi per aggiungere immagini:

- **Scegli immagini** (nella schermata iniziale) o il pulsante **+** nella
  striscia delle miniature (**Aggiungi immagini**): seleziona uno o più file.
- **Un’intera cartella** (nella schermata iniziale) o il pulsante della
  cartella nella striscia delle miniature (**Aggiungi una cartella di
  immagini**): seleziona una cartella. Ogni immagine che contiene,
  sottocartelle comprese, viene aggiunta in ordine di nome di file, con i
  numeri ordinati come numeri (`img2` prima di `img10`). I file che non sono
  immagini vengono ignorati e conteggiati in un breve messaggio, per esempio
  *3 altri file nella cartella ignorati*.
- Trascina i file sulla vista **Analisi**.

I formati accettati sono JPEG, PNG, WebP, TIFF e BMP. Il formato viene
riconosciuto dal contenuto del file, non dall’estensione. Un file viene
rifiutato se supera i 50 MB o i 100 megapixel; il motivo è indicato accanto
alla striscia delle miniature.

L’avvio delle analisi dipende da come hai aggiunto le immagini:

- File scelti o trascinati: la prima nuova immagine si apre e viene
  analizzata subito. Le altre vengono analizzate quando le apri, oppure
  tutte insieme con **Analizza tutte** nella vista Corpus.
- Una cartella: la prima immagine si apre e tutte le immagini della cartella
  vengono analizzate in background, due alla volta.

> **Nota.** Per ogni immagine le analisi vengono eseguite su una copia
> ridotta ad al massimo 1600 pixel sul lato più lungo. L’immagine a schermo e
> l’esportazione PNG mantengono la risoluzione originale.

## La tabella del corpus {#corpus-table}

Apri **Corpus** nella barra laterale. L’intestazione conta le immagini della
sessione e quante non sono analizzate o non sono aggiornate. Le etichette
nella tabella includono le tue modifiche.

![La vista Corpus con otto immagini, due delle quali selezionate e confrontate fianco a fianco.](img/12-corpus.png)

### Colonne {#corpus-columns}

| Colonna | Contenuto |
|---|---|
| (casella di selezione) | seleziona per confrontare; vedi [Confrontare due immagini](#compare) |
| **Immagine** | miniatura e nome del file |
| **Struttura** | narrativa o concettuale, e il sottotipo |
| **Contatto** | *domanda* (*demand*) o *offerta* (*offer*) |
| **Distanza** | *distanza sociale* (*social distance*) della figura principale |
| **Angolazione** | angolazione verticale e angolazione orizzontale |
| **Composizione** | *centrata* (*centred*) o *polarizzata* (*polarized*; *oppositiva*, *oppositional*, nella 3ª edizione), e il sottotipo o gli assi |
| **Percorso di lettura** | la forma del *percorso di lettura* (*reading path*) |
| **Revisione** | *Automatica*, *Confermata* o *Modificata da te*; *Analisi in corso…* o *Errore* finché è quello lo stato |

**Revisione** riassume l’intera immagine: *Modificata da te* se hai
modificato almeno un’etichetta o sei intervenuto su partecipanti e vettori,
*Confermata* se hai confermato etichette senza modificarne nessuna,
*Automatica* negli altri casi.

Fai clic su una riga per aprire quell’immagine in **Analisi**.

### Filtri {#corpus-filters}

Sopra la tabella, un elenco per ciascun aspetto filtra le righe:
**Struttura**, **Contatto**, **Distanza**, **Angolazione verticale**,
**Composizione**, **Percorso di lettura** e **Revisione**. Ogni elenco
offre solo i valori presenti nella sessione, più **Tutte**. I filtri si
combinano: una riga viene mostrata solo se li soddisfa tutti. **Azzera i
filtri** li reimposta.

Le esportazioni si applicano alle righe mostrate: con un filtro attivo,
**Esporta CSV** indica il numero di righe che scriverà, per esempio
**Esporta CSV (7)**.

### Analizza tutte {#analyse-all}

**Analizza tutte** esegue, due immagini alla volta, ogni analisi non ancora
eseguita, non riuscita o calcolata con impostazioni che nel frattempo sono
cambiate. Il pulsante è disponibile finché almeno un’immagine della sessione
ha un’analisi di questo tipo. Anche aprire un’immagine (la sua riga, o la
sua miniatura nella striscia) aggiorna i suoi risultati non più attuali.

## Confrontare due immagini {#compare}

1. Seleziona le caselle di due immagini nella tabella. Se ne selezioni una
   terza, la prima selezionata viene rilasciata.
2. Sopra la tabella si apre una scheda **Fianco a fianco**, con le due
   immagini e le loro etichette in due colonne. Il titolo conta le etichette
   diverse, per esempio *Fianco a fianco · 4 etichette su 10 diverse*.
3. Le etichette diverse sono in grassetto; quelle in comune tra le due
   immagini sono attenuate.
4. Chiudi la scheda con la croce in alto a destra.

Il confronto elenca struttura, numero di partecipanti, contatto, distanza
sociale, angolazione, *validità* (*validity*; *modalità*, *modality*) con il
punteggio e l’orientamento di codifica, composizione, percorso di lettura,
una breve descrizione del colore (per esempio *Scuro, saturo, caldo*) e la
tecnologia di produzione, tutto dopo la tua revisione.

## Esportazioni {#exports}

La vista Corpus offre quattro esportazioni delle immagini mostrate nella
tabella:

| Pulsante | File | Una riga per |
|---|---|---|
| **Esporta CSV** | `semiovis_corpus_<date>.csv` | immagine (48 colonne) |
| **CSV dei partecipanti** | `semiovis_participants_<date>.csv` | partecipante (11 colonne) |
| **CSV delle zone** | `semiovis_zones_<date>.csv` | zona della griglia semiotica (14 colonne) |
| **JSON** | `semiovis_corpus_<date>.json` | immagine, con tutti i risultati |

I file vengono salvati nella cartella Download. Il pulsante **PNG** sopra
l’immagine, in **Analisi**, salva l’immagine a schermo con le
sovrapposizioni visibili (vedi [L’immagine](#stage)).

### Come vengono scritti i valori {#csv-values}

- I valori sono codici leggibili da una macchina, non le etichette mostrate:
  `non_transactional`, `given_new+ideal_real`, `eye_level`. I codici sono
  gli stessi qualunque edizione tu usi: la composizione *oppositiva* della
  3ª edizione resta scritta `polarized`, il suo processo *di parola*
  `verbal`, e il punteggio di validità si trova in `validity_score` in
  entrambe le edizioni. Il campo `edition` dell’esportazione JSON registra
  l’edizione.
- Le etichette includono la tua revisione: un’etichetta modificata viene
  esportata con il tuo valore.
- Una cella vuota indica che il valore non è disponibile, per esempio perché
  un’analisi non è stata eseguita. **Contatto** vale *offer* quando non è
  stato trovato alcun volto.
- La maggior parte dei punteggi e tutte le coordinate sono arrotondati a tre
  decimali; i tratti del colore sono scritti senza arrotondamento. Le
  coordinate sono normalizzate nell’intervallo 0–1, a partire dall’angolo in
  alto a sinistra.
- I file sono in UTF-8, separati da virgole, con una riga di intestazione.
  Una cella di testo che inizia con `=`, `+`, `-` o `@` viene preceduta da
  un apostrofo, così che i fogli di calcolo non la eseguano come formula.

### Colonne del CSV delle immagini {#csv-image}

| Gruppo | Colonna | Contenuto |
|---|---|---|
| Immagine | `filename` | nome del file |
| | `width`, `height` | dimensioni in pixel |
| Rappresentazionale | `structure_type` | `narrative` o `conceptual` |
| | `structure_subtype` | per esempio `transactional`, `reactional`, `event`, `analytical`, `symbolic` |
| | `participants` | numero di partecipanti |
| | `humans` | numero di partecipanti che sono persone |
| | `process_vectors` | numero di vettori che realizzano un processo |
| | `roles` | ruoli per partecipante, nella forma `label: Actor+Goal; label: Phenomenon` |
| Interattiva | `contact` | `demand` o `offer` |
| | `faces` | numero di volti |
| | `demand_faces` | numero di volti il cui sguardo è di domanda |
| | `social_distance` | `intimate`, `personal`, `social`, `public` o `very_public` |
| | `vertical_angle` | `high`, `eye_level` o `low` |
| | `power` | `viewer_power`, `equality` o `subject_power` |
| | `horizontal_angle` | `frontal` o `oblique` |
| | `involvement` | `high` o `low` |
| | `validity_score` | punteggio di validità (modalità) |
| | `coding_orientation` | `naturalistic`, `sensory`, `technological` o `abstract` |
| Composizionale | `composition_type` | `centred` o `polarized` |
| | `composition_subtype` | `centre_margin`, `triptych`, `circular`, o gli assi della composizione polarizzata (`given_new`, `ideal_real`, `given_new+ideal_real`) |
| | `reading_path` | `linear_lr`, `linear_rl`, `linear_tb`, `z_pattern`, `circular`, `spiral` o `irregular` |
| | `framing_disconnection`, `framing_connection` | punteggi di incorniciatura |
| Colore | `colour_value`, `colour_saturation`, `colour_purity`, `colour_modulation`, `colour_differentiation`, `colour_hue`, `colour_luminosity` | posizione dell’immagine su ciascun tratto distintivo del colore, da 0 a 1; `colour_purity` e `colour_hue` possono essere vuoti (vedi [Colore](#colour)) |
| Materialità | `technology` | `hand`, `recording` o `synthesizing` |
| | `surface` | la superficie che hai registrato, se presente |
| Testo verbale | `has_text` | 1 se è stato trovato testo, 0 altrimenti; vuoto se il lettore di testo non è disponibile |
| | `text_share` | quota dell’immagine coperta dal testo |
| | `text_ideal_real`, `text_given_new`, `text_framing`, `text_salience` | le quattro etichette di collocazione del testo rispetto all’immagine |
| | `text_status`, `text_logic`, `text_barthes` | la relazione immagine–testo che hai codificato |
| | `text_suggested_by` | il modello di cui hai accettato il suggerimento, se presente |
| | `verbal_text` | il testo letto, con i blocchi separati da ` / ` |
| Revisione | `review` | `automatic`, `confirmed` o `edited` |
| | `changed_fields` | identificatori dei campi che hai modificato, separati da spazi (per esempio `rep.structure int.vertical`) |
| | `editor_changes` | riepilogo dei tuoi interventi su partecipanti e vettori |
| | `context` | il testo di **Contesto per l’interprete** |

### Colonne del CSV dei partecipanti {#csv-participants}

| Colonna | Contenuto |
|---|---|
| `filename` | nome del file dell’immagine |
| `participant` | numero del partecipante nell’immagine, a partire da 1 |
| `label` | nome del partecipante |
| `kind` | `human`, `animal` o `object` |
| `roles` | ruoli, uniti da `+` |
| `confidence` | confidenza del rilevamento (1 per i partecipanti disegnati da te) |
| `x1`, `y1`, `x2`, `y2` | il riquadro del partecipante, normalizzato in 0–1 |
| `added_by_analyst` | 1 se l’hai disegnato tu, 0 altrimenti |

### Colonne del CSV delle zone {#csv-zones}

| Colonna | Contenuto |
|---|---|
| `filename` | nome del file dell’immagine |
| `zone` | identificatore della zona, come riga e colonna |
| `position` | posizione della zona nella griglia |
| `semiotic_label` | etichetta della zona (per esempio Given, New, Ideal, Real, Centre) |
| `mean_saliency` | salienza media nella zona |
| `visual_weight` | peso visivo |
| `information_value` | punteggio di valore informativo |
| `colour_temperature` | `warm`, `neutral` o `cool` |
| `tonal_contrast`, `colour_contrast` | misure di contrasto |
| `sharpness` | nitidezza |
| `foreground_ratio` | quota della zona in primo piano, dalla mappa di profondità |
| `objects` | numero di oggetti nella zona |
| `human_figure` | 1 se nella zona c’è una persona, 0 altrimenti |

### L’esportazione JSON {#json-export}

Il file JSON contiene, per ogni immagine, nome del file e dimensioni, il
contesto, lo stato di revisione, i campi che hai modificato (con i tuoi
valori), i campi che hai confermato e i risultati rappresentazionali,
interattivi e composizionali completi dopo la tua revisione. Le mappe di
salienza sono escluse. Usalo quando ti servono misure che i file CSV non
contengono.

Per riaprire un corpus in SemioVis, usa invece un file di progetto: le
esportazioni non possono essere riaperte. Vedi
[Progetti e secondi codificatori](#projects).
