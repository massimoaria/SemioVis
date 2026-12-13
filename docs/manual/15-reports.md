# Reports {#reports}

The **Report** view turns the analysis of one image into a document you can
read, print, edit or put online. It reports the selected image: choose it in
the filmstrip of **Analyse** first. The **Export report** button at the top
right of the window opens the same view. For data on the whole corpus, use
the exports of the **Corpus** view instead (see [Exports](#exports)).

![The Report view with the PDF format selected and the review summary.](img/15-report-view.png)

## Making a report {#reports-making}

1. Select the image in **Analyse** and finish your review.
2. Open **Report**. The card **Included** lists **Representational**,
   **Interactive** and **Compositional**, each *ready* or *not analysed*, and
   summarises your review: how many labels you changed and confirmed, and
   what you edited among participants and vectors.
3. Choose a **Format**: **PDF** (*To read and print*), **Word** (*To edit
   and quote*) or **HTML** (*One self-contained page*).
4. Click **Save report**. The file is saved to your Downloads folder as the
   image's name followed by `_semiovis` and the extension, for example
   `poster_semiovis.pdf`.

A metafunction that has not been analysed is left out of the report. The
button is disabled until at least one is ready.

The report uses the edition selected in Settings for its terms (modality or
validity, polarized or oppositional) and for its reference to *Reading
Images*.

## Formats {#reports-formats}

- **PDF**: A4, with a title page, numbered sections, tables and figures. Use
  it to read, print or archive.
- **Word** (`.docx`): the same content as editable text, with real headings
  and tables, to quote from or rework in a paper.
- **HTML**: one file with the figures embedded, which opens in any browser
  and can be put online as it is.

## Sections {#reports-sections}

The three formats share the same structure:

1. **Title page** (a header in HTML): the image identifier, the date and
   time of generation (UTC) and a thumbnail.
2. **Image metadata**: identifier, width, height, format and the thumbnail.
3. **Representational analysis**: structure type and subtype, number of
   vectors, dominant direction, the participants with their roles, the
   figure, and the interpretation text.
4. **Interactive analysis**: contact, social distance, vertical and
   horizontal angle, the modality (or validity) score and coding
   orientation, a table of the faces, the profile of the eight markers, the
   figures, and the interpretation.
5. **Compositional analysis**: composition type, subtype or axes, triptych,
   dominant structure, a table of the zones, the colour palette, framing
   (connection and disconnection scores and their counts), the reading path,
   the figures, and the interpretation.
6. **Colour and materiality**: the distinctive features of colour as a table
   (each value with its two poles; luminosity in the 3rd edition only), a
   strip of the dominant colours, and the production technology with its
   cues and the surface.
7. **Verbal text and image**, when the image has text or you coded the
   relation: the text found (quoted, shortened if long), the four
   composition labels, and the image–text relation with a note that it
   follows Martinec & Salway (2005) and Barthes, not *Reading Images*.
8. **Analyst review** (see below).
9. **References**: *Reading Images* in the selected edition, Martinec &
   Salway (2005) when the image–text relation was coded, and SemioVis.

## Figures {#reports-figures}

The report draws its own figures; it does not depend on which layers are on
in the workspace.

- **Representational overlay**: participants with their roles, and the
  process vectors.
- **Interactive overlay**: the faces, demand in blue and offer in grey.
- **Compositional overlay**: the semiotic grid with the zone labels and the
  reading path, numbered from the most salient point.
- **Verbal text overlay**: the text blocks, numbered in reading order.
- **Interactive diagram**: the options of each interactive system, with this
  image's choice filled.
- **Composition diagram**: the dimensions of visual space, with this image's
  structure filled.
- **Colour strip**: the dominant colours in proportion.

The two diagrams are SemioVis's own drawings after Ch. 4 and Ch. 6, not
reproductions of the book's figures, and their captions say so. If the image
file is no longer available, the overlays are left out and only the diagrams
and the colour strip remain.

## How your review appears {#reports-review}

The report shows the coding after your review. Every label you changed
replaces the automatic one in its section, and the interpretation is the
text rewritten after your changes, if there was one.

The section **Analyst review** then lists, in a table with the columns
*Label*, *Value* and *Status*:

- each label you changed, with its new value, marked *changed by the
  analyst*;
- each label you confirmed, marked *confirmed by the analyst*;
- your edits of the representation, as one line under *Participants and
  vectors* (for example "1 participant added, 1 vector drawn");
- the per-face gaze, as *Gaze, face 1*, *Gaze, face 2* and so on.

A note explains that labels not listed were neither changed nor confirmed.
The section is omitted when you reviewed nothing.

Some sections also say who set a label in the text itself:

- the production technology is *set by the analyst* or *suggested from the
  file* with its confidence;
- each text-and-picture label is *set by the analyst*, *confirmed by the
  analyst* or *automatic*;
- the image–text relation ends with *Coded by the analyst* or, if you
  accepted a model's suggestion, *Suggested by* the model *and accepted by
  the analyst*.

> **Note.** The report records whether a label was set by you or by
> SemioVis, but not the automatic value you replaced. To keep both, save the
> project, which stores the automatic results and your review separately
> (see [Projects](#projects)), or export the **Codings CSV** of the
> Reliability view with SemioVis as one of the coders (see
> [Reliability](#reliability-exports)).

## Typical problems {#reports-problems}

- **A section is missing.** Its metafunction was not analysed, or the
  analysis failed. Run it from the inspector and save the report again.
- **The terms are from the other edition.** The report follows the edition
  in Settings at the moment you save it. Change the edition, update the
  results, and save again.
- **The interpretation does not match a changed label.** The text is
  rewritten after each change; if the rewrite failed, the inspector shows
  *Could not rewrite the text after your changes*. Click **Regenerate** in
  the **Interpretation** card before saving the report.
