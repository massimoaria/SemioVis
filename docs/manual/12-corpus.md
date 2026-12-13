# Working with a corpus {#corpus}

A *session* is the set of images you have added since SemioVis started. All
of them appear in the filmstrip and in the **Corpus** view, which lists them
in one table with their labels after your review, lets you filter and
compare them, and exports the coding as data for R, Python or a
spreadsheet.

## Adding many images {#adding-images}

There are three ways to add images:

- **Choose images** (on the start screen) or the **+** button in the
  filmstrip (**Add images**): select one or more files.
- **A whole folder** (on the start screen) or the folder button in the
  filmstrip (**Add a folder of images**): select a folder. Every image in it,
  subfolders included, is added in order of file name, with numbers sorted
  as numbers (`img2` before `img10`). Files that are not images are skipped and counted in a short
  message, for example *3 other files in the folder skipped*.
- Drag files onto the **Analyse** view.

Accepted formats are JPEG, PNG, WebP and TIFF (BMP is also read). The format
is recognised from the content of the file, not from its extension. A file
is refused if it is larger than 50 MB or 100 megapixels; the reason is shown
next to the filmstrip.

How the analyses start depends on how you added the images:

- Files chosen or dropped: the first new image opens and is analysed at
  once. The others are analysed when you open them, or all together with
  **Analyse all** in the Corpus view.
- A folder: the first image opens and every image of the folder is analysed
  in the background, two at a time.

> **Note.** For each image the analyses run on a copy reduced to at most 1600
> pixels on the longer side. The image on screen and the PNG export keep the
> original resolution.

## The corpus table {#corpus-table}

Open **Corpus** in the rail. The heading counts the images in the session
and how many are not fully analysed. The labels in the table include your
changes.

![The Corpus view with eight images, two of them ticked and compared side by side.](img/12-corpus.png)

### Columns {#corpus-columns}

