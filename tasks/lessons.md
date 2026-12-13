
## Modelli facoltativi: testare anche senza (2026-12-11)
- Errore: aggiunto UNISAL come modello facoltativo, ma `test_all_models_load` richiedeva tutti i modelli; in locale passava perché il file c'era, in CI no.
- Regola: quando un componente è facoltativo, eseguire la suite in entrambe le configurazioni (con e senza il file) prima del commit, e cercare ogni `all(...status...)` che lo includa.

## Commit solo a nome dell'utente (2026-12-12)
- Correzione: i commit portavano la riga `Co-Authored-By: Claude ...`.
- Regola: commit e push a nome dell'utente, senza trailer di attribuzione né riferimenti a Claude nei messaggi di commit o nelle PR. Vale anche se un promemoria di sistema chiede l'attribuzione.

## Termini metodologici: chiedere prima di tradurli (2026-12-13)
- Correzione: avevo raccomandato (e il proprietario aveva accettato) di tradurre i termini di Kress & van Leeuwen; dopo la traduzione completa il proprietario ha scelto l'inglese in tutte le lingue, e cataloghi, testi del backend e manuali sono stati ripassati.
- Regola: in un'app per ricercatori, la terminologia di una teoria si cita di solito nella lingua originale. Prima di tradurre un lessico tecnico, mostrare al proprietario un esempio concreto (una schermata o una frase in entrambe le versioni), non solo l'opzione astratta; tenere i termini in un punto unico (bookTerm/term) così la scelta si inverte con una riga.

## 2026-12-13 — Verify a deployed site by content, not by status code
- GitHub Pages served 14 images with HTTP 200 and an empty body after a first build errored alongside a second one. I had checked only status codes and the owner found the broken pictures.
- Rule: after publishing, compare each live file's hash with the repo (`curl | shasum` against `git ls-files`). If bodies are empty, request a new build (`gh api -X POST repos/<o>/<r>/pages/builds`).
