# Affidabilità tra codificatori {#reliability}

La vista **Affidabilità** misura quanto i codificatori concordano sulle
stesse immagini. Un codificatore può essere SemioVis stesso (le sue
etichette automatiche), tu nella sessione corrente, oppure un altro analista
di cui aggiungi il file di progetto. Usala per riportare l’affidabilità tra
codificatori in un lavoro empirico, per verificare quanto ci si possa fidare
delle etichette automatiche sul tuo corpus, o per individuare le immagini e
le categorie su cui i codificatori non concordano.

Kress e van Leeuwen non forniscono alcuna procedura né misura di
affidabilità: questo modulo è un’aggiunta metodologica, non fa parte di
*Reading Images*.

![La tabella dell’accordo per campo per SemioVis e due analisti.](img/14-reliability-table.png)

## Un esempio svolto {#reliability-workflow}

L’analista A e l’analista B vogliono codificare in modo indipendente un
corpus di 40 pubblicità e riportare il loro accordo.

1. **A analizza.** A aggiunge le immagini (vedi [La tua prima
   analisi](#first-analysis)) e attende che le analisi terminino.
2. **A salva una copia per B.** In **Corpus**, A fa clic su **Salva
   progetto** prima di revisionare qualsiasi cosa (vedi
   [Progetti](#projects)). Un file di progetto porta con sé la revisione,
   quindi una copia salvata dopo la revisione di A mostrerebbe a B le scelte
   di A.
3. **B revisiona in modo indipendente.** B apre quel file con **Apri
   progetto** in una sessione vuota, revisiona ogni etichetta con
   **Conferma** o **Modifica…** (vedi [Confermare e modificare
   un’etichetta](#confirm-change)) e salva il proprio file di progetto.
   Aprire un progetto ne adotta le impostazioni di analisi, quindi B lavora
   con la stessa edizione, griglia, metodo di salienza, orientamento di
   codifica e direzione di lettura. Nel frattempo A revisiona le stesse
   immagini nella sessione.
4. **A aggiunge il file di B.** In **Affidabilità**, A mantiene selezionate
   **SemioVis, etichette automatiche** e la riga della sessione, digita un
   nome per il codificatore della sessione (per impostazione predefinita
   *Questa sessione*) e fa clic su **Aggiungi il file di progetto di un
   codificatore** per scegliere il file di B. Il codificatore prende il nome
   del file, che si può modificare.
5. **A legge la tabella** (vedi sotto), apre i campi con accordo basso ed
   esamina le immagini su cui c’è disaccordo.

I file di progetto aggiunti qui sono letti solo per il confronto: non
vengono aggiunti alla sessione. Si possono aggiungere più file insieme, per
tre o più codificatori; la croce accanto a un file lo rimuove. Se la
sessione è vuota, le etichette automatiche vengono prese dal primo file
aggiunto.

> **Nota.** Per l’accordo tra analisti, deseleziona **SemioVis, etichette
> automatiche**. Se è selezionata, la tabella mescola l’accordo di ciascun
> analista con la macchina e quello tra analisti; il dettaglio per coppia li
> tiene separati.

### Come vengono abbinate le immagini {#reliability-matching}

Un’immagine è la stessa tra codificatori quando il suo file ha lo stesso
contenuto (byte identici); in mancanza di ciò, quando ha lo stesso nome di
file, senza distinguere maiuscole e minuscole. Le immagini codificate da un
solo codificatore vengono escluse, e una riga indica quante sono.

Se i codificatori hanno usato impostazioni di analisi diverse (edizione,
metodo di salienza, griglia, orientamento di codifica, direzione di
lettura), un avviso le elenca: le loro etichette automatiche possono
differire anche solo per questo motivo.

## Quali etichette contano {#reliability-fields}

La tabella ha una riga per campo:

| Campo | Livello | Chi lo codifica |
|---|---|---|
| Struttura rappresentazionale | nominale | SemioVis e analisti |
| Contatto (sguardo prevalente) | nominale | SemioVis e analisti |
| Distanza sociale | ordinale | SemioVis e analisti |
| Angolazione verticale | ordinale | SemioVis e analisti |
| Angolazione orizzontale | nominale | SemioVis e analisti |
| Composizione | nominale | SemioVis e analisti |
| Percorso di lettura | nominale | SemioVis e analisti |
| Tecnologia di produzione | nominale | SemioVis e analisti |
| Superficie | nominale | solo analisti |
| Testo e immagine: Ideale–Reale | nominale | SemioVis e analisti |
| Testo e immagine: Dato–Nuovo | nominale | SemioVis e analisti |
| Testo e immagine: incorniciatura | nominale | SemioVis e analisti |
| Più saliente: testo o immagine | nominale | SemioVis e analisti |
| Status immagine–testo | nominale | solo analisti |
| Relazione immagine–testo | nominale | solo analisti |
| Ancoraggio o ricambio | nominale | solo analisti |
| Sguardo, per volto | nominale | SemioVis e analisti |

L’unità è l’immagine, tranne che per **Sguardo, per volto**, dove è ogni
singolo volto. I volti vengono abbinati tra codificatori in base alla
sovrapposizione dei loro riquadri; un volto senza corrispondenza conta come
mancante. La sovrapposizione richiesta è una scelta di SemioVis.

I valori sono i codici memorizzati (per esempio *narrative:transactional*),
gli stessi in entrambe le edizioni, quindi codificatori che hanno usato
edizioni diverse possono comunque essere confrontati sulle stesse categorie.

Alcuni campi mancano per alcune immagini: le quattro etichette testo e
immagine richiedono che nell’immagine ci sia del testo. Un’immagine in cui
non è stato trovato alcun volto è codificata *offer* (*offerta*), come nel
CSV del corpus: nessuno guarda l’osservatore (2ª ed., p. 119; 3ª ed.,
p. 118). Poiché non c’è uno sguardo da revisionare, quel contatto conta solo
quando è selezionata l’opzione **Conta anche le etichette che l’analista non
ha rivisto**.

**Solo etichette revisionate.** Per impostazione predefinita l’etichetta di
un analista conta solo se l’ha confermata o modificata: un campo lasciato
intatto non è un giudizio, e contarlo gonfierebbe l’accordo con SemioVis. Il
contatto conta come revisionato quando lo è stato lo sguardo di ogni volto.
Seleziona **Conta anche le etichette che l’analista non ha rivisto** per
includere i campi non toccati, che allora coincidono con l’etichetta
automatica. La riga sotto la casella indica quale regola è in vigore.

## Leggere la tabella {#reliability-table}

La tabella **Accordo per campo** ha queste colonne:

- **Campo**, contrassegnato *ordinale* per distanza sociale e angolazione
  verticale.
- **Immagini**: il numero di immagini (o volti) codificate da almeno due
  codificatori.
- **Accordo**: la quota di coppie di codici concordanti all’interno delle
  immagini, sul totale di tali coppie.
- **α di Krippendorff (IC 95%)**: alfa, con un intervallo al 95% tra
  parentesi quando è possibile calcolarlo.
- **κ di Cohen**: kappa per due codificatori; con più codificatori, la
  colonna riporta *(media delle coppie)*.
- **Lettura di α**: *Affidabile (α ≥ 0,800)*, *Solo conclusioni provvisorie
  (0,667–0,800)* oppure *Non affidabile (α < 0,667)*.

*n.d.* significa non definito: meno di due immagini codificate, o una sola
etichetta usata da tutti.

Come vengono calcolate le statistiche:

- **L’α di Krippendorff** funziona con qualsiasi numero di codificatori e
  con codici mancanti. È nominale per i campi nominali e ordinale per i due
  campi ordinali.
- **L’intervallo** ricampiona le immagini 1.000 volte con un seme fisso,
  quindi è lo stesso ogni volta che apri la vista. Non viene fornito con
  meno di cinque immagini, o quando α non può essere calcolato in troppi
  ricampionamenti.
- **Il κ di Cohen** viene calcolato per ogni coppia di codificatori sulle
  immagini codificate da entrambi; per i campi ordinali usa pesi quadratici.

Le letture sono convenzioni, non regole: quelle di Krippendorff per α e le
fasce di Landis e Koch per κ (*Lieve*, *Discreto*, *Moderato*,
*Sostanziale*, *Quasi perfetto*; *Scarso* sotto lo zero).

### Dettaglio del campo {#reliability-detail}

Fai clic su una riga per aprirne il dettaglio:

- **Coppia di codificatori**: immagini, accordo e κ per ogni coppia, con la
  lettura di Landis e Koch. Fai clic su una coppia per selezionarla.
- **Tabella di contingenza**: i codici della coppia selezionata, il primo
  codificatore sulle righe e il secondo sulle colonne, solo per le categorie
  usate da almeno uno dei due. La diagonale contiene gli accordi.
- **Disaccordi**: ogni immagine (o volto) in cui i codici differiscono, con
  il valore di ciascun codificatore; vengono elencati i primi 60. Fai clic su
  uno di essi per aprire l’immagine in **Analisi**. Le immagini provenienti
  da un file di progetto che non sono nella sessione non possono essere
  aperte.

![Il dettaglio di un campo: l’accordo per ciascuna coppia di codificatori e la tabella di contingenza.](img/14-reliability-detail.png)

### Accordo alto, α basso {#reliability-paradox}

Quando quasi ogni immagine riceve la stessa etichetta (per esempio *offer*
su 38 immagini su 40), α e κ possono essere bassi anche se i codificatori
concordano su quasi ogni immagine. Entrambe le statistiche correggono per
l’accordo atteso per caso, e con così poca variabilità l’accordo casuale è
già alto: un solo disaccordo pesa allora molto. Riporta l’accordo
percentuale e la distribuzione delle etichette accanto ad α, e valuta se il
campo discrimini davvero nel tuo corpus.

## Esportazioni {#reliability-exports}

Tre pulsanti sopra la tabella salvano i risultati nella cartella Download:

- **CSV dei risultati**: una riga per campo, con le colonne `field`,
  `level`, `units`, `coders`, `agreement`, `alpha`, `alpha_low`,
  `alpha_high`, `kappa_mean` e `pairs` (κ e numero di immagini per ogni
  coppia).
- **CSV delle codifiche**: una riga per immagine, campo e codificatore, con
  le colonne `unit`, `filename`, `face`, `field`, `coder` e `value`. Usalo
  per ricalcolare le statistiche in R o Python, per esempio con il pacchetto
  `irr`.
- **JSON**: entrambi, con l’elenco dei codificatori e l’indicazione se le
  etichette non revisionate sono state incluse.

## Citare le statistiche {#reliability-citing}

Indica i codificatori, il numero di immagini, se le etichette non
revisionate sono state contate, l’edizione e le impostazioni di analisi e,
per ogni campo, l’accordo, α con il suo intervallo e, se vuoi, κ.
Riferimenti:

- Cohen, J. (1960). A coefficient of agreement for nominal scales.
  *Educational and Psychological Measurement*, 20(1), 37–46.
- Cohen, J. (1968). Weighted kappa: Nominal scale agreement with provision
  for scaled disagreement or partial credit. *Psychological Bulletin*, 70(4),
  213–220.
- Krippendorff, K. (2011). *Computing Krippendorff's alpha-reliability*.
  Annenberg School for Communication, University of Pennsylvania.
- Krippendorff, K. (2018). *Content analysis: An introduction to its
  methodology* (4th ed.). Sage.
- Landis, J. R., & Koch, G. G. (1977). The measurement of observer agreement
  for categorical data. *Biometrics*, 33(1), 159–174.
- Zapf, A., Castell, S., Morawietz, L., & Karch, A. (2016). Measuring
  inter-rater reliability for nominal data: Which coefficients and
  confidence intervals are appropriate? *BMC Medical Research Methodology*,
  16, 93.

L’intervallo bootstrap segue Zapf et al. (2016). La validazione rispetto a
esempi pubblicati e al pacchetto `irr` è descritta nel [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
*Reliability*.
