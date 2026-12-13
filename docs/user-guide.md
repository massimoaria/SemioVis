# SemioVis user guide

SemioVis reads images with the visual grammar of Kress & van Leeuwen's
*Reading Images*. It proposes a coding of each image, which you confirm or
change, and exports the result as a report or as data. How each label is
computed is explained in [theory.md](theory.md).

## Install

Download the installer from the project's Releases page.

### macOS (Apple Silicon, macOS 14 or later)

1. Open `SemioVis_2.0.0_aarch64.dmg` and drag **SemioVis** to Applications.
2. The app is not signed with an Apple certificate, so macOS blocks it the
   first time. Double-click **Install SemioVis.command** in the DMG, which
   removes the quarantine flag. Or run, in Terminal:
   `xattr -cr /Applications/SemioVis.app`

### Windows (x64)

Run `SemioVis_2.0.0_x64-setup.exe`. Windows SmartScreen may warn that the
publisher is unknown: choose **More info → Run anyway**.

The first start takes a few seconds while the vision models load. Everything
runs on your computer: no account, no internet and no API key are needed.

## The workspace

The left rail switches between seven views: **Analyse**, **Corpus**,
**Reliability**, **Report**, **Models**, **Guide** and **Settings**.

**Analyse** has three columns:

- **Layers** (left): turn the overlays on the image on and off: participants
  and their roles, vectors, faces, grid and zone labels, reading path, frame
  lines, saliency heatmap, vanishing point, verbal text.
- **Image** (centre): the image with the overlays, and below it the filmstrip
  of all the images in the session. The **PNG** button saves the image with
  the visible overlays at full resolution.
- **Inspector** (right), with six tabs:
  - **Representational**: narrative or conceptual structure, processes, roles.
  - **Interactive**: contact, social distance, angles, modality/validity.
  - **Compositional**: composition type, information value, salience,
    framing, reading path.
  - **Colour**: palette and the distinctive features of colour.
  - **Materiality**: suggested production technology and surface.
  - **Text**: the verbal text read in the image and its place in the
    composition, and the image–text relation (see below).

Colours are fixed throughout the app and the reports: amber for
representational, blue for interactive, violet for compositional.

## Adding images

- Drag images onto the window, or use **Add images**. JPEG, PNG, WebP and TIFF
  are accepted.
- **A whole folder** adds every image in a folder, in name order (img2 before
  img10), skips other files, and analyses them all in the background.
- Each image is analysed as soon as it is added. An analysis can be cancelled;
  a failed one shows the error and a **Try again** button.
- A short **description** of the image (what it is, where it was published)
  helps the interpretation text and is kept in exports.

## Reviewing the coding

Every label in the inspector has two buttons:

- **Confirm**: you agree with the automatic label.
- **Change**: pick another value. The interpretation text is rewritten to
  match your choice.

The report and the exports mark which labels you set and which the machine
set, so a reader can see the difference.

**Editing the representation.** In the Representational tab you can draw
participant boxes, action vectors and eyelines on the image, rename or retype
participants, remove them, and assign roles by hand. The structure and roles
are recomputed from your drawing with the same rules as the automatic
analysis.

When a setting that affects the analysis changes (edition, saliency method,
grid, coding orientation, reading direction), results computed with the old
setting are marked as outdated; run them again from the inspector or with
**Analyse all**.

## Corpus

The Corpus view lists every image in the session with its reviewed labels.

- Filter by structure, contact, composition and other labels.
- **Analyse all** runs every missing or outdated analysis.
- Tick two images to **compare** them side by side: labels that differ are in
  bold.
- **Export**: one row per image (CSV), one row per participant (CSV), one row
  per zone (CSV), or everything as JSON. Codes follow the book's terms, ready
  for R, Python or a spreadsheet.

## Projects

**Save project** writes one `.semiovis.json` file with the images, all
results, your review, your edits and the rewritten texts. API keys are never
written to it. **Open project** brings it back without analysing again. The
images are added to the current session, and the project's analysis settings
are adopted so that its results stay current.

A project file is also the way to give a corpus to a second coder: they open
it, review the labels independently, and save their own copy.

## Text and image

