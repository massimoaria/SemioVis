# Projects and second coders {#projects}

SemioVis does not keep the session when you quit. To keep your work, or to
pass a corpus to another analyst, save it as a *project*: one file with the
extension `.semiovis.json`.

## What a project contains {#project-contents}

A project file holds, for every image in the session:

- the image itself, embedded in the file;
- the **Context for the interpreter**;
- the finished results of the three analyses (analyses still running, or
  failed, are not saved);
- your review: the labels you confirmed, the labels you changed, and your
  edits to participants and vectors;
- the interpretation texts rewritten after your changes.

It also records the analysis settings the results were computed with:
edition, saliency method, grid, coding orientation and reading direction.

A project file never contains API keys or the choice of interpretation
engine. Because the images are embedded, a project file is larger than the image
files it contains.

## Saving a project {#save-project}

1. Open **Corpus** in the rail.
2. Click **Save project**. The button is available as soon as the session
   has at least one image.
3. The file is saved to your Downloads folder as
   `semiovis_project_<date>.semiovis.json`. Rename it and move it where you
   keep your research data.

Save again whenever you want a new copy: each save writes a new file with the
whole session.

## Opening a project {#open-project}

1. Click **Open project**, on the start screen of **Analyse** or in the
   **Corpus** view.
2. Choose a `.semiovis.json` file.
3. SemioVis adds the project's images to the session, puts back their
   results, review and edits, and opens the first one in **Analyse**. Nothing
   is analysed again.

When the project was saved with different analysis settings, SemioVis adopts
the project's settings so that its results stay current, and says so in a
short message, for example *Analysis settings taken from the project:
edition: 2nd edition, grid: 2 × 2*. These become your settings for the rest of the session
and beyond: check them in **Settings** before analysing new images.

> **Note.** Opening a project adds to the session; it does not replace it.
> An image that is already in the session (the same file) is not added
> again: it stays as it is, with your current review, and the message lists
> it under *Already in this session, not added again*. To work on a project
> alone, open it right after starting SemioVis, or remove the other images
> from the filmstrip first.

If an image cannot be restored, its name and the reason appear under the
buttons; the other images are opened. A file that is not a project gives
*This is not a SemioVis project file*. A project saved by a newer version of
SemioVis gives *This project was saved by a newer SemioVis*: update the app
to open it.

## Giving a corpus to a second coder {#second-coder}

A project file is the way to share a corpus: the second coder needs only
SemioVis and the file, not the original images.

What the second coder sees depends on when you save. A project carries your
review, so a coder who opens a project you have already reviewed sees your
labels marked *Changed by you* and *Confirmed by you*, and their own coding
would no longer be independent. For a blind second coding:

1. Add the images and let all the analyses finish. **Analyse all** in the
   Corpus view runs any that are missing.
2. Before you review anything, click **Save project**. This file contains
   the automatic labels only. Give it to the second coder.
3. Review the labels in your own session, and save your project as a
   separate file.
4. The second coder opens the file you gave them, right after starting
   SemioVis, confirms or changes every label without seeing your review, and
   saves their own project.
5. Compare the codings in [Reliability](#reliability): with your reviewed
   project open, keep *SemioVis, automatic labels* and *This session*, and
   click **Add a coder's project file** to add the second coder's file.

Agree beforehand on the edition and the other analysis settings. They travel
with the project, and the Reliability view warns when the coders' settings
differ.

Ask the second coder to confirm the labels they agree with rather than
leaving them untouched. By default the reliability statistics count only the
labels a coder confirmed or changed: an untouched label is not a judgement.

> **Note.** A second coder can also start from the images themselves, without
> any project, and analyse them in their own session. The Reliability view
> matches images by their content, or by file name when the content differs.
