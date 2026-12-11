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

### F0 — Messa in sicurezza e bug bloccanti
- [ ] Bind `127.0.0.1`, CORS limitato all'origin Tauri/dev, token per-sessione tra Tauri e backend
- [ ] Validare `image_id` (UUID regex), MIME reale da magic bytes, 4xx invece di 500 su input invalidi (`grid_size`, `coding_orientation`, formati report)
- [ ] Autoescape Jinja, escape testo in reportlab
- [ ] Pulizia upload/report temporanei; non esporre `file_path`
- [ ] Analisi bloccate (503 "models loading") finché i modelli non sono pronti, invece di risultati vuoti
- [ ] Lavoro CPU-bound fuori dall'event loop (`run_in_executor`)

### F1 — Backend snello
- [ ] Rimuovere `backend/cpp`, pybind11, CMake; portare in Python le parti migliori del C++ (downsampling, soglia Hough scalata, MiDaS reale)
- [ ] `core/detectors/`: YOLO-ONNX, pose-ONNX, YuNet, FER+, MiDaS, gaze — caricamento lazy e singleton
- [ ] `config.py` realmente usato; settings passati per-request
- [ ] Motore di interpretazione: llama-server locale (default) → regole; cloud opzionale (Claude/Gemini/OpenAI) con logging errori
- [ ] `/analyse/full` con interpretazione integrata unica

### F2 — Build & distribuzione (mac arm64 + win x64)
- [ ] Sidecar Tauri via `resource_dir()`, porta 0 comunicata su stdout, health-check in Rust con evento alla UI
- [ ] Kill del figlio su `RunEvent::Exit` + Job Object Windows + watchdog PID genitore nel backend
- [ ] `windows_subsystem = "windows"`, `CREATE_NO_WINDOW`, log su file nella app-log-dir
- [ ] Modelli read-only nel bundle (o download al primo avvio nella app-data-dir) con SHA256; aggiungere YuNet
- [ ] CI: `macos-14` (deployment target 12.0) + `windows-2022`, `tauri-action`, cache, versione dal tag, smoke test `/health` sul binario congelato
- [ ] (Rinviato) Firma/notarizzazione — per ora build non firmate con guida all'apertura
- [ ] Auto-update con `tauri-plugin-updater` (firma updater con chiave propria, non richiede certificati Apple/MS)
- [ ] Secondo sidecar llama-server + download modello al primo avvio

### F3 — Euristiche più fedeli al libro + validazione
- [ ] Vettori: filtrare linee strutturali (orizzonte/architettura), usare vettori da corpo (keypoints braccia), sguardo, oggetti allungati; direzione Actor→Goal da gaze/pose
- [ ] Reazionale solo se l'eyeline interseca un altro partecipante
- [ ] Demand/Offer da direzione dello sguardo (iride) + head-pose; gestione wrap ±180°
- [ ] Distanza sociale da keypoints visibili (testa-spalle / vita / ginocchia / figura intera), non dall'altezza del bbox
- [ ] Angolo verticale da convergenza delle verticali + pitch; orizzontale da orientamento spalle/pan
- [ ] Composizione: periferia reale, soglie calibrate, triptych/circular ripensati, reading path che rispetta LTR/RTL
- [ ] Framing: discontinuità cromatiche in LAB, rime formali con descrittori di forma reali
- [ ] Set di immagini di test annotate a mano (licenza libera) + test sulle etichette, non solo sulle chiavi

### F4 — Frontend e UX
- [ ] Overlay Konva su immagine a piena risoluzione (scalata), responsive
- [ ] Saliency sovrapposta con opacità, reading path animato con waypoint numerati, frecce di sguardo, emozioni
- [ ] Radar modalità con profilo "ideale" dell'orientamento di codifica
- [ ] Editor di correzione: aggiungi/rimuovi partecipanti, disegna vettori, assegna ruoli (Actor, Goal, Reacter, Phenomenon, Carrier…), override classificazioni
- [ ] Errori visibili, cancel, re-run, invalidazione risultati al cambio impostazioni
- [ ] Chiavi API nel keychain di sistema (Tauri stronghold/keyring), non in localStorage
- [ ] Plotly ridotto (solo scatterpolar/heatmap) + code-splitting

### F5 — Nuove funzionalità
- [ ] **Colore (postscript "Colourful thoughts")**: profilo per value, saturation, purity, modulation, differentiation, hue, con lettura semiotica
- [ ] **Materialità (Cap. 7)**: classificazione della tecnologia di produzione (mano / registrazione / sintesi) e della superficie
- [ ] **Progetti e corpus**: SQLite locale, analisi batch di cartelle, confronto affiancato tra immagini, statistiche di corpus
- [ ] **Export dati**: CSV/JSON/Excel (una riga per immagine, una per partecipante/zona) per analisi in R/Python; PNG degli overlay
- [ ] **Report** con overlay reali, diagrammi di riferimento (Fig. 4.23, 6.15, 6.21) con posizione dell'immagine evidenziata, citazioni di pagina
- [ ] (Opzionale) Cap. 8 "The third dimension": limitato a indicatori di profondità/prospettiva

### F6 — Rilascio
- [ ] README/guida utente, `docs/theory.md` (mappa implementazione ↔ capitoli)
- [ ] CLAUDE.md aggiornato alla nuova architettura
- [ ] Release v2.0.0 firmata per mac arm64 e win x64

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

## Domande aperte
1. Priorità tra le nuove funzionalità (correzione manuale, corpus/batch, colore, materialità)?
2. Feedback sul mockup dell'interfaccia

## Review
_(da compilare a fine lavori)_
