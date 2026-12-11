
## Modelli facoltativi: testare anche senza (2026-12-11)
- Errore: aggiunto UNISAL come modello facoltativo, ma `test_all_models_load` richiedeva tutti i modelli; in locale passava perché il file c'era, in CI no.
- Regola: quando un componente è facoltativo, eseguire la suite in entrambe le configurazioni (con e senza il file) prima del commit, e cercare ogni `all(...status...)` che lo includa.
