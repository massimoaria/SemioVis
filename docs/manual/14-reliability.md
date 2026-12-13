# Reliability between coders {#reliability}

The **Reliability** view measures how far coders agree on the same images.
A coder can be SemioVis itself (its automatic labels), you in the current
session, or another analyst whose project file you add. Use it to report
inter-coder reliability in empirical work, to check how far the automatic
labels can be trusted on your corpus, or to find the images and categories
where coders disagree.

Kress & van Leeuwen give no reliability procedure or figures: this module is
a methodological addition, not part of *Reading Images*.

![The table of agreement by field for SemioVis and two analysts.](img/14-reliability-table.png)

## A worked example {#reliability-workflow}

Analyst A and analyst B want to code a corpus of 40 advertisements
independently and report their agreement.

1. **A analyses.** A adds the images (see [Your first
   analysis](#first-analysis)) and waits for the analyses to finish.
2. **A saves a copy for B.** In **Corpus**, A clicks **Save project** before
   reviewing anything (see [Projects](#projects)). A project file carries the
   review, so a copy saved after A's review would show B what A chose.
3. **B reviews independently.** B opens that file with **Open project** in
   an empty session, reviews every label with **Confirm** or **Change…**
   (see [Confirming and changing a label](#confirm-change)), and saves their
   own project file. Opening a project adopts its analysis settings, so B
   works with the same edition, grid, saliency method, coding orientation
   and reading direction. Meanwhile A reviews the same images in the
   session.
4. **A adds B's file.** In **Reliability**, A keeps **SemioVis, automatic
   labels** and the session row ticked, types a name for the session's coder
   (by default *This session*), and clicks **Add a coder's project file** to
   choose B's file. The coder takes the file's name, which can be edited.
5. **A reads the table** (below), opens the fields with low agreement, and
   looks at the disagreeing images.

Project files added here are read for the comparison only: they are not
added to the session. Several files can be added at once, for three or more
coders; the cross next to a file removes it. If the session is empty, the
automatic labels are taken from the first file added.

> **Note.** For agreement between analysts, untick **SemioVis, automatic
> labels**. With it ticked, the table mixes the agreement of each analyst
> with the machine and between analysts; the per-pair detail keeps them
> apart.

### How images are matched {#reliability-matching}

An image is the same across coders when its file has the same content
(identical bytes); failing that, when it has the same file name, ignoring
case. Images coded by only one coder are left out, and a line says how many.

If the coders used different analysis settings (edition, saliency method,
grid, coding orientation, reading direction), a warning lists them: their
automatic labels may differ for that reason alone.

## Which labels count {#reliability-fields}

The table has one row per field:

| Field | Level | Who codes it |
|---|---|---|
| Representational structure | nominal | SemioVis and analysts |
| Contact (majority gaze) | nominal | SemioVis and analysts |
| Social distance | ordinal | SemioVis and analysts |
| Vertical angle | ordinal | SemioVis and analysts |
| Horizontal angle | nominal | SemioVis and analysts |
| Composition | nominal | SemioVis and analysts |
| Reading path | nominal | SemioVis and analysts |
| Production technology | nominal | SemioVis and analysts |
| Surface | nominal | analysts only |
| Text and picture: Ideal–Real | nominal | SemioVis and analysts |
| Text and picture: Given–New | nominal | SemioVis and analysts |
| Text and picture: framing | nominal | SemioVis and analysts |
| Most salient: text or picture | nominal | SemioVis and analysts |
| Image–text status | nominal | analysts only |
| Image–text relation | nominal | analysts only |
| Anchorage or relay | nominal | analysts only |
| Gaze, per face | nominal | SemioVis and analysts |

The unit is the image, except for **Gaze, per face**, where it is each face.
Faces are matched across coders by the overlap of their boxes; a face with
no match counts as missing. The overlap required is a SemioVis choice.

Values are the stored codes (for example *narrative:transactional*), the
same in both editions, so coders who used different editions can still be
compared on the same categories.

Some fields are missing for some images: the four text-and-picture labels
need text in the image. An image where no face was found is coded *offer*,
as in the corpus CSV: no one looks at the viewer (2nd ed. p. 119; 3rd ed.
p. 118). Since there is no gaze to review, that contact counts only when
**Also count labels the analyst did not review** is ticked.

**Reviewed labels only.** By default an analyst's label counts only if they
confirmed or changed it: a field left untouched is not a judgement, and
counting it would inflate the agreement with SemioVis. Contact counts as
reviewed when the gaze of every face was. Tick **Also count labels the
analyst did not review** to include untouched fields, which then equal the
automatic label. The line under the box states which rule is in force.

## Reading the table {#reliability-table}

The table **Agreement by field** has these columns:

- **Field**, marked *ordinal* for social distance and vertical angle.
- **Images**: the number of images (or faces) coded by at least two coders.
- **Agreement**: the share of agreeing pairs of codes within images, over all
  such pairs.
- **Krippendorff's α (95% CI)**: alpha, with a 95% interval in brackets when
  one can be computed.
- **Cohen's κ**: kappa for two coders; with more, the column reads *(mean of
  pairs)*.
- **Reading of α**: *Reliable (α ≥ 0.800)*, *Tentative conclusions only
  (0.667–0.800)*, or *Not reliable (α < 0.667)*.

*n/d* means not defined: fewer than two coded images, or a single label used
by everyone.

How the statistics are computed:

- **Krippendorff's α** works with any number of coders and missing codes. It
  is nominal for nominal fields and ordinal for the two ordinal ones.
- **The interval** resamples the images 1,000 times with a fixed seed, so it
  is the same every time you open the view. It is not given below five
  images, or when α cannot be computed in too many resamples.
- **Cohen's κ** is computed for each pair of coders over the images both
  coded; for ordinal fields it uses quadratic weights.

The readings are conventions, not rules: Krippendorff's for α and Landis &
Koch's bands for κ (*Slight*, *Fair*, *Moderate*, *Substantial*, *Almost
perfect*; *Poor* below zero).

### Field detail {#reliability-detail}

Click a row to open its detail:

- **Pair of coders**: images, agreement and κ for each pair, with the Landis
  & Koch reading. Click a pair to select it.
- **Cross-tabulation**: the selected pair's codes, first coder in rows,
  second in columns, only for the categories either used. The diagonal holds
  the agreements.
- **Disagreements**: every image (or face) where the codes differ, with each
  coder's value; the first 60 are listed. Click one to open the image in
  **Analyse**. Images from a project file that are not in the session cannot
  be opened.

![The detail of one field: agreement for each pair of coders and the cross-tabulation.](img/14-reliability-detail.png)

### High agreement, low α {#reliability-paradox}

When nearly every image gets the same label (say, *offer* on 38 of 40
images), α and κ can be low even though the coders agree on almost every
image. Both statistics correct for the agreement expected by chance, and
with so little variation chance agreement is already high: a single
disagreement then weighs a lot. Report the percentage agreement and the
distribution of the labels alongside α, and consider whether the field
discriminates at all in your corpus.

## Exports {#reliability-exports}

Three buttons above the table save the results to your Downloads folder:

- **Results CSV**: one row per field, with the columns `field`, `level`,
  `units`, `coders`, `agreement`, `alpha`, `alpha_low`, `alpha_high`,
  `kappa_mean` and `pairs` (κ and number of images for each pair).
- **Codings CSV**: one row per image, field and coder, with the columns
  `unit`, `filename`, `face`, `field`, `coder` and `value`. Use it to
  recompute the statistics in R or Python, for example with the `irr`
  package.
- **JSON**: both, with the list of coders and whether unreviewed labels were
  included.

## Citing the statistics {#reliability-citing}

State the coders, the number of images, whether unreviewed labels were
counted, the edition and analysis settings, and for each field the
agreement, α with its interval and, if you wish, κ. References:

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

The bootstrap interval follows Zapf et al. (2016). Validation against
published examples and the `irr` package is described in [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
*Reliability*.
