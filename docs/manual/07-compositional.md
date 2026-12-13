# Compositional meaning {#compositional}

The **Compositional** tab codes how the elements of the image are arranged
into a whole: information value, salience, framing and the reading path
(*Reading Images*, Ch. 6). The tab's heading reads **Compositional · Ch. 6**.
Colour, materiality and verbal text are computed in the same analysis and
have their own tabs (see [Colour](#colour), [Materiality](#materiality),
[Verbal text and image](#text)).

![The Compositional tab with the Semiotic grid, Reading path and Saliency heatmap layers on.](img/07-compositional-tab.png)

## What the tab shows {#compositional-tab}

- **Composition**: the headline label, with **Confirm** and **Change…**.
- **Information value by zone**: one cell per zone of the grid (3 × 3 or
  2 × 2, set in Settings), shaded by salience. Each cell shows its role in
  the composition (*Given*, *New*, *Ideal*, *Real*, *Centre*), its weight,
  and *person* when a human figure is in it. Hover a cell, or move to it with
  the keyboard, to highlight the zone on the image.
- **Reading path**: the shape of the path, with **Confirm** and
  **Change…**, and the number of salient points it visits.
- **Framing**: two bars, **Connection** and **Disconnection**, and the counts
  behind them: **Frame lines**, **Colour breaks**, **Empty space**,
  **Colour rhymes**, **Shape rhymes**, **Vectors across**.
- **Interpretation** and **Across metafunctions**.

The layers **Semiotic grid**, **Reading path**, **Frame lines** and
**Saliency heatmap** show the same evidence on the image; the **Heatmap
opacity** slider under the layer list sets how strongly the heatmap covers it
(see [Layers](#layers)).

## Salience and the saliency map {#compositional-salience}

Everything in this tab starts from a *saliency map*: an estimate, for every
point of the image, of how strongly it draws the eye. The book treats
salience as a matter of size, sharpness, tonal and colour contrast, placement
in the foreground, and the presence of people (2nd ed. p. 202; 3rd ed.
p. 211). A saliency model approximates that, not the reading of a
particular viewer.

Choose the method under **Saliency** in [Settings](#settings):

- **Spectral residual** (default): a fast method that marks what stands out
  from the image's regular texture.
- **Itti–Koch**: the classic model built from colour, intensity and
  orientation contrast.
- **Learned (UNISAL eye-tracking)**: a neural network trained on eye-tracking
  data. It is optional; the **Models** view shows whether it is loaded.

> **Note.** If you choose the learned method and UNISAL is not installed,
> the analysis uses spectral residual and the card **Information value by
> zone** says so: *The learned saliency model is not installed: the spectral
> residual was used.* The **Learned saliency (optional)** line in **Models**
> shows whether it is loaded.

For each zone SemioVis also computes a *visual weight* that adds edge
density, tonal contrast and sharpness to the mean salience, and records the
other factors the book names (colour contrast, share of foreground from the
depth map, number of objects, human figures). The weights are SemioVis's
choice. The cells in **Information value by zone** show this weight.

## Information value {#compositional-information-value}

The **Composition** label first decides whether the image is *centred* or
*polarized* (in the 3rd edition, *oppositional*), then its subtype. Full
rules: [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Compositional meaning*.

### Centred compositions {#compositional-centred}

The image is centred when the central zone holds clearly more salience than
the periphery, or when a triptych is found (2nd ed. pp. 194–196; 3rd ed.
pp. 198–202). Subtypes:

- **Centred · centre–margin**: a Centre holds the nucleus of information,
  the Margins depend on it (2nd ed. pp. 194–196; 3rd ed. pp. 198–202).
- **Centred · triptych**: a Mediator in the centre bridges two side elements
  (2nd ed. pp. 198–200; 3rd ed. pp. 202–204). SemioVis finds it as three
  salient bands with two valleys between them, or as two long frame lines
  dividing three panels, horizontally or vertically.
- **Centred · circular**: elements arranged around the Centre on all sides,
  found when every margin zone is evenly filled (2nd ed. p. 209). The 3rd
  edition no longer counts circular as a type of composition, only as a
  shape of the reading path (3rd ed. p. 215). With the 3rd edition selected,
  a circular arrangement is reported as centre–margin, and the menu lists the
  option as *Centred · circular (2nd ed.)*.

### Polarized (oppositional) compositions {#compositional-polarized}

Otherwise the image is polarized, along one or both axes:

- **Given–New**: left is Given, the familiar point of departure; right is
  New, the message (2nd ed. p. 181; 3rd ed. pp. 185–190).
- **Ideal–Real**: top is Ideal, the generalised promise; bottom is Real,
  specific and practical (2nd ed. pp. 186–187; 3rd ed. pp. 190–198).
- **Given–New and Ideal–Real**: both at work (2nd ed. p. 197; 3rd ed.
  pp. 202–203).

An axis is present when salience sits in an outer third rather than in the
middle, or when one side clearly outweighs the other. The ratios are
SemioVis's choices.

### Right-to-left reading {#compositional-rtl}

For cultures that read from right to left, the book notes that Given and New
swap sides (2nd ed. p. 181). Set **Reading direction** to **Right → left
(Arabic, Hebrew)** in Settings. The zone labels then put New on the left and
Given on the right, the forward linear reading path becomes right to left,
and the text–picture Given–New label in the **Text** tab is mirrored too.
Like every analysis setting, a change marks the results as outdated.

## Reading path {#compositional-path}

The reading path (2nd ed. pp. 204–208; 3rd ed. pp. 211–215) is predicted
from the saliency map: up to ten salience peaks, away from the border,
visited from the most to the least salient. The **Reading path** layer draws
the path and numbers the first nine points.

SemioVis names its shape:

- **left → right**, **right → left**, **top → bottom**: most steps keep one
  direction;
- **Z pattern**: the path moves down while turning back and forth at least
  twice;
- **circular**: the path ends close to where it started;
- **irregular**: none of the above.

The menu under **Change…** also offers **Spiral (set by you; not
detected)**: SemioVis never assigns it, it is there for the analyst. The proportions used to call a path
linear or circular are SemioVis's choices.

## Framing {#compositional-framing}

Framing is the degree to which elements are disconnected or connected
(2nd ed. pp. 203–204; 3rd ed. pp. 204–210). SemioVis counts:

- means of **disconnection**: long **Frame lines**, **Empty space** regions
  and **Colour breaks** (sharp colour differences between neighbouring
  zones);
- means of **connection**: **Colour rhymes** (similar colour across zones),
  **Shape rhymes** (similar outlines in different zones) and **Vectors
  across** zones.

The two bars sum these into a connection and a disconnection score from 0
to 1. Framing has no label to confirm: read the two scores together with the
**Frame lines** layer.

![The Framing card next to the image with the Frame lines layer on.](img/07-framing.png)

## Reviewing the tab {#compositional-review}

1. Turn on **Saliency heatmap** and look at whether the hot areas match what
   draws your eye. If they do not, try another saliency method before
   reviewing the labels.
2. Review **Composition**. Use **Change…** to pick any of the six options;
   the interpretation is rewritten for your choice. The zone cells keep the
   labels of the automatic analysis.
3. Turn on **Reading path** and review its shape the same way.

## Typical errors {#compositional-errors}

- **Salience is not attention.** A saliency model reacts to contrast and
  texture. A bright sky, a patterned background or a white border can
  outweigh the figure a viewer looks at first. Faces and text attract the eye
  more than these models predict.
- **Centred by default.** A single subject in the middle of a plain ground
  is centre–margin by the rule, even when it reads as a symbolic portrait
  with no margins to speak of.
- **Axes from imbalance.** One heavy side is enough for a Given–New axis.
  Check that the two sides are separate elements, not one figure placed off
  centre.
- **Triptychs from frames.** Two long vertical lines (door frames, columns)
  can produce a triptych. Look at whether there are three units of
  information.
- **Grid size matters.** The centred or polarized decision does not depend
  on the grid, but the 2 × 2 grid has no central cell: its zones carry
  Given/New and Ideal/Real labels even in a centred image, and circular is
  never found with it. Use 3 × 3 for centred compositions.
- **Reading path order.** The numbering follows salience, not the sequence a
  reader would follow in a layout with text; treat it as a prediction.
