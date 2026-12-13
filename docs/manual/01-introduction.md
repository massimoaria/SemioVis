# Introduction {#introduction}

SemioVis is a desktop application for the social-semiotic analysis of
images. It follows the visual grammar of Gunther Kress and Theo van Leeuwen,
*Reading Images: The Grammar of Visual Design*, in its second (2006) and third
(2021) editions. For each image it proposes a coding: a set of labels, each
derived from a stated rule of the book, and a short interpretation text. You
then confirm or change every label, and export the result as a report or as a
data table.

The application is meant for researchers and students who code images by
hand and want a consistent, documented first pass, for single images as well
as for a corpus.

## What SemioVis analyses {#what-it-analyses}

The book describes three kinds of meaning that every image makes at once,
the *metafunctions*. SemioVis analyses each one separately and colours it
consistently throughout the application and the reports: amber for
representational, blue for interactive, violet for compositional.

- **Representational meaning** (chapters 2–3): who and what is shown, and
  what they do. SemioVis detects the participants, looks for the vectors that
  connect them (an arm, a gaze, a strong diagonal), and decides whether the
  structure is *narrative* (participants act or react) or *conceptual*
  (participants are shown as what they are: members of a class, parts of a
  whole, bearers of a symbol). See [Representational meaning](#representational).
- **Interactive meaning** (chapters 4–5): how the image addresses the viewer.
  Gaze at the viewer (demand) or its absence (offer), social distance from the
  framing of the body, vertical and horizontal angle, and modality, the degree
  to which the image claims to be real. See [Interactive meaning](#interactive).
- **Compositional meaning** (chapter 6): how the elements are arranged.
  Centred or polarized composition, information value of each zone, salience,
  framing, and the reading path. See [Compositional meaning](#compositional).

Three further analyses come with the compositional one:

- **Colour** (chapter 7): the palette and the distinctive features of colour
  (value, saturation, purity, modulation, differentiation, hue and, in the 3rd
  edition, luminosity). See [Colour](#colour).
- **Materiality** (chapter 7): a suggested production technology (hand,
  recording, synthesizing) and the surface, which you record. See
  [Materiality](#materiality).
- **Verbal text** (chapter 6): the writing read in the image and its place in
  the composition, and the relation between image and text, which you code.
  See [Text and image](#text).

## Two editions of the book {#editions}

You choose the edition in **Settings**; the 3rd edition (2021) is the
default. The edition sets the terms used in the interface, the
interpretation texts and the reports, the page references, and a few rules.
The differences that matter in practice:

| 2nd edition (2006) | 3rd edition (2021) |
|---|---|
| modality | validity |
| polarized composition | oppositional composition |
| verbal process | speech process |
| (no event process) | event process: a vector reaches a Goal but no Actor is shown (3rd ed. p. 60) |
| circular is a type of centred composition (2nd ed. p. 209) | circular is only a shape of the reading path (3rd ed. p. 215) |

Results computed under one edition are marked as outdated when you switch to
the other, because their text is written in the other edition's terms. See
[Edition](#edition).

## Automatic labels are a first coding {#first-coding}

Every label SemioVis produces is a proposal. The rules are taken from the
book, but the measurements behind them are approximations: gaze is estimated
from the pose of the head, not from the eyes; salience comes from a saliency
model, not from a viewer. Some categories are never set automatically:
mental, speech (verbal) and conversion processes, the surface of the image,
and the image–text relation. On the annotated test set that ships with the
source code, 81% of the automatic labels match an acceptable value (one
coder, 24 images).

Treat the automatic coding as a starting point. The application records
which labels you confirmed, which you changed and which you left untouched,
and the reports and exports keep that distinction visible. See
[Reviewing and correcting labels](#review).

## Privacy {#privacy}

All image analysis runs on your computer. No account, no internet
connection and no API key are needed. The images, the results and your
review stay on your machine.

Data leaves your computer only if you choose to:

- enter an API key for a cloud language model (Anthropic Claude, OpenAI,
  Google Gemini or Mistral) in **Settings**. The interpretation text, and the
  suggestion for the image–text relation, are then written by that provider,
  which receives the image, the measured features (or the text read in the
  image) and the context you wrote for it;
- download the optional local language model in **Models**, which requires
  an internet connection for the download only. The model then runs on your
  computer.

API keys are kept in the operating system's credential store (Keychain on
macOS, Credential Manager on Windows) and are never written to project files
or exports. See [Interpretation text](#interpretation).

## How to read this manual {#how-to-read}

- If you are new to SemioVis, read [Installing SemioVis](#install) and
  follow [A first analysis, step by step](#first-analysis). That chapter
  takes one image from loading to report in fifteen short steps.
- [The workspace](#workspace) describes every panel of the main screen.
- The chapters on [representational](#representational),
  [interactive](#interactive) and [compositional](#compositional) meaning,
  [colour](#colour), [materiality](#materiality) and [verbal text](#text)
  explain what each label means, how SemioVis computes it and where the book
  discusses it.
- [Reviewing and correcting labels](#review), [Working with a
  corpus](#corpus), [Projects and second coders](#projects) and
  [Reliability](#reliability) cover the coding workflow for a research
  project.
- [Reports](#reports), [Interpretation text](#interpretation),
  [Models](#models) and [Settings](#settings) are reference chapters.
- [Troubleshooting and questions](#troubleshooting) answers practical
  problems; the [Glossary](#glossary) defines the book's terms.
- Every rule, threshold and page reference is listed in the rules
  document, [*SemioVis and Reading Images: how each label is
  computed*](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md),
  for anyone who needs to cite or check them.

Inside the application, the **?** buttons and **F1** open this manual at
the section about the part of the screen you are using (see
[Help inside the app](#help)).

Names of buttons, tabs and fields appear in bold, exactly as the
application shows them. Page references are given for both editions, as
"2nd ed. p. X; 3rd ed. p. Y".