The **Text** tab lists the text SemioVis read in the image (OCR, on this
computer), and the overlay **Verbal text** outlines each block. Four labels
place the text against the picture, as the book does with writing on a page:
Ideal–Real, Given–New (2nd edition), framing (segregated by a line, separated
by empty space, or integrated with the picture) and the most salient element.
Confirm or change each one as elsewhere.

The **image–text relation** is yours to code: status and logico-semantic
relation after Martinec & Salway (2005), and Barthes' anchorage or relay.
These are not part of *Reading Images*. If a local model or a cloud key is
available, **Suggest** proposes all three with a short reason; **Accept** sets
them, and the report notes which model suggested them. Change any of them by
hand and the note goes.

OCR reads printed Latin script best; handwriting, curved lettering and very
small type are often missed or misread. Correct the labels, not the text: the
text is shown for reference.

## Reliability

The Reliability view measures how far coders agree on the same images:
SemioVis against an analyst, or two or more analysts.

1. Analyse and review the corpus, then **Save project**.
2. Give the file to a second analyst. They open it, confirm or change every
   label without looking at your review, and save their own project.
3. In **Reliability**, keep *SemioVis, automatic labels* and *This session*,
   and **Add a coder's project file** for each other analyst. Files added here
   are only read for the comparison: they do not enter the session.

Images are matched by their content, or by file name when the content differs.
If the coders used different analysis settings (edition, grid, coding
orientation, reading direction) a warning says so.

By default only the labels an analyst **confirmed or changed** count: a field
left untouched is not a judgement, and counting it would inflate the agreement
with SemioVis. Tick *Also count labels the analyst did not review* to include
them.

For each field the table gives the number of images coded by at least two
coders, the share of agreeing pairs, **Krippendorff's α** with a 95% interval
and **Cohen's κ** (the mean over pairs when there are more than two coders).
Social distance and vertical angle are ordinal: they use ordinal α and
quadratic-weighted κ. Click a field for κ per pair, the cross-tabulation of two
coders and the list of disagreements; click a disagreement to open the image.

**Export**: the results (one row per field), the codings (one row per image,
field and coder, to recompute the statistics in R or Python) or both as JSON.
How the statistics are computed: [theory.md](theory.md#reliability-not-in-the-book).

## Reports

The **Report** view exports the selected image as:

- **PDF**, to read and print;
- **Word**, to edit and quote;
- **HTML**, a single self-contained page.

A report contains the image with the overlays of each metafunction, the
labels and their interpretation, two reference diagrams drawn by SemioVis
(the interactive choices and the dimensions of visual space) with this
image's position marked, the colour and materiality section, your review, and
the reference to the edition used.

## Interpretation text

Each analysis comes with a short text. SemioVis writes it with, in order:

1. **A local language model** (Qwen3.5, Apache-2.0) running on your computer,
   if you have downloaded it in **Models** (4B for 16 GB of memory or more, 2B
   otherwise). Nothing leaves your computer.
2. **A cloud model**, if you have entered your own key in Settings (Claude,
   OpenAI, Gemini or Mistral). The image and the measured features are sent
   to that provider.
3. **Rules**: a structured text built from the labels, always available.

You can force one engine in Settings. Keys are kept in the system's credential
store (Keychain on macOS, Credential Manager on Windows), not in a file.

## Settings

- **Edition of *Reading Images***: 3rd (2021, default) or 2nd (2006). Changes
  terms (validity, oppositional, speech), page references and a few rules.
- **Coding orientation**: naturalistic, sensory, technological or abstract;
  the modality/validity score is computed relative to it.
- **Reading direction**: left-to-right or right-to-left (swaps Given and New).
- **Saliency method**: spectral residual (default), Itti–Koch, or learned
  (UNISAL, if bundled).
- **Grid**: 3×3 or 2×2 zones.
- **Interpretation engine** and **API keys** (all optional).

## Limits to keep in mind

- Automatic labels are a first coding. Gaze is estimated from head pose, not
  from the eyes; composition from a saliency model, not from a reader.
- Mental, speech/verbal and conversion processes, and the surface of the
  image, are only set by you.
- A photograph of a painting is detected as a photograph: correct the
  production technology by hand.
- Accuracy on the annotated test set is 81% of fields (single coder).
- OCR misses handwriting and decorative lettering; the image–text relation is
  never set automatically.
