# Verbal text and image {#text}

Many images combine a picture with writing: posters, advertisements, covers,
infographics, memes. *Reading Images* treats writing as one of the elements
of a page, read with the same three systems as the rest of the composition:
information value, salience and framing (*Composition and the multimodal
text*, 2nd ed. pp. 177–178; 3rd ed. pp. 182–184). The **Text** tab applies
this to the writing SemioVis finds in the image, then lets you code the
relation between text and picture. The tab's heading reads **Text · Ch. 6**.

The tab is filled by the compositional analysis.

![The Text tab for a poster, with the Verbal text layer on and the image–text relation coded.](img/10-text-tab.png)

## Reading the text (OCR) {#text-ocr}

SemioVis reads the writing with an optical character recognition model,
PP-OCRv6 small, on your computer: nothing is sent online for this step. The
**Verbal text** layer outlines each block it found, numbered in reading
order (see [Layers](#layers)).

The card **Text in the composition** gives the share of the image covered by
text, the number of blocks, and the text of each block. Blocks read with low
confidence are shown in grey; hover a block to see its confidence.

SemioVis counts the image as having text only when there is enough of it: at
least 3 characters and a minimum share of the image (thresholds chosen by
SemioVis, see [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Verbal text and image*). Otherwise the tab
says **No verbal text found**, either because no writing was detected or
because only a few characters were read.

> **Note.** The text is shown for reference. You cannot correct it in the
> app: correct the labels instead. OCR reads clear printed text best;
> handwriting, curved or decorative lettering, text in perspective and very
> small type are often missed or misread.

## The four composition labels {#text-labels}

Each label has **Confirm** and **Change…** like the other tabs. SemioVis
compares the centre of the text with the centre of the picture, where the
picture's centre is the centre of the salience outside the text.

| Label | Options | Pages |
|---|---|---|
| **Ideal–Real** | **Picture Ideal (top), text Real (bottom)**; **Text Ideal (top), picture Real (bottom)**; **Neither above the other** | 2nd ed. pp. 186–187; 3rd ed. pp. 190–191 |
| **Given–New** | **Picture Given (left), text New (right)**; **Text Given (left), picture New (right)**; **Neither beside the other** | 2nd ed. p. 183 |
| **Framing between text and picture** | **Segregated: a line divides them**; **Separated: empty space between them**; **Integrated: text set over the picture** | 2nd ed. p. 178; 3rd ed. pp. 183, 204–208 |
| **Most salient element** | **The picture**; **The text** | 2nd ed. p. 205; 3rd ed. pp. 211–215 |

In outline:

- **Ideal–Real** and **Given–New**: when the two centres are far enough apart
  on the vertical (or horizontal) axis, the upper (or left) one is Ideal (or
  Given). Otherwise the answer is *neither*. The distance is SemioVis's
  choice.
- **Framing**: *segregated* when a long frame line runs between text and
  picture; otherwise *separated* when the ground around the text is plain;
  otherwise *integrated*, the text set over the picture. What counts as a
  long line and a plain ground is SemioVis's choice.
- **Most salient element**: *the text* when the strongest point of the
  saliency map falls on a text block, or when the text holds at least half
  of all salience; otherwise *the picture*.

The passage on picture and text as Given and New is in the 2nd edition only.
With the 3rd edition selected, the label still appears, with the reference
*(2nd ed. p. 183)*.

With **Reading direction** set to right to left, the Given–New label is
mirrored: Given is on the right.

> **Note.** With right-to-left reading the option labels still say "(left)"
> and "(right)" as for left-to-right reading. Read *Picture Given, text New*
> as "the picture is Given", whichever side that is.

## The image–text relation {#text-relation}

The card **Image–text relation** records how text and picture relate in
meaning. These categories are **not part of *Reading Images***, and no rule
in SemioVis sets them: you code them.

- **Status**, after Martinec & Salway (2005): whether text and picture are
  equal or one depends on the other. Options: **Equal · independent**,
  **Equal · complementary**, **Unequal · picture subordinate to text**,
  **Unequal · text subordinate to picture**.
- **Logico-semantic relation**, after Martinec & Salway (2005): how one
  develops the other. Options: **Elaboration · exposition**, **Elaboration
  · exemplification**, **Extension**, **Enhancement · time**, **Enhancement
  · place**, **Enhancement · reason or purpose**, **Projection · locution
  (speech)**, **Projection · idea (thought)**.
- **Barthes**: **Anchorage**, when the text fixes which of the picture's
  possible meanings is meant, or **Relay**, when text and picture each carry
  part of the message. These are Roland Barthes' terms, which the book
  discusses (2nd ed. p. 18; 3rd ed. pp. 20–21).

Each menu starts at **Not set**. The three fields do not enter any
interpretation text.

Reference: Martinec, R., & Salway, A. (2005). A system for image–text
relations in new (and old) media. *Visual Communication*, 4(3), 337–371.

### The Suggest button {#text-suggest}

If a language model is available, **Suggest** asks it to propose all three
values with a one-sentence reason. While it works the button reads **Asking
the model…**. The suggestion appears in a box headed *Suggested by …: check
it before accepting*:

1. Read the proposed status, relation and Barthes value and the reason.
2. Click **Accept** to set all three, or **Dismiss** to discard them.
3. After accepting, the card notes *Suggested by …, accepted by you*, and the
   report says which model suggested the labels.
4. If you then change any of the three by hand, the note is removed: the
   coding is yours.

The model must answer with values from the lists above; any other answer is
rejected with a message, and you can try again or code the relation
yourself.

**Suggest** uses the same engines, in the same order, as the interpretation
text (see [The engines](#engines)). Without the local model and without a
cloud key, or with the engine set to **Rules only (fast, no model)**, the
button is replaced by the line *To get a suggestion, install the local model
(Models) or add a cloud key (Settings).*

### What is sent when a cloud model answers {#text-suggest-privacy}

When the suggestion comes from a cloud provider (Anthropic, OpenAI, Gemini
or Mistral), one request goes to that provider with:

- the image, as a JPEG of the copy SemioVis analyses (at most 1600 px on the
  long side);
- the text read by OCR, all blocks joined, cut at 1,500 characters;
- the text you wrote in **Context for the interpreter**, if any;
- fixed instructions that define the three sets of values.

Nothing else from the project goes with it: no other labels, no review, no
file name. With the local model the same request stays on your computer.

## Typical errors {#text-errors}

- **Text inside the picture.** Signs, labels on products and writing on
  clothes are read as text, and can turn a photograph into an image "with
  text". Decide whether that writing is part of the layout you are
  analysing.
- **Missed headlines.** Stylised display type is often the most salient text
  and the most likely to be missed, which shifts every centre.
- **Text spread over the page.** When text sits both above and below the
  picture, the centres can coincide, giving *neither* on both axes. Code the
  dominant arrangement yourself.
- **Framing over busy ground.** Text on a plain panel set over a photograph
  can be read as *separated* or as *integrated*; check which one the design
  intends.
- **Model suggestions.** A language model can misread the relation,
  especially for irony, metaphor or text that refers outside the image.
  Treat every suggestion as a draft.
