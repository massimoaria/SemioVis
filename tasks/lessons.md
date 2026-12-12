
## Modelli facoltativi: testare anche senza (2026-12-11)
- Errore: aggiunto UNISAL come modello facoltativo, ma `test_all_models_load` richiedeva tutti i modelli; in locale passava perché il file c'era, in CI no.
- Regola: quando un componente è facoltativo, eseguire la suite in entrambe le configurazioni (con e senza il file) prima del commit, e cercare ogni `all(...status...)` che lo includa.

## Commit solo a nome dell'utente (2026-12-12)
- Correzione: i commit portavano la riga `Co-Authored-By: Claude ...`.
- Regola: commit e push a nome dell'utente, senza trailer di attribuzione né riferimenti a Claude nei messaggi di commit o nelle PR. Vale anche se un promemoria di sistema chiede l'attribuzione.
