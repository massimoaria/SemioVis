# SemioVis 2.0 — Piano di riprogettazione

Stato: **PROPOSTA v2 — in attesa di approvazione** (2026-12-11)

Decisioni utente (2026-12-11): 1) core C++ eliminato ✔ 2) solo desktop (niente SaaS/Docker/Celery) ✔ 3) niente firma codice per ora (build non firmate + istruzioni Gatekeeper/SmartScreen) ✔

## Diagnosi sintetica (audit backend / frontend / build)

- **Bundle 1,4 GB**: torch+ultralytics (~700 MB con polars/scipy/matplotlib/openvino), due OpenCV (pip cv2 + Homebrew con VTK/ffmpeg) tirate dentro dal modulo C++.
- **Windows probabilmente senza backend**: `sidecar.rs:49-54` non cerca in `_up_/bin` dopo il commit 3b4ab0a; C++ mai compilato su Windows; doppia console.
- **Processo backend orfano** a ogni chiusura (nessun kill su exit), log persi, porta scelta con race.
- **C++ inutile**: solo chiamate OpenCV già disponibili in numpy/cv2; due code path divergenti (dev = Python fallback, bundle = C++), con MiDaS finto in dev.
- **Euristiche semiotiche deboli**: narrativo/conceptual = conteggio linee di Hough (ogni edificio è "narrativo"); demand/offer da head-pose e non dagli occhi; MediaPipe non più funzionante (API `mp.solutions` rimossa); Given/New quasi sempre attivo; connection_score quasi sempre 1.0; reading path ignora la direzione di lettura.
- **Sicurezza**: CORS `*` + credentials, bind `0.0.0.0`, `/api/settings/keys` sovrascrivibile da qualunque sito; `image_id` non validato (glob/path traversal); report HTML con `autoescape=False`; PDF crasha con `<`/`&` nel testo LLM.
- **Frontend**: errori inghiottiti, overlay disegnati su thumbnail 256px, reading path solo testo, saliency non sovrapposta all'immagine, nessuna correzione manuale, nessuna persistenza, bundle JS 5,3 MB (plotly intero), impostazioni che non fanno nulla.
- **Test**: 41 verdi ma non testano né il path Python reale né la correttezza delle etichette.

## Decisioni architetturali proposte

1. **Eliminare il core C++/pybind11** → un'unica implementazione Python vettorializzata (numpy + opencv-python-headless).
2. **Inferenza solo ONNX Runtime**: YOLOv8n/-pose esportati in ONNX (NMS in numpy), YuNet via cv2.dnn, FER+, MiDaS; rimuovere ultralytics/torch/mediapipe. Gaze dagli occhi con un piccolo modello ONNX (es. L2CS / landmark iride) invece della sola head-pose.
3. **Backend sidecar Python 3.12 slim** (PyInstaller onedir, spec unico versionato, lockfile `uv`) — target ~200-250 MB installato.
4. **Analisi "assistita" (human-in-the-loop)**: l'automatico propone, l'utente corregge partecipanti, vettori, Actor/Goal, classificazioni; il report usa le scelte confermate.
5. **LLM multimodale come classificatore strutturato** (output JSON validato con Pydantic), ancorato alle feature calcolate; aggiunta di Claude e di modelli locali via Ollama per l'offline.
6. **Solo desktop**: rimuovere Dockerfile, docker-compose, infra/, workers Celery.

## Fasi

### F0 — Messa in sicurezza e bug bloccanti ✅ (commit e0ac196, branch v2)
Nota: il token va ancora generato dal lato Rust e inviato dal frontend (F2).
- [x] Bind `127.0.0.1`, CORS limitato all'origin Tauri/dev, token per-sessione tra Tauri e backend
- [x] Validare `image_id` (UUID regex), MIME reale da magic bytes, 4xx invece di 500 su input invalidi (`grid_size`, `coding_orientation`, formati report)
- [x] Autoescape Jinja, escape testo in reportlab
- [x] Pulizia upload/report temporanei; non esporre `file_path`
- [x] Analisi bloccate (503 "models loading") finché i modelli non sono pronti, invece di risultati vuoti
- [ ] Lavoro CPU-bound fuori dall'event loop → spostato in F1 (refactor delle route)

### F1 — Backend snello ✅ (branch v2)
- [x] Rimossi `backend/cpp`, pybind11, torch, ultralytics, mediapipe, Docker/Celery/infra; `core/vision.py` (numpy+OpenCV) unico percorso
- [x] `core/local_models.py`: YOLOv8n/pose ONNX, YuNet, FER+, MiDaS — solo onnxruntime + cv2 (validato contro ultralytics: stessi oggetti, bbox ±0.01)
- [x] Route: calcolo sincrono in threadpool (`run_in_threadpool`), immagine ridotta una volta a 1600 px
- [x] `core/interpretation.py`: llama-server locale → chiavi cloud (Claude, OpenAI, Gemini, Mistral) → regole; errori loggati; chiave Gemini in header
- [x] Modelli: nessun download a runtime; `download_models.py` (SHA-256) + `export_yolo_onnx.py` per la build
- [x] Dipendenze con limiti di versione, `opencv-python-headless`; venv 3.12 senza torch: 309 MB (prima ~1.4 GB bundle)
- [x] Test: 67 passati, nessuno saltato (prima 56 + 3 saltati per il segfault di torch)
- [ ] → F2: `desktop/build-scripts` ancora riferiti al C++ (riscrittura col nuovo bundle)
- [ ] → F3: `/analyse/full` con interpretazione integrata unica; variabili inutilizzate nelle euristiche

### F2 — Build & distribuzione (mac arm64 + win x64) ✅ (branch v2)
- [x] Modelli Apache al posto di YOLOv8 (AGPL): YOLOX-s + RTMO-s; tutti i pesi Apache/MIT
- [x] Sidecar Tauri via `resource_dir()` (corregge il bug del percorso Windows), porta 0 annunciata su stdout, health-check in Rust, stato esposto alla UI (`backend_info`), errori di avvio visibili con cartella log
- [x] Token casuale per avvio generato in Rust; CSP ristretta a 127.0.0.1
- [x] Chiusura del backend su `RunEvent::Exit` + watchdog sul PID padre nel backend (copre crash e kill forzati; sostituisce il Job Object) — verificato su macOS
- [x] `windows_subsystem = "windows"`, `CREATE_NO_WINDOW`, log in `<app log dir>/backend.log`
- [x] Modelli nel bundle (SHA-256 in build), nessun download a runtime
- [x] llama-server (llama.cpp b13132: Metal su mac, Vulkan→CPU su Windows) nel bundle; il backend lo avvia e scarica il GGUF scelto (Qwen3.5 4B/2B) con ripresa e SHA-256 — API `/api/llm/*`
- [x] CI: test → `macos-15` (arm64; `macos-14` non più offerto da GitHub) + `windows-2022`, versione dal tag, smoke test sul binario congelato, DMG con script di rimozione quarantena, release in bozza
- [x] Requisito minimo: macOS 14 (onnxruntime 1.32); llama.cpp richiede 13.3
- [ ] Interfaccia per il download del modello locale → F4 (schermata "Models" del mockup)
- [ ] Auto-update (`tauri-plugin-updater`): serve una coppia di chiavi di firma che devi generare tu (`cargo tauri signer generate`) e salvare nei secret di GitHub
- [ ] (Rinviato) Firma/notarizzazione
- [ ] Verifica su una macchina Windows reale (finora solo CI)