| Column | Content |
|---|---|
| (checkbox) | tick to compare; see [Comparing two images](#compare) |
| **Image** | thumbnail and file name |
| **Structure** | narrative or conceptual, and the subtype |
| **Contact** | demand or offer |
| **Distance** | social distance of the main figure |
| **Angle** | vertical angle and horizontal angle |
| **Composition** | centred or polarized (oppositional in the 3rd edition), and the subtype or axes |
| **Reading path** | the shape of the reading path |
| **Review** | *Automatic*, *Confirmed* or *Changed by you*; *Analysing…* or *Error* while that is the state |

**Review** summarises the whole image: *Changed by you* if you changed at
least one label or edited the participants and vectors, *Confirmed* if you
confirmed labels without changing any, *Automatic* otherwise.

Click a row to open that image in **Analyse**.

### Filters {#corpus-filters}

Above the table, one list per facet filters the rows: **Structure**,
**Contact**, **Distance**, **Vertical angle**, **Composition**, **Reading
path** and **Review**. Each list offers only the values present in the
session, plus **All**. Filters combine: a row is shown only if it matches all
of them. **Clear filters** resets them.

The exports apply to the rows shown: with a filter set, **Export CSV** shows
the number of rows it will write, for example **Export CSV (7)**.

### Analyse all {#analyse-all}

**Analyse all** runs, two images at a time, every analysis that has not run
yet, has failed, or was computed with settings that have since changed. The
button is available while at least one image of the session is not fully
analysed.

> **Note.** When every image has all three results, **Analyse all** is
> greyed out even if some results are outdated after a change of settings.
> Outdated results are updated when you open the image: click its row, or
> its thumbnail in the filmstrip.

## Comparing two images {#compare}

1. Tick the checkboxes of two images in the table. If you tick a third, the
   first one you ticked is released.
2. A **Side by side** card opens above the table, with the two images and
   their labels in two columns. Its title counts the labels that differ, for
   example *Side by side · 4 of 10 labels differ*.
3. Labels that differ are in bold; labels the two images share are dimmed.
4. Close the card with the cross at its top right.

The comparison lists structure, number of participants, contact, social
distance, angle, validity (modality) with its score and coding orientation,
composition, reading path, a short description of the colour (for example
*Dark, saturated, warm*) and the production technology, all after your
review.

## Exports {#exports}

The Corpus view offers four exports of the images shown in the table:

| Button | File | One row per |
|---|---|---|
| **Export CSV** | `semiovis_corpus_<date>.csv` | image (48 columns) |
| **participants CSV** | `semiovis_participants_<date>.csv` | participant (11 columns) |
| **zones CSV** | `semiovis_zones_<date>.csv` | zone of the semiotic grid (14 columns) |
| **JSON** | `semiovis_corpus_<date>.json` | image, with every result |

The files are saved to your Downloads folder. The **PNG** button over the
image, in **Analyse**, saves the image on screen with its visible overlays
(see [The image](#stage)).

### How values are written {#csv-values}

- Values are machine-readable codes, not display labels: `non_transactional`,
  `given_new+ideal_real`, `eye_level`. The codes are the same whichever
  edition you use: the 3rd edition's *oppositional* is still written
  `polarized`, its *speech* process `verbal`, and the validity score is in
  `validity_score` in both editions. The `edition` field of the JSON export
  records the edition.
- Labels include your review: a changed label is exported with your value.
- An empty cell means the value is not available, for example because an
  analysis has not run or no face was found.
- Most scores and all coordinates are rounded to three decimals; the colour
  features are written unrounded. Coordinates are normalised to the range
  0–1, from the top left corner.
- Files are UTF-8, comma-separated, with a header row. A text cell that
  starts with `=`, `+`, `-` or `@` is prefixed with an apostrophe so that
  spreadsheets do not run it as a formula.

### Columns of the image CSV {#csv-image}

| Group | Column | Content |
|---|---|---|
| Image | `filename` | file name |
| | `width`, `height` | size in pixels |
| Representational | `structure_type` | `narrative` or `conceptual` |
| | `structure_subtype` | for example `transactional`, `reactional`, `event`, `analytical`, `symbolic` |
| | `participants` | number of participants |
| | `humans` | number of participants who are people |
| | `process_vectors` | number of vectors that realise a process |
| | `roles` | roles by participant, as `label: Actor+Goal; label: Phenomenon` |
| Interactive | `contact` | `demand` or `offer` |
| | `faces` | number of faces |
| | `demand_faces` | number of faces whose gaze is demand |
| | `social_distance` | `intimate`, `personal`, `social`, `public` or `very_public` |
| | `vertical_angle` | `high`, `eye_level` or `low` |
| | `power` | `viewer_power`, `equality` or `subject_power` |
| | `horizontal_angle` | `frontal` or `oblique` |
| | `involvement` | `high` or `low` |
| | `validity_score` | validity (modality) score |
| | `coding_orientation` | `naturalistic`, `sensory`, `technological` or `abstract` |
| Compositional | `composition_type` | `centred` or `polarized` |
| | `composition_subtype` | `centre_margin`, `triptych`, `circular`, or the polarized axes (`given_new`, `ideal_real`, `given_new+ideal_real`) |
| | `reading_path` | `linear_lr`, `linear_rl`, `linear_tb`, `z_pattern`, `circular`, `spiral` or `irregular` |
| | `framing_disconnection`, `framing_connection` | framing scores |
| Colour | `colour_value`, `colour_saturation`, `colour_purity`, `colour_modulation`, `colour_differentiation`, `colour_hue`, `colour_luminosity` | position of the image on each distinctive feature of colour, from 0 to 1; `colour_purity` and `colour_hue` can be empty (see [Colour](#colour)) |
| Materiality | `technology` | `hand`, `recording` or `synthesizing` |
| | `surface` | the surface you recorded, if any |
| Verbal text | `has_text` | 1 if text was found, 0 if not; empty if the text reader is not available |
| | `text_share` | share of the image covered by text |
| | `text_ideal_real`, `text_given_new`, `text_framing`, `text_salience` | the four placement labels of the text against the picture |
| | `text_status`, `text_logic`, `text_barthes` | the image–text relation you coded |
| | `text_suggested_by` | the model whose suggestion you accepted, if any |
| | `verbal_text` | the text read, blocks separated by ` / ` |
| Review | `review` | `automatic`, `confirmed` or `edited` |
| | `changed_fields` | identifiers of the fields you changed, separated by spaces (for example `rep.structure int.vertical`) |
| | `editor_changes` | summary of your edits to participants and vectors |
| | `context` | the text of **Context for the interpreter** |

### Columns of the participants CSV {#csv-participants}

| Column | Content |
|---|---|
| `filename` | file name of the image |
| `participant` | number of the participant in the image, from 1 |
| `label` | name of the participant |
| `kind` | `human`, `animal` or `object` |
| `roles` | roles, joined with `+` |
| `confidence` | detection confidence (1 for participants you drew) |
| `x1`, `y1`, `x2`, `y2` | the participant's box, normalised to 0–1 |
| `added_by_analyst` | 1 if you drew it, 0 otherwise |

### Columns of the zones CSV {#csv-zones}

| Column | Content |
|---|---|
| `filename` | file name of the image |
| `zone` | zone identifier, as row and column |
| `position` | position of the zone in the grid |
| `semiotic_label` | label of the zone (for example Given, New, Ideal, Real, Centre) |
| `mean_saliency` | mean saliency in the zone |
| `visual_weight` | visual weight |
| `information_value` | information-value score |
| `colour_temperature` | `warm`, `neutral` or `cool` |
| `tonal_contrast`, `colour_contrast` | contrast measures |
| `sharpness` | sharpness |
| `foreground_ratio` | share of the zone in the foreground, from the depth map |
| `objects` | number of objects in the zone |
| `human_figure` | 1 if a person is in the zone, 0 otherwise |

### The JSON export {#json-export}

The JSON file holds, for each image, its file name and size, the context,
the review state, the fields you changed (with your values), the fields you
confirmed, and the full representational, interactive and compositional
results after your review. Saliency maps are left out. Use it when you need
measurements the CSV files do not carry.

To reopen a corpus in SemioVis, use a project file instead: exports cannot
be opened again. See [Projects and second coders](#projects).
