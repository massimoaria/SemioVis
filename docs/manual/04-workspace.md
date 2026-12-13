# The workspace {#workspace}

The SemioVis window has three fixed parts: the **header** across the top, the
**rail** down the left edge, and the main area, which shows the view chosen
in the rail. Most of the work happens in the **Analyse** view, which is
divided into three columns: **Layers** on the left, the image in the centre
with the filmstrip beneath it, and the **Inspector** on the right.

![The Analyse view with an image loaded: header, rail, Layers panel, image with overlays, filmstrip and Inspector.](img/04-workspace.png)

## The header {#header}

From left to right, the header shows:

- the SemioVis name and the file name of the image on screen;
- six tabs, **Representational**, **Interactive**, **Compositional**,
  **Colour**, **Materiality** and **Text**, which choose what the
  [Inspector](#inspector) shows. Clicking a tab from another view brings you
  back to **Analyse**. A spinning icon on a tab means its analysis is running;
  a red dot means it failed. Colour, Materiality and Text are computed by the
  compositional analysis, so they share its state;
- a status button for the interpretation engine. It reads **No local
  model**, **Starting local model**, **Downloading model** with a percentage,
  **Local model ready**, or **Rule-based text** when you have chosen rules
  only in Settings. Click it to open the **Models** view;
- **Export report**, which opens the **Report** view for the image on screen
  (see [Reports](#reports)).

## The rail {#rail}

The rail holds one icon per view. Point at an icon to see its name.

| Icon | Opens |
|---|---|
| **Analyse** | the image, its overlays and the Inspector (this chapter) |
| **Corpus** | all the images of the session in one table, with filters, comparison and exports ([Working with a corpus](#corpus)) |
| **Reliability** | agreement between coders ([Reliability](#reliability)) |
| **Report** | the report for the image on screen ([Reports](#reports)) |
| **Models** | the local language model and the status of the vision models ([Models](#models)) |
| **Guide** | this manual, with its contents and a search field ([Help inside the app](#help)) |
| **Settings** (at the bottom) | the Settings dialog ([Settings](#settings)) |

**Settings** is a dialog over the current view, not a separate view.

## Layers {#layers}

The **Layers** panel turns the overlays drawn on the image on and off. Each
layer has a checkbox and a small square in the colour of its metafunction.
Layers only change what you see on screen and in the **PNG** export; they do
not change the analysis.

| Layer | Metafunction | On at start | What it draws |
|---|---|---|---|
| **Participants** | representational | yes | a box around each participant, labelled with its name and roles |
| **Process vectors** | representational | yes | the vectors that realise a process: actions, eyelines, lines joining participants |
| **Diagonal lines** | representational | no | the other strong lines found in the image, which link no participants |
| **Faces & gaze** | interactive | yes | a box around each face, labelled *Demand* or *Offer* with the head's turn in degrees, and an arrow for the direction of the head |
| **Vanishing point** | interactive | no | a cross-hair at the vanishing point, when it lies inside the image |
| **Semiotic grid** | compositional | yes | the 3 × 3 or 2 × 2 grid, with the label of each zone (for example *Centre*, *Given*, *Ideal*) |
| **Reading path** | compositional | yes | the salient points, numbered from the most salient |
| **Frame lines** | compositional | no | the lines that divide the image into separate regions |
| **Saliency heatmap** | compositional | no | the saliency map as a colour overlay |
| **Verbal text** | compositional | yes | a dashed outline around each block of text read in the image |

The **Heatmap opacity** slider under the list sets how strongly the saliency
heatmap covers the image (60% at start).

When the Representational, Interactive or Compositional tab is selected, the
overlays of the other two metafunctions are dimmed, so that the one you are
reading stands out.

## The image {#stage}

The centre column shows the image at full resolution with the overlays on
top.

- **Zoom**: scroll over the image to zoom in, up to 800%. The zoom level
  appears at the bottom right with the hint *double-click to fit*.
- **Pan**: when zoomed in, drag the image to move it.
- **Fit**: double-click the image to return to the whole view.
- **Highlight**: pointing at a participant, vector, face or zone in the
  Inspector highlights it on the image.
- **PNG** (top right) saves the image at its full size with the overlays
  that are visible at that moment, as `<image name>_semiovis.png`. Turn
  layers on or off first to choose what the picture shows.

When the Representational tab is selected, a toolbar at the top left offers
**Look**, **Participant**, **Action** and **Eyeline**. **Look** is the normal
mode; the other three draw on the image to correct the representational
reading. See [The editor](#editor).

You can drop image files anywhere on the Analyse view to add them to the
session: the message *Drop to add images* confirms the drop target.

## The filmstrip {#filmstrip}

Below the image, the filmstrip shows a thumbnail of every image in the
session, in the order they were added.

- Click a thumbnail to open that image. Any analysis it is missing, or whose
  settings have changed since it ran, starts at once.
- A spinning icon on a thumbnail means an analysis is running; a red
  warning icon means one failed. Open the image to see the error and **Try
  again**.
- Point at a thumbnail and click the small cross at its corner to remove the
  image from the session. Its running analyses are cancelled. There is no
  undo.
- The **+** button (**Add images**) adds files; the folder button next to it
  (**Add a folder of images**) adds every image in a folder. See
  [Adding many images](#adding-images).

Upload problems (a file that is not an image, a file over 50 MB) are listed
next to the buttons; click the cross to dismiss them.

## Analysis settings {#analysis-settings}

The **Analysis settings** block in the Layers panel shows the settings that
the current results depend on:

- **Reading**: *Left → right* or *Right → left*;
- **Coding**: the coding orientation (Naturalistic, Sensory, Technological,
  Abstract);
- **Grid**: 3 × 3 or 2 × 2;
- **Saliency**: the saliency method (Spectral residual, Itti–Koch or
  Learned (UNISAL)).

**Change…** opens the Settings dialog. The edition of the book is not listed
here; it is in the same dialog. What each setting does is described in
[Settings](#settings).

## Context for the interpreter {#context}

Once an image is open, the Layers panel ends with a text box, **Context for
the interpreter**. Write in it what the picture alone cannot tell: where the
image was published, who made it, for whom, when. For example: *Front page
of a national daily, March 2020, during the first lockdown.*

- The context is passed to the interpretation engine with the measured
  features, so the text can place the image in its setting. It does not
  change any label.
- It is sent with every new analysis and every rewritten text. To apply it
  to texts already written, click **Regenerate** on their **Interpretation**
  cards.
- It is kept in project files and in the `context` column of the CSV
  export.
- If you use a cloud engine, the context is sent to the provider with the
  image.

## Help inside the app {#help}

This manual is part of the application. There are three ways in:

- the **?** button beside the title of each Inspector tab, of the
  **Layers** panel, of the editing toolbar and of each view (**Corpus**,
  **Reliability**, **Report**, **Models**, **Settings**) opens the manual in
  a panel on the right, at the section about that part of the screen;
- **F1**, or **Cmd+?** on macOS and **Ctrl+?** on Windows, does the same for
  wherever you are: the tab on screen in **Analyse**, the view, or the
  Settings dialog when it is open;
- the **Guide** view in the rail shows the whole manual with its contents
  and a search field.

In the help panel, links to other sections open them in the panel, and the
arrow at the top goes back. **Open the manual** shows the same section in
the **Guide** view; **Esc** closes the panel. A PDF of the manual is
attached to each release on the project's GitHub page; the **Guide** view
links to it.

![The help panel opened from the **?** button of the Text tab.](img/04-help.png)

## The Inspector {#inspector}

The Inspector, on the right, shows the results for the tab selected in the
header. Its first line names the tab and the chapters of the book it draws
on, for example *Representational · Ch. 2–3*.

| Tab | Chapters | Main contents |
|---|---|---|
| **Representational** | 2–3 | Structure, Participants, Vectors, Interpretation |
| **Interactive** | 4–5 | Contact, Faces and their Gaze, Social distance, Vertical and Horizontal angle, Validity (Modality) with the Coding orientation, Interpretation |
| **Compositional** | 6 | Composition, Information value by zone, Reading path, Framing, Interpretation |
| **Colour** | 5–7 | Dominant colours, Distinctive features of colour, Temperature by zone |
| **Materiality** | 7 | Production technology, What the file shows, Surface |
| **Text** | 6 | Text in the composition, its four placement labels, Image–text relation |

The first three tabs also end with an **Across metafunctions** card: one line
each for structure, contact, distance, angle, composition and reading path,
after your review. Click a line to go to its tab.

### Progress, errors and outdated results {#run-states}

The top of the Inspector reports the state of the analysis behind the tab:

- *Analysing … meaning…* with **Cancel** while it runs for the first time;
  *Updating…* with **Cancel** when it runs again over an earlier result.
- *Waiting…* with an **Analyse** button when the analysis has not been
  started, for example after you cancelled it.
- **The analysis failed**, the reason, and **Try again**.
- *Settings changed since this analysis.* with an **Update** button when the
  result was computed with different settings or another edition. The old
  result stays on screen until you update it.

Your confirmations and changes are kept when an analysis runs again: they
are applied to the new result, and its text is rewritten to match. See
[Reviewing and correcting labels](#review).

### The Interpretation card {#inspector-interpretation}

The **Interpretation** card shows the text for the metafunction. A line
under the text says which engine wrote it: the local model, rules, a cloud
provider, or *the best engine available* when the engine is set to choose by
itself. After you change a label the card shows *Rewritten after your
changes.* **Regenerate** writes the text again: it rewrites it from your
corrected labels if you have changed any, otherwise it runs the analysis
again. See [The Interpretation card](#interpretation-card) in the chapter on
[Interpretation text](#interpretation).
