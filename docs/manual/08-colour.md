# Colour {#colour}

The **Colour** tab describes the colour of the image with the *distinctive
features* of colour set out in *Reading Images*, Ch. 7, *Materiality and
meaning* (2nd ed. pp. 233–235; 3rd ed. pp. 244–247). The book does not treat
colour as a separate grammar: each colour is a mix of values on several
scales, and each scale has a meaning potential that the context realises.
The tab's heading reads **Colour · Ch. 5–7**, because colour also enters
modality (Ch. 5) and framing (Ch. 6).

The tab is filled by the compositional analysis. It has no label to confirm
or change and no interpretation text of its own: it is a description to
read alongside the other tabs.

![The Colour tab for a saturated poster, showing the dominant colours and the feature scales.](img/08-colour-tab.png)

## What the tab shows {#colour-tab}

- **Palette**: a strip of the dominant colours, each as wide as its share of
  the image.
- **Dominant colours**: one row per palette colour with its hex code, a short
  description in the book's terms (for example "light, intense, warm, pure"),
  and its share of the image.
- **Distinctive features of colour**: one scale per feature, from 0 to 1,
  with its two poles, its value and a one-line definition with the page.
- **Temperature by zone**: each zone of the grid as *warm*, *neutral* or
  *cool*, and a sentence on how many pairs of zones colour links and
  separates (see [Framing](#compositional-framing)).

## The distinctive features {#colour-features}

| Scale | Poles (0 to 1) | What SemioVis measures | Pages |
|---|---|---|---|
| **Value** | dark to light | Mean lightness | 2nd ed. p. 233; 3rd ed. p. 245 |
| **Saturation** | pale, drained to intense | Mean saturation | 2nd ed. pp. 233–234; 3rd ed. p. 245 |
| **Purity** | hybrid to pure | How close the hues are to a hue with a single common name (red, orange, yellow, green, blue, violet, pink); greys are left out | 2nd ed. p. 234; 3rd ed. pp. 245–246 |
| **Modulation** | flat to modulated | Variation of colour within regions | 2nd ed. p. 234; 3rd ed. p. 246 |
| **Differentiation** | monochrome to varied palette | Number of distinct hues in use | 2nd ed. pp. 234–235; 3rd ed. p. 247 |
| **Hue** | blue, cool to red, warm | Warmth of the hues, from blue to orange-red | 2nd ed. p. 235; 3rd ed. p. 247 |
| **Transparency** | opaque to transparent | Not measured | 3rd ed. p. 246 |
| **Luminosity** | matt to glowing | Share of very light, saturated pixels, the colours that seem to glow | 3rd ed. pp. 246–247 |

Transparency and luminosity are 3rd-edition features: the tab shows them only
when the 3rd edition is selected. Transparency is listed but always empty,
because a transparent colour cannot be told from a pale one in the pixels.

Purity and hue are computed over coloured pixels only. In a black-and-white
or nearly grey image they show a dash and *no colour to measure*.

Every measure, including the list of focal hues and the warmth scale, is a
SemioVis choice: the book defines the scales but gives no way of measuring
them (details in [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Colour*).

> **Note.** **Saturation**, **Differentiation** and **Modulation** are the same
> numbers as the three colour markers of modality or validity in the
> **Interactive** tab, so the two tabs never disagree (see [Modality or
> validity](#interactive-modality)).

## Reading the tab {#colour-reading}

1. Start with the palette and the dominant colours: they tell you which
   colours carry the image and in what proportion.
2. Read the scales as a profile. A value near the middle of a scale says
   little; the extremes are where a meaning potential is likely to be
   realised (intense saturation, a monochrome palette, flat colour).
3. Relate the profile to the context. The definitions under each scale state
   the meaning potential; whether it applies depends on the genre, the
   culture and the rest of the image.
4. Look at **Temperature by zone** together with the **Compositional** tab:
   colour can set off the Given from the New, or rhyme across zones and tie
   them together.

## Typical errors {#colour-errors}

- **Lighting and white balance.** A warm cast from tungsten light or a
  sunset raises the hue scale for reasons that are photographic, not
  designed.
- **Compression and noise.** JPEG artefacts and sensor noise raise
  modulation; a heavily compressed flat graphic can look modulated.
- **Borders and backgrounds.** A large white or black border counts in every
  measure. Crop the image if the border is not part of what you analyse.
- **Cyan and other mixed hues.** Cyan, turquoise and similar hues count as
  hybrid on the purity scale, following the book's example of a mixed
  colour; a brand colour of that kind is not "impure" in any other sense.
- **Luminosity is not lustre.** The measure finds glowing, screen-like
  colour. Reflective surfaces (metal, gloss) are not detected.
