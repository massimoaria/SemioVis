# Materiality {#materiality}

La scheda **Materiality** registra come è stata prodotta l’immagine e su
quale surface è realizzata o vista (*Reading Images*, cap. 7, *Materiality
and meaning*). L’intestazione della scheda è **Materiality · Cap. 7**. È
compilata dall’analisi compositional e non ha un proprio testo di
interpretazione.

![La scheda Materiality per la riproduzione di un dipinto, con gli indizi elencati e il menu Surface.](img/09-materiality-tab.png)

## Che cosa mostra la scheda {#materiality-tab}

- **Production technology**: la classe suggerita, con **Conferma** e
  **Modifica…** e la pagina nell’edizione scelta.
- **Cosa mostra il file**: gli indizi che hanno portato al suggerimento, in
  frasi semplici, e una barra per ogni tecnologia che ne mostra la quota
  degli indizi.
- **Surface**: un menu che imposti tu.

## Production technology {#materiality-technology}

Il libro distingue tre classi di production technology (2ª ed.,
pp. 217–218; 3ª ed., pp. 227–228):

- **Hand**: realizzata a mano con strumenti manuali (pennello,
  matita, scalpello, penna);
- **Recording**: registrata da un dispositivo più o meno
  automatico (fotografia, cinema);
- **Synthesizing**: sintetizzata digitalmente modellando ciò che
  viene mostrato (grafica digitale, rendering, immagini generate).

Un file non può dire come è stata realizzata la sua immagine, quindi
SemioVis si limita a *suggerire* una classe, a partire da indizi come:

- i dati della fotocamera nel file (marca, modello o esposizione), un indizio
  forte di recording;
- un software di fotoritocco, disegno o generazione di immagini citato nel
  file, un indizio di synthesizing;
- linee fitte su uno sfondo uniforme, come in un disegno, un’incisione o una
  stampa (hand);
- ampie aree di colore perfettamente piatto, e pochi colori distinti
  (synthesizing);
- una grana fine e uniforme come quella del sensore di una fotocamera o di
  uno scanner (recording).

Quando nessun indizio si applica, si presume recording come caso più
comune, e l’elenco degli indizi lo dice. Gli indizi e i loro pesi sono
scelte di SemioVis (vedi il [documento delle
regole](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Materiality*).

Lo stato accanto all’etichetta indica quanto sono forti gli indizi:
*Suggerita, indizi abbastanza chiari* o *Suggerita, indizi deboli*. Dopo che
l’hai modificata, l’originale viene mostrato come *Etichetta suggerita*.

### Il dipinto che è una fotografia {#materiality-reproductions}

Il libro sottolinea che i confini non sono netti: le fotografie vengono
ritoccate, e i dipinti ci arrivano come fotografie. Come file, un dipinto
riprodotto è una fotografia o una scansione, quindi SemioVis lo legge come
recording. Ogni volta che recording viene suggerita senza dati
della fotocamera, l’elenco degli indizi aggiunge un promemoria per
confermare. Se ciò che è stato realizzato è un dipinto o un disegno, imposta
la tecnologia su **Hand**.

## Surface {#materiality-surface}

La surface è il luogo in cui l’immagine è realizzata o vista:
un muro o uno schermo favoriscono la visione pubblica, una pagina quella
privata (3ª ed., p. 230). Il file non può dirlo, quindi SemioVis non la
imposta mai. Scegli tra **Carta**, **Tela**, **Muro**, **Schermo**,
**Cartellone**, **Confezione**, **Tessuto** o **Altro**, oppure lasciala su
**Non impostato**. Il libro non fissa un elenco di superfici; questo è di
SemioVis.

La surface viene salvata con il progetto, compare nel report e nelle
esportazioni ed è uno dei campi confrontati in
[Affidabilità](#reliability), dove la codificano solo gli analisti.

## Rivedere la scheda {#materiality-review}

1. Leggi **Cosa mostra il file**. Un suggerimento sostenuto solo da «nessun
   indizio chiaro» è un’ipotesi.
2. Usa ciò che sai sulla fonte dell’immagine: dove è stata pubblicata, chi
   l’ha realizzata. Scrivilo anche in **Contesto per l’interprete** (vedi
   [Contesto](#context)).
3. Usa **Conferma** o **Modifica…** sulla tecnologia, poi imposta la
   **Surface**.

## Errori tipici {#materiality-errors}

- **Metadati rimossi.** Le immagini scaricate dal web o dai social media di
  solito perdono i dati della fotocamera. Una fotografia si basa allora su
  indizi deboli come la grana.
- **Tag del software.** Un programma di fotoritocco citato nel file fa
  pensare a synthesizing anche quando si è limitato a ritagliare o
  ridimensionare una fotografia.
- **Scansioni di stampe e disegni.** La grana dello scanner può prevalere sul
  tratto e suggerire recording.
- **Fotografie digitali levigate.** Una forte riduzione del rumore o la
  compressione eliminano la grana, e ampie aree uniformi (cielo, fondale da
  studio) possono suggerire synthesizing.
- **Immagini generate.** Le immagini prodotte da modelli generativi spesso
  sembrano fotografiche e non portano alcun tag; possono essere suggerite
  come recording.