### F3 — Euristiche più fedeli al libro + validazione ✅ (prima tranche, branch v2)
Principio: funzioni pure (geometria su rilevamenti già fatti) in `core/heuristics/`, testate con casi costruiti a mano; route sottili; campi nuovi solo additivi.
- [x] **Interattivo**: inquadratura dalla parte del corpo più bassa visibile (testa / spalle / vita / ginocchia / figura intera; figura intera piccola = long/very long), mappata sulle distanze di Hall; pan/tilt/roll dai 5 punti YuNet nel riferimento degli occhi (il roll non contamina il pan); demand se |pan|<25° e |tilt|<20° (scelta implementativa dichiarata: niente modello dell'iride); angolo verticale dalla convergenza delle verticali sui due lati (linee sulle persone escluse), poi tilt dei volti; orizzontale da pan dei volti, poi rotazione del busto, poi punto di fuga
- [x] **Rappresentazionale**: vettori con `source` (`line` = solo diagonali; `limb` = braccio teso; `gaze` = eyeline dei volti girati); collegamento per raggio al primo partecipante colpito; transazionale / reazionale / bidirezionale solo con un collegamento reale, altrimenti non transazionale; ruoli (Actor, Goal, Reacter, Phenomenon, Carrier, Possessive Attribute); tassonomia solo con ≥3 elementi dello stesso tipo, di taglia simile e allineati; analitico = contenitore con ≥2 parti
- [x] **Compositivo**: cella centrale vs periferia vera; assi da terzi laterali o asimmetria; trittico = tre bande con due valli; circolare solo con margini pieni e uniformi; `mixed` se nessun asse; reading path con `linear_rl` e soglie sullo spostamento; framing con ΔE CIELAB tra zone adiacenti, rime formali con momenti di Hu, punteggi normalizzati sul numero di coppie; conteggio oggetti e figure umane per zona
- [x] 49 test nuovi sulle etichette (120 in tutto); controllo a vista su 8 foto reali (fuori dal repo)
- [x] **Seconda tranche**
  - [x] Set annotato: 18 immagini PD/CC0 da Wikimedia Commons (`tests/fixtures/annotated/`, fonte, licenza e autore per ciascuna), etichette accettabili per campo, casi ambigui non annotati; codifica singola (Claude) **da rivedere da un codificatore umano**
  - [x] `tests/annotated_eval.py` (accuratezza per campo + errori) e test di regressione con soglia 75%
  - [x] Accuratezza: 66% → **78%** (47/60) dopo correzioni di principio: trittico anche dalle cornici, vettori-linea solo con un partecipante animato, ritratti di gruppo come tassonomia coperta (pp.79-81), distanza sociale della figura principale anche senza volto, punto di fuga delle verticali con RANSAC
  - [x] Salienza appresa UNISAL (Apache-2.0, 13 MB, ~10 ms) come opzione `learned`, facoltativa nel bundle; esportazione con `backend/models/export_unisal.py` (commit e SHA-256 fissati, verifica contro PyTorch). Sul set annotato non migliora la composizione (forte bias centrale da eye-tracking) → il predefinito resta `spectral`
- [ ] Limiti noti: sguardo solo da posa della testa (dipinti di tre quarti → demand); prospettive forti o facciate curve → angolo verticale "eye level"; composizione basata sulla salienza grezza
- [ ] Prossimo: composizione basata sugli elementi (partecipanti + regioni salienti) invece che sulla salienza grezza; più immagini annotate e una seconda codifica umana (κ/α insieme al modulo di affidabilità)
- [x] Esportazione UNISAL in CI (step dedicato, cache con chiave sullo script)
- [x] Rinomine 3ª ed. (validity, oppositional, event) insieme alla UI in F4

### F4 — Frontend e UX (interfaccia "Darkroom")
**Prima tranche — workspace** ✅
- [x] Tema scuro Darkroom (token: fondo #0F1012, pannelli #141518, bordi #26282D; ambra = rappresentazionale, azzurro = interattiva, viola = compositiva; Fraunces per titoli e interpretazioni, Inter per l'interfaccia)
- [x] Shell: header (schede per metafunzione, stato del motore, Export report), barra sinistra (Analyse, Report, Models, Settings)
- [x] Workspace a 3 colonne: livelli | immagine a piena risoluzione (URL locale del file) con overlay Konva scalati + filmstrip delle immagini della sessione | ispettore
- [x] Overlay: partecipanti con ruoli, vettori per sorgente (linea/arto/sguardo), volti demand/offer, griglia semiotica con etichette, reading path numerato e animato, heatmap di salienza (canvas), punto di fuga
- [x] Ispettore per metafunzione: classificazione + Conferma / Cambia (override salvati e usati da riepilogo e report), partecipanti e ruoli, "Across metafunctions", interpretazione
- [x] Radar della modalità in SVG con profilo ideale dell'orientamento di codifica; palette colori → scheda Colour
- [x] Analisi automatica delle tre metafunzioni al caricamento, errori visibili per scheda con Riprova, annullamento, risultati marcati "da aggiornare" quando cambiano le impostazioni che li influenzano
- [x] Schermata Models: stato modelli di visione + download/annullamento LLM locale (`/api/llm/*`)
- [x] Plotly rimosso (radar e heatmap disegnati a mano) → bundle più leggero
- [x] Verifica: tsc, vitest, build, prova nell'app con immagini reali (screenshot)

- [x] Revisione dell'analista: ogni cambio riscrive l'interpretazione (`POST /api/interpret`); il report (PDF/DOCX/HTML) ha la sezione "Analyst review" con le etichette cambiate o confermate
- [x] Scelta del motore di interpretazione inviata al backend (`/api/settings/keys` con `engine`)
- [x] Correzioni emerse dalla prova: reading path su tutta la mappa (prima 0–1 punti) senza picchi sul bordo; heatmap normalizzata sul massimo; "Margin" non più usato come etichetta di riempimento; frase del percorso di lettura nel testo a regole
- [x] CSP Tauri senza `unsafe-eval` (nessun eval nel bundle dopo la rimozione di Plotly)
- Risultati: pytest 129, vitest 4, tsc pulito; bundle: index 152 kB + react 130 kB + konva 304 kB, viste secondarie caricate a richiesta; eval annotato invariato 47/60

**Seconda tranche — correzione e corpus** ✅
- [x] Editor rappresentazionale: disegna riquadri (nuovi partecipanti) e vettori (azione / sguardo), rimuovi, rinomina, tipo umano/animale/oggetto, ruoli assegnati a mano; struttura e ruoli ricalcolati dal backend (`POST /api/representational/reclassify`, stesse regole di `classify`) e interpretazione riscritta; le modifiche entrano nel report ("Analyst review")
- [x] `event` (Goal senza Actor, 3ª ed.) in `classify` e nelle opzioni
- [x] Vista Corpus: tabella delle immagini della sessione con etichette effettive, filtri (struttura, contatto, distanza, angolo, composizione, revisione), "Analizza tutte", export CSV (una riga per immagine)
- [x] Chiavi API nel portachiavi di sistema (crate `keyring`, comandi Tauri `secret_get/secret_set`); localStorage solo nel browser di sviluppo; migrazione delle chiavi già salvate
- [x] Impostazione `edition` (3ª predefinita, 2ª disponibile): Modality → Validity, Polarized → Oppositional, verbal → speech; pagine del glossario per edizione (verificate sull'indice di ciascuna edizione)
- [x] Verifica: pytest, eval annotato, tsc, vitest, build, prova nel browser; build Rust in CI
- Risultati: pytest 138, vitest 11, tsc e cargo check puliti; eval annotato invariato 47/60. Prova nel browser: vettore disegnato coltello → arancia = transazionale (Actor/Goal), rimozione del Goal = non transazionale, partecipante aggiunto rinominato con ruolo a mano, Corpus con filtri e CSV, passaggio 3ª → 2ª ed.
- Da fare: in 3ª ed. il backend produce ancora `circular` come composizione centrata (la 3ª lo considera solo forma del reading path); portachiavi provato solo in compilazione (serve una prova nell'app desktop); concordanza 3ª ed. da rivedere sul libro per analitico (p. 83) e simbolico (p. 102), indicati come inizio sezione

### F5 — Nuove funzionalità
- [ ] **Colore (postscript "Colourful thoughts")**: profilo per value, saturation, purity, modulation, differentiation, hue, con lettura semiotica
- [ ] **Materialità (Cap. 7)**: classificazione della tecnologia di produzione (mano / registrazione / sintesi) e della superficie
- [ ] **Progetti e corpus**: SQLite locale, analisi batch di cartelle, confronto affiancato tra immagini, statistiche di corpus
- [ ] **Export dati**: CSV/JSON/Excel (una riga per immagine, una per partecipante/zona) per analisi in R/Python; PNG degli overlay
- [ ] **Report** con overlay reali, diagrammi di riferimento (Fig. 4.23, 6.15, 6.21) con posizione dell'immagine evidenziata, citazioni di pagina
- [ ] (Opzionale) Cap. 8 "The third dimension": limitato a indicatori di profondità/prospettiva

**Prima tranche — colore, materialità, export** ✅ (pagine verificate sui PDF: colore 2ª pp. 233–235, 3ª pp. 245–247; tecnologie 2ª pp. 217–218, 3ª pp. 227–228)
- [x] Backend `core/heuristics/colour.py`: profilo a scale 0–1 per value, saturation, purity, modulation, differentiation, hue (+ transparency e luminosity solo 3ª ed.), misurati sull'immagine; `colour_profile` nel risultato compositivo
- [x] Scheda Colour: scale con poli e potenziale di significato in parole del libro (brevi), pagine per edizione
- [x] Materialità: suggerimento della tecnologia di produzione (mano / registrazione / sintesi) da indizi d'immagine (rumore di sensore, colore piatto, bordi), con confidenza dichiarata bassa e correzione dell'analista; superficie scelta dall'analista
- [x] 3ª ed.: `circular` non più sottotipo centrato (diventa centre–margin), resta forma del reading path
- [x] Export: CSV per partecipante e per zona, JSON del corpus, PNG dell'immagine con gli overlay visibili
- [x] Verifica: pytest, vitest, tsc, build, prova nel browser
- Risultati: pytest 150, vitest 14, tsc/ruff/build puliti, eval annotato invariato 47/60. Prova nel browser (Pissarro): profilo colore in 2ª e 3ª ed. con pagine giuste, tecnologia suggerita "recording" corretta a mano in Hand + superficie canvas, finita nei quattro export; PNG a piena risoluzione (800×658); in 3ª ed. la composizione circular diventa centre–margin
- Limiti dichiarati: trasparenza non misurata; un dipinto riprodotto risulta "recording" (va confermato dall'analista); il profilo colore non entra ancora nel testo d'interpretazione né nel report; Excel non aggiunto (il CSV si apre in Excel, nessuna nuova dipendenza)

**Seconda tranche — report, cartelle, confronto, progetti** ✅
- [x] Report PDF/DOCX/HTML: immagine con gli overlay di ogni metafunzione (disegnati dal backend, JPEG), diagramma delle scelte interattive e dello spazio visivo disegnati da SemioVis (non riproduzioni delle figure del libro) con la posizione dell'immagine evidenziata, sezione "Colour and materiality"
- [x] Aggiunta di una cartella intera (immagini in ordine di nome, altri file ignorati) con analisi in lotto in background
- [x] Confronto affiancato di due immagini nella vista Corpus (etichette diverse in grassetto); colore e produzione anche nella scheda "Across"
- [x] Progetto in un file `.semiovis.json` (immagini in base64, risultati, revisione, modifiche, testi riscritti; mai le chiavi) da salvare e riaprire: sostituisce SQLite (più semplice, condivisibile con un secondo codificatore, nessuna dipendenza)
- Risultati: pytest 156, vitest 16, tsc/ruff/build puliti, eval 47/60. Prova nel browser: cartella con 2 immagini + un .txt (ordine numerico, lotto analizzato), confronto (4 di 9 etichette diverse), salva/riapri progetto (risultati ripristinati senza rianalisi, nessuna chiave nel file), report HTML con 5 figure e sezione colore/materialità
- Limiti: aprire un progetto aggiunge le immagini alla sessione (non la sostituisce) e ne adotta le impostazioni d'analisi; il messaggio "altri file ignorati" non resta visibile dopo l'aggiunta dalla schermata iniziale; non provati nell'app desktop

### F6 — Rilascio
- [x] README riscritto (v2: offline, revisione, corpus, modelli, sviluppo), `docs/user-guide.md`, `docs/theory.md` (ogni etichetta → regola → pagine 2ª e 3ª ed., soglie non date dal libro marcate come scelte implementative), `.env.example` aggiornato, file LICENSE (MIT)
- [x] CLAUDE.md riscritto sull'architettura v2 (la specifica v1 resta nella storia git), con le regole del progetto (commit solo a nome del proprietario)
- [x] Versione 2.0.0 in tauri.conf.json, Cargo.toml, backend e frontend
- [x] Release v2.0.0 in bozza: tag `v2.0.0` (8451cae), CI verde, DMG macOS arm64 (336 MB) e setup Windows x64 (253 MB) allegati, note di rilascio scritte. Senza firma del codice e senza updater
- [x] Release v2.0.0 pubblicata il 13/12/2026 (Latest): https://github.com/massimoaria/SemioVis/releases/tag/v2.0.0

### F7 — Modulo di affidabilità (κ / α) — approvato il 13/12/2026 (default: solo campi rivisti; vista Reliability; solo export)

**Obiettivo.** Misurare quanto concordano le etichette (a) tra l'app e l'analista e (b) tra due o più analisti che codificano le stesse immagini. Il libro non dà stime di affidabilità: è un'aggiunta metodologica (vedi tabella "Approcci successivi al libro", riga 1). Tutto nel frontend, in TypeScript puro e senza nuove dipendenze: le statistiche sono poche righe e così sono verificabili con vitest.

**Unità e campi codificati** (un'unità = un'immagine; valori = codici macchina, indipendenti dall'edizione):

| Campo | Valori | Livello |
|---|---|---|
| `rep.structure` | narrative:… / conceptual:… (11) | nominale |
| `int.contact` | demand / offer (maggioranza dei volti; assente se non ci sono volti) | nominale |
| `int.distance` | intimate … very_public | ordinale |
| `int.vertical` | high / eye_level / low | ordinale |
| `int.horizontal` | frontal / oblique | nominale |
| `comp.structure` | centred:… / polarized:… (6) | nominale |
| `comp.path` | 7 forme | nominale |
| `mat.technology` | hand / recording / synthesizing | nominale |
| `mat.surface` | solo analista↔analista (nessun valore automatico) | nominale |

Sguardo per volto (`int.face.<id>.gaze`): unità secondaria immagine×volto, con abbinamento dei volti tra codificatori per IoU ≥ 0,5 del riquadro (soglia: scelta implementativa). Volti senza abbinamento → dato mancante.

**Statistiche**
- Accordo percentuale osservato.
- κ di Cohen per ogni coppia di codificatori (Cohen 1960); κ pesato quadratico per i campi ordinali.
- α di Krippendorff, nominale e ordinale, per 2+ codificatori con dati mancanti (Krippendorff, *Content Analysis*, 4ª ed. 2018; Krippendorff 2011), con intervallo bootstrap percentile al 95% ricampionando le immagini (1000 ricampionamenti, seme fisso: scelta implementativa, come Zapf et al. 2016).
- Soglie di lettura mostrate come convenzioni, non come regole: α ≥ 0,800 affidabile, 0,667–0,800 conclusioni provvisorie (Krippendorff); bande di Landis & Koch 1977 per κ. Le citazioni vanno verificate prima di entrare nei testi.
- Casi limite: un solo valore osservato (α/κ non definiti → "n/d" con spiegazione), meno di 2 unità comparabili, campo mai rivisto.

**Quali etichette contano (decisione proposta).** Un campo non toccato dall'analista vale come l'etichetta automatica, e questo gonfierebbe l'accordo app↔analista. Default: solo i campi **rivisti** (confermati o cambiati) per il confronto app↔analista; tra analisti, solo le unità riviste da entrambi. Interruttore "includi anche i campi non rivisti" per chi vuole il quadro completo.

**Codificatori e abbinamento delle immagini**
- I codificatori sono: la sessione corrente, uno o più file `.semiovis.json` caricati **solo per il confronto** (non entrano nella sessione), e l'app come pseudo-codificatore (etichette automatiche).
- Abbinamento delle immagini: SHA-256 dei byte salvati; se manca, nome del file; le non abbinate sono elencate. Avviso se le impostazioni d'analisi dei progetti differiscono (edizione, griglia, orientamento di codifica, direzione di lettura).

**Passi**
- [x] `lib/effective.ts`: `effective()` accetta il sottoinsieme `{ runs, overrides, repEdits }`, così vale sia per le immagini della sessione sia per quelle di un progetto caricato
- [x] `lib/coding.ts`: estrazione delle etichette per campo da un'immagine (automatiche ed effettive, stato rivisto/non rivisto), abbinamento dei volti per IoU
- [x] `lib/reliability.ts`: accordo %, κ (anche pesato), α nominale/ordinale, bootstrap con PRNG a seme; matrice di confusione per coppia
- [x] `lib/reliability.test.ts` (+ `coders.test.ts`): valori di riferimento noti (esempio di Krippendorff 2011 con dati mancanti e i suoi α nominale/ordinale; esempio classico per κ), casi limite, invarianza all'ordine dei codificatori
- [x] `lib/coders.ts` (al posto di toccare projectFile/project): caricare un progetto come codificatore senza aggiungerlo alla sessione; hash delle immagini (anche per quelle della sessione)
- [x] Vista **Reliability** (nuova voce nel Rail): elenco codificatori (aggiungi file, rinomina, rimuovi), interruttore rivisti/tutti, tabella per campo (n unità, % accordo, α con IC, κ medio), matrice dei κ a coppie, matrice di confusione al clic, elenco delle discordanze con salto all'immagine nella vista Analyse
- [x] Export: CSV dei risultati per campo, CSV lungo unità×campo×codificatore (per rifare i calcoli in R, es. `irr`/`krippendorffsalpha`), JSON
- Sezione facoltativa nel report HTML/PDF del corpus? → **rimandata**: solo export nella prima versione
- [x] `docs/theory.md` (sezione "Reliability": formule, livelli, soglie, scelte implementative) e `docs/user-guide.md` (flusso di doppia codifica: salva progetto → secondo analista rivede → carica entrambi)
- [x] Verifica: vitest, tsc, build; prova nel browser con due progetti costruiti dalle immagini di `tests/fixtures/annotated` (uno con le annotazioni di riferimento come "analista"), confronto dei numeri con R (`irr::kappa2`, `irr::kripp.alpha`) sullo stesso CSV
- [x] Note Obsidian e commit su `v2`

**Risultati (13/12/2026)**
- vitest 40 (24 nuovi), tsc, build, pytest 156, ruff puliti; eval 47/60 invariato
- Test: esempio di Krippendorff 2011 (α nominale 0,743, ordinale 0,815) e `irr::kappa2` (non pesato e quadratico) riprodotti
- Prova nel browser: 6 immagini annotate, 3 codificatori (app, sessione rivista con le annotazioni, progetto del secondo analista con discordanze volute caricato dal pulsante); abbinamento per hash su 6/6; dettaglio con κ a coppie, tabella incrociata, discordanze con salto all'immagine; nessun errore in console
- Confronto con R sullo stesso CSV delle codifiche: κ uguale a `irr::kappa2` su tutti i campi; α uguale a un'implementazione indipendente della formula della matrice delle coincidenze su tutti i campi. `irr::kripp.alpha` dà valori un po' diversi con tre codificatori (0,663 invece di 0,673, confermato a mano) e 1 dove α non è definito
- Limiti: controllo con il pacchetto Python `krippendorff` non fatto; nessuna sezione nel report (solo export); non provato nell'app desktop installata

**Fuori da questa fase**
- Stabilità dell'LLM su più esecuzioni: l'LLM produce solo testo, non etichette, quindi non c'è nulla da misurare oggi.
- Accordo su partecipanti e vettori disegnati (unità geometriche): metrica diversa, da valutare dopo.

**Da decidere con il proprietario**
1. Default "solo campi rivisti" (proposto) o tutti?
2. Vista dedicata nel Rail (proposta) o scheda dentro Corpus?
3. Basta l'export o serve già una sezione nel report?

### F8 — Testo verbale e relazioni immagine–testo — approvato il 13/12/2026 (OCR small; Martinec & Salway + Barthes; pulsante Suggest)

**Obiettivo.** Trovare il testo verbale nell'immagine (OCR) e leggerlo con la grammatica del libro come elemento della composizione; poi far codificare all'analista la relazione tra testo e immagine, con un suggerimento facoltativo del modello. Due parti con statuto diverso: la **A** viene dal libro (Cap. 6), la **B** no (Martinec & Salway 2005) e lo dice nell'interfaccia e in `docs/theory.md`.

**Cosa dice il libro** (pagine verificate sui PDF locali, 2ª / 3ª ed.)
- La pagina è un testo unico; la scrittura è "uno degli elementi" integrati da valore informativo, salienza e framing: 2ª pp. 177–178 / 3ª pp. 182–184. Sezione "Composition and the multimodal text": 2ª p. 175 / 3ª p. 179.
- Ideal/Real negli annunci: immagine in alto (Ideal), testo in basso (Real) che la elabora; testo in alto = ruolo guida del verbale: 2ª pp. 186–187 / 3ª pp. 190–191.
- Given/New con immagine e testo (immagine a sinistra = Given, testo a destra = New, e viceversa): 2ª p. 183; nella 3ª non trovata → regola solo 2ª ed., nella 3ª l'etichetta resta ma senza pagina specifica (sezione Given/New 3ª p. 185).
- Framing tra fotografia e scrittura (linea netta che separa): 2ª p. 178 / 3ª p. 183; i mezzi del framing 3ª pp. 204–208, rima e contrasto tipografico 3ª p. 219.
- Salienza e percorso di lettura: titolo, foto, testo; percorso "dal titolo alla foto": 2ª p. 205 / 3ª pp. 211–215.
- Barthes, ancoraggio e ricambio: 2ª p. 18 / 3ª pp. 20–21 (la 2ª afferma l'indipendenza del visivo dal verbale, la 3ª parla di relazioni "radicalmente nuove").
- Nessuna tassonomia di status o di relazioni logico-semantiche (Martinec & Salway assenti).

**A — Testo verbale come elemento della composizione (automatico, da rivedere)**
- OCR **PP-OCRv6 small** (rilevamento 9,9 MB + riconoscimento 21,2 MB, Apache-2.0, 50 lingue tra cui italiano e inglese), eseguito con onnxruntime e una pipeline nostra in numpy/cv2 (~300 righe: post-processing DB, ritaglio prospettico, decodifica CTC). **Nessuna nuova dipendenza**: RapidOCR scartato perché tira dentro Shapely/GEOS (LGPL) e ~8 pacchetti. Modelli scaricati al **build** da `download_models.py` con SHA-256 (mai a runtime), facoltativi come UNISAL: senza i file la parte A si spegne e i test girano in entrambi i casi. Tassellatura per testo piccolo su immagini da 1600 px (scelta implementativa).
- Calcolato nella route compositiva (come colore e materialità): `CompositionalResult.verbal_text` con blocchi (riquadro normalizzato, testo, confidenza, zona, salienza media), quota d'area del testo, e le etichette:
  - `txt.ideal_real`: immagine Ideal / testo Real, testo Ideal / immagine Real, nessuna polarità (2ª pp. 186–187 / 3ª pp. 190–191)
  - `txt.given_new`: immagine Given / testo New, testo Given / immagine New, nessuna (2ª p. 183)
  - `txt.framing`: testo separato da una linea (segregazione), da spazio vuoto (separazione), sovrapposto all'immagine (integrazione) (2ª p. 178, 3ª pp. 204–208)
  - `txt.salience`: l'elemento più saliente è il testo o l'immagine (2ª p. 205 / 3ª pp. 211–215)
  - Le soglie (quota minima di testo, confidenza OCR, distanza per la "separazione") sono scelte implementative, dichiarate.
- Nuova scheda **Text** (dopo Materiality; `metaOf('text') = compositional`), livello **Verbal text** sullo stage con i riquadri, elenco dei blocchi con il testo letto, ogni etichetta con Conferma / Cambia (overrides `txt.*`). Il testo letto entra nel prompt dell'interpretazione compositiva.

**B — Relazione immagine–testo (codificata dall'analista, fuori dal libro)**
- Campi `txt.status` e `txt.logic` secondo Martinec & Salway (2005, *Visual Communication* 4(3)): status uguale-indipendente / uguale-complementare / immagine subordinata al testo / testo subordinato all'immagine; relazione logico-semantica elaborazione (esposizione, esemplificazione) / estensione / potenziamento (tempo, luogo, causa-scopo) / proiezione (locuzione, idea). Più `txt.barthes` (ancoraggio / ricambio), che è nel libro.
- Nessun valore automatico da regole (come la superficie). Pulsante **Suggest** facoltativo: chiede al modello disponibile (LLM locale, poi chiave cloud) una risposta JSON a insieme chiuso con breve motivazione; il suggerimento va confermato dall'analista e il report dice chi l'ha scelto. Senza modello il pulsante non c'è.
- Citazioni di Martinec & Salway da verificare prima che entrino nei testi dell'app. Verificata: *Visual Communication* 4(3), 337–371, doi 10.1177/1470357205055928.

**Trasversale**
- Affidabilità: i campi `txt.*` entrano nella vista Reliability (A con valore automatico; B solo analisti).
- Corpus: colonne CSV (presenza di testo, quota, le etichette `txt.*`, il testo letto) e JSON; progetto: nulla da cambiare (overrides generici).
- Report PDF/DOCX/HTML: sezione "Verbal text" con overlay dei blocchi e le etichette (chi le ha scelte).
- Edizione: termini e pagine per 2ª e 3ª; Given/New immagine–testo citato solo per la 2ª.
- `docs/theory.md` (togliere "image–text relations" dai non implementati), guida utente, README.

**Passi**
- [x] `backend/core/ocr.py` + voci in `download_models.py` / `models/README.md` (URL, SHA-256, licenza); test con immagini sintetiche (testo renderizzato con Pillow: rilevato e letto) e con il file assente
- [x] `core/heuristics/verbal.py`: funzioni pure per le quattro etichette, con test su layout sintetici (testo in basso / in alto / a destra / sovrapposto / separato da linea)
- [x] Route compositiva e modelli Pydantic; velocità misurata (obiettivo: < 1,5 s in più per immagine su Mac)
- [x] Engine: chiamata di classificazione JSON a insieme chiuso nella cascata (locale → cloud), endpoint `POST /api/text/relations`, validazione Pydantic, test con risposte finte
- [x] Frontend: scheda Text, livello sullo stage, ReviewField per `txt.*`, pulsante Suggest; `review.ts`, `glossary.ts`, `coding.ts` (affidabilità), `corpus.ts`
- [x] Report: sezione e figura dei blocchi
- [x] Fixture: 4–6 immagini con testo (manifesti/annunci in pubblico dominio o CC0, fonti e licenze nel README dei test) annotate per le etichette di A; regressione dell'eval invariata (≥ 75%)
- [x] Verifica: pytest, vitest, tsc, ruff, build; prova nel browser (dev); build desktop via CI per controllare che i modelli OCR siano nel bundle (macOS: smoke test con `text: True`, run 49131951344)
- [x] Release v2.1.0 (F7 + F8): versione 2.1.0 in tauri.conf.json, Cargo.toml/lock, backend, frontend; tag `v2.1.0` (1dd4260), CI run 49132917086 verde, DMG 379 MB e setup 292 MB; note scritte a mano; pubblicata come Latest il 13/12/2026: https://github.com/massimoaria/SemioVis/releases/tag/v2.1.0. `main` portato a `1dd4260` (fast-forward)
- [x] Documentazione, note Obsidian, commit su `v2`

**Fuori da questa fase**
- Correzione manuale dei riquadri del testo (aggiungere/togliere blocchi): dopo, se serve.
- Fumetti e didascalie come processi verbali/mentali (Cap. 2): restano impostati dall'analista.
- Tipografia come modo visivo (Cap. 7: font, colore del testo): da valutare dopo.

**Da decidere con il proprietario**
1. Modello OCR *small* (31 MB, più accurato, proposto) o *tiny* (6 MB)?
2. Per la parte B: Martinec & Salway (status + relazione) più Barthes (proposto), o solo uno dei due?
3. Suggerimento del modello per la parte B (proposto) o solo codifica dell'analista?

**Risultati (13/12/2026)**
- OCR PP-OCRv6 small con pipeline nostra (DB + CTC, senza RapidOCR né Shapely): 70–230 ms per immagine su Mac M-series, ben sotto l'obiettivo di 1,5 s. Facoltativo a runtime (se manca, la scheda lo dice), obbligatorio nella build (`REQUIRED_MODELS`).
- Regole del Cap. 6 in `heuristics/verbal.py`. Tarate su manifesti reali: la cornice usa la quota di "fondo uniforme" attorno a ogni blocco (mediana pesata), non la deviazione standard (un bordo o una figura vicina la falsavano); la salienza conta anche la massa (testo ≥ 50% della salienza → testo), perché "Keep Calm" risultava "immagine".
- Parte B: tre select (status, relazione, Barthes) + Suggest (cascata locale → cloud, JSON a insieme chiuso, validato); "Suggested by X, accepted by you"; cambiare a mano toglie la nota.
- Affidabilità (7 campi `txt.*`), CSV del corpus (11 colonne), report PDF/DOCX/HTML con figura dei blocchi, sezione e riferimento Martinec & Salway quando la relazione è codificata.
- Fixture: 6 manifesti in pubblico dominio (Wikimedia Commons; fonti nel JSON). Eval 58/72 = 81% (campi precedenti invariati 47/60; testo 11/12; l'unico errore è la salienza di Uncle Sam, caso ambiguo).
- Test: pytest 178 (173 + 5 saltati senza OCR), vitest 46, tsc, ruff, build OK. Browser: scheda Text, overlay, select e report PDF verificati; Suggest non provato dal vivo (nessun motore configurato nel dev), coperto dai test con risposte finte.

### F9 — Manuale d'uso (in app con aiuto contestuale, e PDF) — approvato il 13/12/2026 (solo inglese; PDF sulle release; nella 2.2.0)

**Obiettivo.** Un solo manuale, scritto una volta, che serve a due cose: l'aiuto dentro l'app (pulsante **?** che apre la sezione pertinente a dove si trova l'utente) e un PDF da distribuire con le release.

**Fonte unica.** `docs/manual/` in Markdown, un file per capitolo, con ancore stabili (`{#text-tab}`) che l'app usa come chiavi del contesto. Sostituisce ed estende `docs/user-guide.md` (che diventa un rimando). Capitoli: 1 Cos'è e come leggerlo (la teoria in breve, i limiti), 2 Installazione, 3 Primo uso passo per passo (un'immagine dall'inizio al report), 4 Lo spazio di lavoro (livelli, immagine, filmstrip), 5–10 una scheda per metafunzione (Representational, Interactive, Compositional, Colour, Materiality, Text: cosa misura, come rivederla, errori tipici), 11 Revisione dell'analista ed editor, 12 Corpus ed export, 13 Progetti e secondo codificatore, 14 Affidabilità (con un esempio guidato), 15 Report, 16 Testi di interpretazione e modelli (locale, chiavi cloud, privacy), 17 Impostazioni ed edizione, 18 Domande frequenti e soluzione dei problemi; glossario con le pagine per edizione (generato da `glossary.ts`, non riscritto a mano).

**Schermate.** Prese dall'app in sviluppo con le immagini in pubblico dominio delle fixture (niente immagini protette), PNG compresse in `docs/manual/img/`; budget ~3 MB.

**Nell'app.**
- Pulsante **?** nell'intestazione di ogni scheda dell'Inspector e di ogni vista (Corpus, Reliability, Report, Models, Settings): apre un pannello laterale sulla sezione giusta, con indice e ricerca; link "Open the full manual".
- La vista **Guide** diventa il manuale completo (indice a sinistra, ricerca); l'attuale testo teorico confluisce nel capitolo 1 e nel glossario.
- Scorciatoia F1 / ⌘? per l'aiuto contestuale.
- Rendering: piccolo renderer Markdown nostro per il sottoinsieme usato (titoli, paragrafi, elenchi, grassetto/corsivo, link, immagini, tabelle), senza HTML grezzo e senza nuove dipendenze; testato.
- Un test verifica che ogni chiave di contesto usata nell'app esista come ancora nel manuale.

**PDF.** Dallo stesso Markdown con pandoc + LuaLaTeX (già installati sul Mac), script `docs/manual/build_pdf.sh`: copertina, indice, numeri di pagina, schermate. Allegato alle release come `SemioVis_Manual_<versione>.pdf` (da chiedere prima di pubblicarlo). Il pulsante "Download PDF" nell'app apre la pagina della release (il PDF non entra nel pacchetto).

**Passi**
- [x] Struttura `docs/manual/`, renderer Markdown + test, pannello Help e vista Guide
- [x] Testo dei capitoli (inglese, lingua dell'interfaccia), glossario generato
- [x] Schermate dall'app (dev server + fixture)
- [x] Pulsanti ? contestuali e test delle ancore
- [x] PDF con pandoc/LuaLaTeX; verifica visiva di tutte le pagine
- [x] Verifica: tsc, vitest, build, prova nel browser; docs, note Obsidian, commit su `v2`

**Decisioni del proprietario (13/12/2026):** solo inglese; PDF allegato alle release (non nel pacchetto); esce con la 2.2.0.

**Risultati**
- 18 capitoli scritti a mano (~22k parole) + glossario generato da `glossaryData.ts` (`npm run manual:glossary`, test che lo vuole aggiornato); 22 schermate (4 MB, PNG quantizzate a 256 colori, max 1600 px), solo immagini delle fixture in pubblico dominio.
- In app: `lib/markdown.ts` (sottoinsieme, nessuna dipendenza), `lib/manual.ts` (capitoli caricati pigramente con `import.meta.glob`), pannello Help a destra (storia indietro, "Open the manual", Esc), vista Guide con indice e ricerca, pulsanti ? su schede, Layers, editor, viste e Settings, F1 / Cmd+? / Ctrl+?. Aprire l'aiuto da Settings chiude il dialogo (è un `<dialog>` modale, sopra a tutto).
- Test: `markdown.test.ts` (8), `manual.test.ts` (argomenti di aiuto esistenti, id unici, nessun link rotto, immagini presenti, glossario aggiornato). vitest 58, tsc e build OK.
- PDF: `build_pdf.sh` → `docs/manual/build/SemioVis_Manual_<versione>.pdf` (82 pagine A4, Libertinus, 4,5 MB); filtro `breakable-code.lua` per andare a capo nel codice delle tabelle; ⌘ sostituito da "Cmd+" (manca nel font). Verificate tutte le pagine.
- Corretti strada facendo: etichette laterali del radar della validity tagliate (viewBox allargato); il livello Verbal text ora resta pieno nella scheda Text.
- `docs/user-guide.md` ora rimanda al manuale; README e CLAUDE.md aggiornati.
- Incongruenze emerse scrivendo il manuale (da proporre come correzioni): Analyse all disattivato con soli risultati non aggiornati; la nota del motore nomina il motore configurato anche quando si è ripiegato sulle regole; UNISAL mancante ripiega in silenzio; il pannello Layers mostra codici grezzi della salienza; aprire due volte lo stesso progetto duplica le immagini; Event narrative offerto anche nella 2ª ed.; le etichette Given–New in RTL mantengono "(left)/(right)"; Reliability conta contact come mancante senza volti mentre il CSV dice offer; "spiral" mai assegnato; il 4B consigliato da 15 GB (l'etichetta dice 16); la sezione 5 del report non viene mai riempita; cambiare edizione non aggiorna da sola l'immagine aperta; BMP accettato dal backend ma non elencato nell'interfaccia.

### F9b — Correzioni emerse dal manuale (per la 2.2.0) — approvate il 13/12/2026

- [x] 1. **Analyse all** conta anche i risultati non aggiornati (non solo quelli mancanti)
- [x] 2. **Motore dell'interpretazione**: il backend restituisce `interpretation_engine` (motore che ha davvero scritto il testo, anche per `/api/interpret`); la scheda Interpretation lo dichiara e dice quando il motore scelto non ha risposto
- [x] 3. **Salienza appresa** mancante: il backend restituisce il metodo usato (`saliency_method`); la scheda Compositional avvisa se differisce da quello scelto
- [x] 4. Nomi leggibili: salienza e orientamento nel pannello Layers, impostazioni nel messaggio di apertura progetto
- [x] 5. Aprire un progetto salta le immagini già nella sessione (stesso contenuto, SHA-256) e lo dice
- [x] 6. **Event** esiste in entrambe le edizioni (2ª ed. p. 64, 3ª ed. p. 60): glossario, docstring, theory.md, manuale, CLAUDE.md
- [x] 7. Given–New tra testo e immagine: etichette secondo la direzione di lettura (UI); senza "sinistra/destra" fisse in report e testo a regole
- [x] 8. Affidabilità: contatto senza volti = offer (come nel CSV)
- [x] 9. Percorso "spiral": dichiarato come solo dell'analista nell'opzione
- [x] 10. Memoria in GiB (come la indica il produttore); 4B consigliato da 16 GB (soglia 15 per la memoria riservata), etichetta coerente
- [x] 11. Report: tolta la sezione 5 "Integrated Semiotic Interpretation", mai riempita
- [x] 12. Cambiare edizione aggiorna subito l'immagine aperta
- [x] 13. BMP elencato tra i formati nell'interfaccia
- [x] Manuale aggiornato dove cambia il comportamento; test; pytest, eval, ruff, tsc, vitest, build; prova nel browser; commit su `v2`

**Risultati.** Tutte e 13 fatte. Il punto 6 era un errore della documentazione, non del codice: la 2ª ed. definisce gli Events a p. 64. Il punto 10: la memoria era in GB decimali (un Mac da 48 GB risultava "51,5 GB"), ora in GiB. Trovato e corretto in più: i messaggi dell'apertura progetto (impostazioni adottate, immagini saltate) sparivano subito perché la vista passava ad Analyse; ora li mostra la filmstrip finché non si chiudono. Rifatta la schermata della scheda Interpretation. Verifiche: pytest 184, eval 58/72 = 81%, ruff, tsc, vitest 62, build, PDF; prova nel browser (progetto aperto due volte, cambio di edizione, Analyse all, nota del motore, Layers).

### F10 — Interfaccia in italiano, francese e spagnolo — richiesta il 13/12/2026

**Decisioni del proprietario (13/12/2026):** ~~termini tradotti con l'originale inglese nel glossario e nel suggerimento~~ → **termini metodologici in inglese in tutte le lingue** (deciso dopo la traduzione: K&vL, Martinec & Salway, nomi delle schede; restano tradotti solo direzioni di lettura e nomi degli oggetti riconosciuti); si traducono interfaccia, testo a regole, report **e manuale**; le tre lingue escono come definitive (niente "beta": le revisioni madrelingua le cura il proprietario prima della release).

**Obiettivo.** L'app si usa in inglese, italiano, francese o spagnolo. La lingua si sceglie in Settings; alla prima apertura si usa la lingua del sistema se è una delle quattro, altrimenti l'inglese.

**Cosa resta in inglese (scelta tecnica, non negoziabile):** i codici nei dati — CSV, JSON, file di progetto, override (`rep.*` …). Così corpus e affidabilità restano confrontabili tra analisti che usano lingue diverse; un progetto salvato in italiano si apre in francese. Cambiano solo le etichette visibili.

**Infrastruttura (frontend, senza nuove dipendenze).**
- [x] `src/i18n/`: un catalogo per area con le quattro lingue affiancate (`defineMessages`): una chiave mancante o in più è un errore di `tsc`; termini del libro in `i18n/terms.ts` (una riga per termine, righe `@3rd`). Convenzioni in `docs/i18n/README.md`.
- [x] `t(key, params)` con segnaposto e plurali (`Intl.PluralRules`); numeri e date con `Intl` nella lingua scelta (κ = 0,72 in italiano).
- [x] `settings.language` nello store e in Settings; cambia lingua senza riavviare.
- [x] Sostituire ogni testo fisso dei componenti (circa 40 componenti, 700–900 stringhe) con `t()`.
- [x] Etichette dei codici (`label(code, edition, lang)`): una tabella per lingua ed edizione, che sostituisce le mappe attuali (review.ts, settingsLabels.ts, glossary.ts).
- [x] Glossario: definizioni nelle quattro lingue; i numeri di pagina restano quelli del libro (edizione inglese).

**Backend.**
- [x] `language` nelle impostazioni inviate al backend. **Non** nel `settingsKey`: la lingua cambia solo il testo dell'interpretazione, non le etichette; i risultati portano `interpretation_language` e al cambio di lingua si riscrive solo l'interpretazione (così i progetti 2.2 non risultano tutti da rianalizzare).
- [x] Interpretazione a regole (`local_interpretation.py`): modelli di frase per lingua, non traduzione parola per parola (accordi e ordine delle parole).
- [x] Interpretazione con modelli linguistici (locale e cloud): il prompt chiede la lingua scelta.
- [x] Report PDF, DOCX e HTML: titoli, didascalie, tabelle e figure di riferimento nella lingua scelta.
- [x] Messaggi d'errore del backend mostrati all'utente.

**Terminologia di Kress & van Leeuwen (il punto delicato).**
- [x] Un lessico per lingua (`docs/i18n/terminology.md`): ogni termine con la resa proposta e la fonte, se esiste una traduzione accademica in uso. Dove non c'è una resa consolidata lo dico, non la invento come se lo fosse.
- [x] Nell'interfaccia il termine tradotto, con l'originale inglese nel glossario e nel suggerimento al passaggio del mouse (es. *Ideale–Reale* → "Ideal–Real").
- [ ] Revisione (proprietario): l'italiano lo rivedi tu; francese e spagnolo hanno bisogno di un revisore madrelingua del settore prima della release.

**Manuale (deciso: si traduce).**
- [x] `docs/manual/<lang>/` con gli stessi file e gli stessi ancoraggi (`{#id}`) dell'inglese, così i pulsanti ? funzionano in ogni lingua; un test verifica che ogni lingua abbia tutte le sezioni.
- [x] Il glossario generato (`19-glossary.md`) esce in ogni lingua dal glossario tradotto.
- [x] Schermate con l'interfaccia nella lingua del manuale (22 per lingua), con lo stesso progetto di esempio.
- [x] Un PDF per lingua (`SemioVis_Manual_<versione>_<lang>.pdf`), allegati alla release.

**Controlli.**
- [x] Test: stesse chiavi e stessi segnaposto in tutte le lingue; nessun testo inglese rimasto nei componenti (controllo sui testi JSX).
- [x] Test backend: interpretazione a regole e report in ciascuna lingua, nessuna frase vuota.
- [~] Verifica nel browser in tutte e quattro le lingue: testi lunghi (italiano, francese e spagnolo sono il 15–30% più lunghi) nelle larghezze fisse dell'inspector e dei pulsanti.

**Ordine.** 1) infrastruttura + lessico + italiano su tutta l'interfaccia; 2) backend in italiano (testo a regole, report); 3) francese e spagnolo; 4) manuale nelle tre lingue con schermate e PDF. Esce in una 2.3.0.

**Risultati (ramo `i18n`, 13/12/2026).** Commit da 0919bb4 a cee5e08.
- Interfaccia: 6 cataloghi, ≈700 chiavi per lingua; il cambio di lingua riscrive le interpretazioni senza rianalizzare.
- **Termini metodologici in inglese in tutte le lingue** (decisione del proprietario dopo la prima versione tradotta): `bookTerm()`/`term()` restituiscono l'inglese; tradotti solo direzioni di lettura e nomi degli oggetti. I prompt chiedono ai modelli di tenere i termini in inglese.
- Backend: testo a regole, report e figure in quattro lingue; inglese identico byte per byte (914 testi); font delle figure con gli accenti.
- Manuale: 18 capitoli × 3 lingue, stessi id (test), glossario generato, 22 schermate per lingua (256 colori, ≈4,6 MB per lingua), PDF da 85–86 pagine (`build_pdf.sh <lang>`).
- Controlli: pytest 226, vitest 73, eval 81%, ruff, tsc, build; verifica nel browser in italiano e spagnolo.
- Da decidere: plurali dei termini inglesi ("9 participants" o "9 participant"); titoli misti nei report ("Analisi representational"); "Linee di cornice" e "Azione" restano tradotti.
- Prima della release: revisioni madrelingua, merge in `v2`, versione 2.3.0 (su richiesta).

## Interfaccia "Darkroom" (mockup: https://claude.ai/artifact/QWiczzjMKSxihFatj22ygf)
- Workspace a 3 colonne: livelli | immagine con overlay a piena risoluzione + filmstrip corpus | ispettore per metafunzione
- Colori fissi: ambra = rappresentazionale, azzurro = interattiva, viola = compositiva (livelli, chip, report)
- Ogni classificazione: confidenza + Conferma / Cambia; strumenti per disegnare vettori e aggiungere partecipanti
- Schede: Representational | Interactive | Compositional | Colour | Materiality
- Vista Corpus: griglia, filtri semiotici, batch, confronto affiancato, export CSV/Excel
- Setup primo avvio: scelta motore di interpretazione in base all'hardware
- Stack UI: React 18 + Tailwind + Radix/shadcn, Konva per overlay, grafici leggeri (no plotly completo)

## LLM locale per l'interpretazione (sostituisce Gemini come default)
- Runtime: `llama-server` (llama.cpp, binari ufficiali) come **secondo sidecar** Tauri; API OpenAI-compatibile → stesso codice httpx, cambia solo base URL
  - macOS arm64: build Metal; Windows x64: build Vulkan con fallback CPU
- Modello: **Qwen3.5-4B Q4_K_M** (≈3,4 GB con mmproj) se ≥16 GB RAM/GPU; **Qwen3.5-2B** (≈1,9 GB) su 8 GB o solo CPU; thinking disattivato. Alternativa conservativa: Qwen3-VL-4B-Instruct (GGUF ufficiale). Tutti Apache-2.0
- Download al primo avvio nella app-data-dir, SHA256 + resume; installer resta piccolo
- Due chiamate: (1) JSON vincolato da schema (classificazioni, Actor/Goal, attributi simbolici) a temperatura ~0,2; (2) testo ~200 parole con riferimenti di pagina
- Fallback: regole interne (sempre); cloud (Claude/Gemini/OpenAI) opzionale con chiave utente
- Prestazioni attese: M1/M2 ~10–15 s per interpretazione; laptop Windows solo CPU 30–90 s (2B ~metà) → generazione in streaming nella UI
- Da verificare con spike prima di adottarlo: json_schema + immagine nella stessa richiesta, versione minima macOS dei binari, tempi reali (llama-bench)

## Approcci successivi al libro (ricerca 2026-12-11) — decisioni
| # | Approccio | Fonte | Decisione |
|---|---|---|---|
| 1 | Modulo di affidabilità: doppia codifica di un campione, κ di Cohen / α di Krippendorff (app↔umano, umano↔umano), stabilità del VLM su più esecuzioni | Tseng, Fielder & Wenk 2026 (Visual Communication); nessuna stima di affidabilità K&vL pubblicata | **IMPLEMENTARE** (con l'editor di correzione) |
| 2 | Cautela epistemica: percorso di lettura = predizione di salienza; Given/New e Ideal/Real = convenzioni "contestate"; campo contesto (genere, medium, testata) | Holsanova, Rahm & Holmqvist 2006; Damaskinidis et al. 2018; Ledin & Machin 2019; Bateman 2008 | **IMPLEMENTARE** (testi UI/report + campo contesto) |
| 3 | Salienza appresa (UMSI per grafica/pubblicità, SUM per immagini naturali) via ONNX, accanto a spectral/Itti | Fosco et al. 2020; Hosseini et al. WACV 2025 | **IMPLEMENTARE** in F3 (esportazione ONNX da verificare) |
| 4 | Profilo colore di van Leeuwen (value, saturation, purity, modulation, differentiation, hue) + "ambience" di Painter, Martin & Unsworth (vibrancy, warmth, familiarity) | van Leeuwen 2011; Kress & van Leeuwen 2002; PMU 2013 | **IMPLEMENTARE** (scheda Colour) |
| 5 | Relazioni immagine–testo (status; elaborazione/estensione/potenziamento) con OCR + classificazione VLM a insieme chiuso | Martinec & Salway 2005; Unsworth | **IMPLEMENTARE** (dopo corpus) |
| 6 | Embedding immagine (SigLIP/CLIP ONNX) nell'export per clustering — "distant viewing" | Arnold & Tilton 2019/2023 | **IMPLEMENTARE** (export corpus) |
| 7 | Aggiornamento alla 3ª ed. (2021): vedi sezione dedicata | Kress & van Leeuwen 2021 | **IMPLEMENTARE** (F3/F4) |
| 8 | Metafora pittorica (Forceville), stance valutativa (Economou), pathos/stile di disegno (PMU) | Forceville 1996/2009; Economou 2009 | OPZIONALE, campi VLM sperimentali |
| – | Modello GeM/RST completo, software O'Halloran | Bateman 2008; O'Halloran | NO (sforzo sproporzionato) |

Le citazioni marcate come non verificate dalla ricerca vanno controllate prima di finire nei testi dell'app.

## Ordine di priorità delle nuove funzionalità (scelto)
1. Editor di correzione (human-in-the-loop) + modulo di affidabilità (κ/α)
2. Corpus/batch + export CSV/Excel (con etichette confermate vs automatiche, embedding)
3. Cautela epistemica + campo contesto (trasversale, a basso costo)
4. Scheda Colore (van Leeuwen + ambience)
5. Relazioni immagine–testo (OCR + VLM)
6. Materialità (Cap. 7)

## 3ª edizione (2021) — cosa cambia per l'app (confronto con la 2ª, 2026-12-11)
- [ ] Impostazione `edition` (default 3ª) + tabella unica di citazioni dalla concordanza; via i numeri di pagina cablati. Correggere: non-transactional p.63 (non 75), offer da p.118, Fig. 6.3 a p.182, "verbal" → *speech* process
- [ ] Modalità → **validity** (nome nuovo, stessi 8 marcatori e 4 orientamenti, Fig. 5.9 p.165): "validity print" per marcatore (sotto il reale / norma / oltre il reale), norma naturalistica configurabile con preset "digitale" (più profondità e saturazione, pp.174–178), punteggio composito declassato, regola `abstract` corretta
- [ ] Narrativo: aggiungere `event` (Goal senza Actor), flag `first_person`; tipologia di diagrammi (lineari, cicli, flowchart)
- [ ] Concettuale: classificatore di diagrammi (lista, albero, stella/mind map, rete, ciclo, timeline, grafico, Venn, torta/cipolla, esploso) e simbolico aperto/dissimulato
- [ ] Composizione: `polarized` → **oppositional**; `circular` non più sottotipo centrato (resta forma del reading path); framing con i sei mezzi (segregazione, separazione, contrasto, sovrapposizione, integrazione, rima); reading path da salienza citando Itti & Koch (p.211)
- [ ] Interattivo: tagli d'inquadratura riallineati a pp.123–124 (medium = alle ginocchia); soglia 15° dichiarata come scelta implementativa
- [ ] Colore: aggiungere trasparenza e luminosità/lustro (pp.244–248)

## Domande aperte
1. Licenza: i pesi YOLOv8 sono AGPL-3.0, l'app è MIT. Passare l'app ad AGPL oppure sostituire con modelli Apache (YOLOX/RTMDet + RTMO)?

## Review
_(da compilare a fine lavori)_

### v2.3.0 pubblicata (13/12/2026)
- [x] Versione 2.3.0 (`aaea4f0`), `main` fast-forward, tag `v2.3.0`; CI verde (test, macOS arm64, Windows x64).
- [x] Release Latest con DMG, EXE e quattro manuali PDF (en, it, fr, es); note in inglese.
- [x] Sito https://massimoaria.github.io/semiovis-site/ (repo `semiovis-site`): sezione Autore, firma nell'hero, link a massimoaria.com; i download leggono la 2.3.0.
- Aperte: revisione dei madrelingua; plurali dei termini inglesi; titoli misti nei report; "Linee di cornice"/"Azione" ancora tradotti; "Statut"/"Estatus".

### Rimozione dei modelli locali (14/12/2026, uscita con la v2.3.1)
- [x] `LlmRuntime.remove()` e `POST /api/llm/remove`: elimina pesi, proiettore e file parziali; se era il modello in uso ferma llama-server e passa all'altra variante installata, altrimenti azzera la scelta; rifiutata durante un download (409).
- [x] Vista Modelli: pulsante Rimuovi con conferma nella riga (spazio liberato); stringhe in en/it/fr/es; manuale 16-interpretation in quattro lingue.
- [x] Verifica: 4 test nuovi (pytest 230), vitest 73, tsc, build, ruff; prova nel browser con file finti (4B rimosso, 2B passa in uso).

### v2.3.1 pubblicata (14/12/2026)
- [x] Rimozione dei modelli locali, scheda del set di validazione, README (xattr); Cargo.toml riallineato (era rimasto a 2.2.0). Tag su `617761c`; CI run 49253281378 verde; Latest con DMG, EXE e quattro PDF.
