# Troubleshooting and questions {#troubleshooting}

Most problems leave a trace in the log file `backend.log`. Its folder is
shown on the error screen when SemioVis cannot start, and is listed in
[Where SemioVis keeps its files](#data-locations): on macOS
`~/Library/Logs/com.semiovis.desktop`, on Windows
`%LOCALAPPDATA%\com.semiovis.desktop\logs`. Attach it when you report a
problem.

## Installing and starting {#trouble-start}

### macOS says SemioVis "is damaged" or "cannot be opened" {#macos-says-semiovis-is-damaged-or-cannot-be-opened}

The app is not code-signed, and macOS blocks unsigned apps that come from
the internet. Remove the quarantine flag: double-click **Install
SemioVis.command** in the disk image, or open Terminal and run
`xattr -cr /Applications/SemioVis.app`. Do this after every update. See
[macOS](#install-macos).

### The Install SemioVis.command script says the app was not found {#the-install-semioviscommand-script-says-the-app-was-not-found}

The script looks for `/Applications/SemioVis.app`. Drag SemioVis from the
disk image to the Applications folder first, then run the script again. If
you keep the app elsewhere, run `xattr -cr` on that path in Terminal.

### Windows shows "Windows protected your PC" {#windows-shows-windows-protected-your-pc}

This is SmartScreen warning about an installer from an unknown publisher.
Click **More info**, then **Run anyway**.

### SemioVis stays on "Starting SemioVis" for a long time {#semiovis-stays-on-starting-semiovis-for-a-long-time}

The first launch after installing or updating is slower than the following
ones. After 20 seconds the message changes to *The first launch takes longer while
the engine initialises…*. Wait: later launches take a few seconds.

### SemioVis shows "SemioVis could not start" {#semiovis-shows-semiovis-could-not-start}

The analysis engine did not answer within 90 seconds, or could not be
launched. The screen gives the reason and the log folder. Quit SemioVis and
open it again. If it fails again, look at the end of `backend.log` in the log
folder. On macOS, check that you removed the quarantine flag (see above):
the engine is a separate program inside the app and is blocked in the same
way.

## Adding images {#trouble-images}

### An image is refused {#an-image-is-refused}

The message next to the filmstrip gives the reason:

- *not an image*, *The file is not a readable image*, or *Unsupported image
  format*: SemioVis reads JPEG, PNG, WebP, TIFF and BMP. Formats such as
  HEIC (iPhone photos), GIF, SVG or PDF must be converted first, for example
  to JPEG.
- *File too large (max 50 MB)* or *Image too large (max 100 megapixels)*:
  reduce the image before adding it. The analysis uses at most 1600 pixels on
  the longer side anyway.

### I added a folder and some files are missing {#i-added-a-folder-and-some-files-are-missing}

Only image files are added from a folder, subfolders included; the message
says how many other files were skipped. Image files in a format SemioVis
cannot read, such as HEIC, are refused one by one with a reason (see
above).

## Analyses {#trouble-analyses}

### The first analysis after starting takes a long time {#the-first-analysis-after-starting-takes-a-long-time}

The window opens before the vision models have finished loading. Analyses
started in that time wait for the models and then run on their own; the
Inspector shows *Analysing … meaning…* meanwhile. Later analyses take a few
seconds each.

### An analysis failed {#an-analysis-failed}

The Inspector shows **The analysis failed** with the reason, and a red dot
appears on the tab and on the thumbnail. Click **Try again**. Two common
reasons:

- *The analysis took too long and was stopped.*: a request is stopped after
  two minutes. This can happen on a slow computer while many images are
  being analysed; try again when the queue is shorter.
- *The analysis engine is not answering.*: the engine has stopped. Save your
  work with **Save project** if you can, then restart SemioVis.

### Results show "Settings changed since this analysis" {#results-show-settings-changed-since-this-analysis}

You changed a setting that the result depends on (edition, reading
direction, coding orientation, grid or saliency method), or opened a project
that changed them. The old result stays on screen until it is computed
again. Click **Update** in the Inspector, or open the image from the
filmstrip or the Corpus table: outdated results of an image are updated when
you open it. Your confirmations and changes are kept. See [Analysis
settings](#settings-analysis).

### A participant, a face or a vector was missed {#a-participant-a-face-or-a-vector-was-missed}

Detection is automatic and can miss small, partly hidden or unusual
participants. On the Representational tab, draw the missing participant or
vector with the editor; the structure is recomputed from your drawing. A
missed face cannot be drawn: set the **Contact** through the faces that were
found, and record the difference in your notes. See [The editor](#editor).

### The gaze label is wrong although the person clearly looks at me {#the-gaze-label-is-wrong-although-the-person-clearly-looks-at-me}

Gaze is estimated from the pose of the head, not from the eyes. A head
turned aside with the eyes on the camera reads as *offer*. Change the
**Gaze** of that face. See [Interactive meaning](#interactive).

### A photograph of a painting is labelled "recording" {#a-photograph-of-a-painting-is-labelled-recording}

As a file, a reproduced painting is a photograph or a scan. Change the
**Production technology** to *Hand*. See [Materiality](#materiality).

### The Materiality or Text tab asks me to run the analysis again {#the-materiality-or-text-tab-asks-me-to-run-the-analysis-again}

The result was computed by an older version of SemioVis, or comes from an
older project file, that did not measure materiality or verbal text. Run
the compositional analysis again: **Regenerate** on the Compositional tab's
Interpretation card does so as long as you have not changed a compositional
label (otherwise it only rewrites the text).

### I chose Learned saliency but nothing changed {#i-chose-learned-saliency-but-nothing-changed}

The learned saliency model (UNISAL) is optional. When it is not part of your
installation, SemioVis uses spectral residual instead, and the
**Compositional** tab says so under **Information value by zone**. **Models**
lists *Learned saliency (optional)* with a grey dot when it is not loaded.

## Verbal text {#trouble-text}

### The Text tab says no text was found, but there is text {#the-text-tab-says-no-text-was-found-but-there-is-text}

The text reader handles printed Latin script best. Handwriting, curved,
stylised or decorative lettering and very small type are often missed or
misread, and a few isolated characters are not counted as text. The four
placement labels need text to work on, so they are not offered for that
image; you can still note the text in **Context for the interpreter**. See
[Text and image](#text).

### The text that was read contains errors {#the-text-that-was-read-contains-errors}

The text is shown for reference only; it cannot be edited. Lines read with
low confidence are greyed out. Check and correct the labels (**Ideal–Real**,
**Given–New**, **Framing between text and picture**, **Most salient
element**), not the text.

### The Text tab says the text reader is not installed {#the-text-tab-says-the-text-reader-is-not-installed}

The OCR model ships with the app. If it is missing, the installation is
incomplete: reinstall SemioVis. **Models** shows whether *Verbal text (OCR)*
is loaded.

### There is no Suggest button for the image–text relation {#there-is-no-suggest-button-for-the-imagetext-relation}

**Suggest** needs a language model: the local model running, or a cloud key
in **Settings**, and an engine other than **Rules only**. Without one the
card says *To get a suggestion, install the local model (Models) or add a
cloud key (Settings).* You can always code the relation by hand.

## Interpretation text {#trouble-interpretation}

### The interpretation reads like a list of labels {#the-interpretation-reads-like-a-list-of-labels}

It was written from rules. That happens when no language model is
available, or when the chosen engine did not answer: SemioVis then falls
back to rules so that there is always a text. Check:

- the header's status button: **No local model** means the local model is
  not installed or not running. Download it in **Models**;
- the **Engine** in **Settings**, and that the key for a cloud engine is
  entered and valid;
- your internet connection, for a cloud engine.

Then click **Regenerate**. A failed call to a cloud provider is recorded in
`backend.log`.

### The note says the chosen engine did not answer {#the-note-says-the-chosen-engine-did-not-answer}

The text was written from rules because the language model you chose did not
answer. Check the points above, then click **Regenerate**.

### The text was not rewritten after I changed a label {#the-text-was-not-rewritten-after-i-changed-a-label}

Changes to **Production technology**, **Surface** and the image–text
relation never rewrite the text: they are not part of it. For other labels,
if the card says *Could not rewrite the text after your changes.*, click
**Regenerate**. See [The interpretation follows your
changes](#rewrite).

### The local model download stopped or failed {#the-local-model-download-stopped-or-failed}

The download needs an internet connection and 2–4 GB of free disk space.
The error is shown in **Models**; click **Download** again. **Cancel**
stops a download in progress. See [Models](#models).

## Sessions and files {#trouble-files}

### I quit SemioVis and my images are gone {#i-quit-semiovis-and-my-images-are-gone}

The session is not kept when you quit. Only project files keep images,
results and review: save one with **Save project** in the Corpus view before
closing. See [Projects and second coders](#projects).

### Opening a project did not bring back my review of an image {#opening-a-project-did-not-bring-back-my-review-of-an-image}

An image that is already in the session is not added again, so the session's
version is kept, with its current review. The message under **Open project**
lists such images. To get the project's version, remove the image from the
filmstrip and open the project again.

### My settings changed after opening a project {#my-settings-changed-after-opening-a-project}

A project brings its analysis settings with it, so that its results stay
current. The message under **Open project** lists the settings taken from
it. Change them back in **Settings** if needed.

### Where are my reports and exports? {#where-are-my-reports-and-exports}

In your Downloads folder. Reports are named after the image
(`<image>_semiovis.pdf`, `.docx` or `.html`), exports after their content
and the date (`semiovis_corpus_<date>.csv`). See [Exports](#exports) and
[Reports](#reports).

### Does SemioVis send my images anywhere? {#does-semiovis-send-my-images-anywhere}

No, unless you use a cloud engine. All image analysis runs on your
computer. With a cloud engine, the image, its measured features and your
context are sent to that provider to write the interpretation text or
suggest the image–text relation. See [Privacy](#privacy).
