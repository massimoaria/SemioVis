# SemioVis and *Reading Images*: how each label is computed

This document maps every label SemioVis assigns to the part of Kress & van
Leeuwen's *Reading Images* it comes from, and states the rule the program
applies. Page numbers are given for both editions the app supports:

- **2nd ed.**: Kress, G., & van Leeuwen, T. (2006). *Reading Images: The Grammar of Visual Design* (2nd ed.). Routledge.
- **3rd ed.**: Kress, G., & van Leeuwen, T. (2021). *Reading Images: The Grammar of Visual Design* (3rd ed.). Routledge.

The edition is chosen in Settings (3rd by default). It changes terms
(modality → *validity*, polarized → *oppositional*, verbal → *speech*), page
references in the interface, texts and reports, and one rule (the place of
circular composition, see below).

**What the program does and does not do.** The book describes choices a
designer makes and a reader recognises. SemioVis measures visual evidence
(detected people and objects, lines, gaze, salience, colour) and maps it to the
book's categories with explicit rules. Where the book gives no number, the
threshold is an implementation choice and is marked as such. Every label can be
confirmed or changed by the analyst, and the report shows which labels the
analyst set. Treat automatic labels as a first coding, not as a reading.

Source of the rules: `backend/core/heuristics/` (pure functions over
detections) and `backend/core/vision.py` (image measures). Page references per
edition live in `frontend/src/lib/glossary.ts` and `backend/core/edition.py`.

---

## Evidence the rules work on

| Evidence | How it is obtained | Model / method (licence) |
|---|---|---|
| Participants (people, animals, objects) | Object detection, 80 COCO classes | YOLOX-s (Apache-2.0) |
| Bodies and 17 keypoints | Pose estimation | RTMO-s (Apache-2.0) |
| Faces, 5 landmarks, head pose | Face detection; pan/tilt/roll from the eye frame | YuNet (MIT) |
| Facial expression | 8 classes per face | FER+ (MIT) |
| Depth | Monocular depth map | MiDaS v2.1 small (MIT) |
| Lines | Canny edges + probabilistic Hough transform | OpenCV |
| Salience | Spectral residual (default), Itti–Koch, or learned UNISAL (optional, Apache-2.0) | `core/vision.py` |
| Colour | HSV and CIELAB statistics, k-means palette | `core/vision.py`, `heuristics/colour.py` |
| Verbal text | Text detection (DB) and line recognition (CTC) | PP-OCRv6 small (Apache-2.0), own processing in `core/ocr.py` |

Images are reduced to at most 1600 px on the long side before analysis.

---

## Representational meaning (Ch. 2–3)

### Vectors

A vector is a line that connects participants (2nd ed. p. 59; 3rd ed. Ch. 2).
SemioVis builds three kinds:

- **Limb vectors**: an extended arm (elbow angle above 140°) gives a vector
  from the shoulder through the wrist.
- **Eyelines**: a face turned away from the viewer (head pan beyond the demand
  limit, see Contact) gives a vector in the direction of the gaze.
- **Line vectors**: strong diagonal Hough lines (horizontal and vertical lines
  are dropped as they mostly belong to the setting). A line vector counts only
  if it starts at an animate participant.

A vector *reaches* a participant when its ray (up to 0.8 image widths) enters
another participant's box. Only vectors that reach someone, or come from
someone, are **process vectors**; the remaining lines are shown but play no
part in the classification.

### Narrative structures (Ch. 2)

Checked in this order; the first that applies wins.

| Label | Rule | 2nd ed. | 3rd ed. |
|---|---|---|---|
| Bidirectional | Two participants linked by vectors in both directions | p. 66 | pp. 61–62 |
| Transactional | An action vector (arm, line) links an Actor to a Goal | pp. 64–66 | pp. 60–61 |
| Reactional | An eyeline links a Reacter to a Phenomenon | p. 67 | pp. 62–63 |
| Event | An action vector reaches a Goal but comes from no participant | p. 64 | p. 60 |
| Non-transactional | Participants emit vectors that reach nobody | p. 63 | p. 59 |
| Mental, verbal / speech, conversion | Not detected automatically (thought and speech balloons, chains of processes); the analyst can set them | p. 68; pp. 68–70 | pp. 63–65 |

Roles (Actor, Goal, Reacter, Phenomenon) are assigned from the same vectors.

### Conceptual structures (Ch. 3)

Used when no process vector exists (2nd ed. p. 59).

| Label | Rule | 2nd ed. | 3rd ed. |
|---|---|---|---|
| Classificational (covert taxonomy) | Three or more participants of one kind and similar size (size variation < 50%) aligned in a row or column, or five or more (a group portrait) | p. 79 | pp. 76–80 |
| Analytical | A participant whose box contains at least two smaller ones: Carrier and Possessive Attributes | p. 87 | p. 83 † |
| Symbolic | Otherwise: the largest participant is taken as Carrier | p. 105 | p. 102 † |

† Start of the section; exact pages still to be checked.

### The analyst's editor

Participants, vectors and eyelines can be drawn, renamed, retyped or removed
on the image. The structure and roles are then recomputed with the same rules
(`POST /api/analyse/representational/reclassify`), so a corrected
representation is classified consistently with the automatic one.

---

## Interactive meaning (Ch. 4)

| Label | Rule | 2nd ed. | 3rd ed. |
|---|---|---|---|
| Demand / Offer | Demand if the head faces the viewer: \|pan\| < 25° and \|tilt\| < 20°; otherwise offer. No face: offer | pp. 118–120 | pp. 117–119 |
| Social distance | From the shot type of the main figure (below), after Hall | pp. 124–129 | pp. 123–129 |
| Vertical angle (power) | Vanishing point of near-vertical lines (RANSAC): below the image → high angle, above → low angle, far or absent → eye level. Without enough lines: median tilt of faces turned to the viewer (beyond ±20°) | p. 140 | pp. 138–140 |
| Horizontal angle (involvement) | Frontal if the median face pan is under 30°; without faces, torso rotation from shoulder width over torso length, then the horizontal vanishing point | p. 136 | pp. 133–138 |

**Demand/offer threshold.** The book defines demand as the gaze meeting the
viewer's and gives no angle. SemioVis has head pose, not an iris model, and
portraits often turn the head while the eyes find the lens; 25° and 20° are an
implementation choice.

**Shot type** comes from the lowest visible body part of the main figure:

| Lowest visible part | Shot | Social distance |
|---|---|---|
| Head only | extreme close-up | intimate |
| Shoulders | close-up | personal |
| Hips (waist) | medium close | personal |
| Knees | medium | social |
| Ankles, figure ≥ 60% of the frame height | medium long | social |
| Ankles, figure 30–60% | long | public |
| Ankles, figure < 30% | very long | very public |

Without keypoints the figure's height is used; without a body, the face's.

---

## Modality / validity (Ch. 5)

Eight markers, each measured 0–1 from the image (2nd ed. pp. 160–161;
3rd ed. pp. 156–158): colour saturation, colour differentiation, colour
modulation, contextualisation, representation (detail), depth, illumination,
brightness. They are shown as a profile, not collapsed, because markers can
move in opposite directions in the same image.

A single score is computed **relative to the coding orientation** chosen in
Settings (2nd ed. pp. 165–166; 3rd ed. pp. 159–165):

| Orientation | Score |
|---|---|
| Naturalistic | Highest when markers sit near a photographic norm (0.65): 1 − mean\|m − 0.65\| / 0.65 |
| Sensory | Mean of the markers (more is more real) |
| Technological | 1 − mean of the markers (reduction is more real) |
| Abstract | 1 − mean of saturation, contextualisation, representation and depth |

The norm 0.65 and the formulas are implementation choices that follow the
shape of the book's scales, not values given in it.

---

## Compositional meaning (Ch. 6)

The saliency map is divided into thirds on each axis (and into a 3×3 or 2×2
grid for zone statistics).

| Label | Rule | 2nd ed. | 3rd ed. |
|---|---|---|---|
| Centred | The central cell's mean salience is more than 1.4 times the periphery's, or a triptych is found | pp. 194–196 | pp. 198–202 |
| Polarized / oppositional | Otherwise | Fig. 6.21, p. 210 | — |
| Given–New axis | An outer third holds more than 1.1 times the middle third's salience, or one side dominates the other by more than 20% | p. 181 | pp. 185–190 |
| Ideal–Real axis | Same rule on the vertical thirds | pp. 186–187 | pp. 190–198 |
| Triptych | Three salient bands separated by two valleys, or two long frame lines dividing three panels | pp. 198–200 | pp. 202–204 |
| Circular *(2nd ed. only)* | Centred, with all eight margin cells evenly filled (variation < 25%, mean at least half the centre) | p. 209 | not a composition type; a reading-path shape only (p. 215) |
| Centre–margin | Centred without triptych or circular | pp. 194–196 | pp. 198–202 |

**Reading direction.** For right-to-left cultures (Settings), Given and New
swap sides (2nd ed. p. 181).

**Salience** (2nd ed. p. 202; 3rd ed. p. 211). The composition rules above
work on the saliency map itself. For each zone the program also reports a
visual weight, 0.5 × mean saliency + 0.2 × edge density + 0.15 × tonal
contrast + 0.15 × sharpness (weights chosen by us), together with the other
factors the book lists but which are not weighted: colour contrast, share of
foreground (from the depth map), number of objects and presence of human
figures.

**Framing** (2nd ed. pp. 203–204; 3rd ed. pp. 204–210) counts means of
disconnection (long frame lines, empty regions, colour discontinuities:
CIELAB ΔE > 25 between neighbouring zones) and of connection (colour
continuities: ΔE < 10; vectors; shape rhymes: similar outlines by Hu moments in
different zones). The two counts give a disconnection and a connection score.

**Reading path** (2nd ed. pp. 204–208; 3rd ed. pp. 211–215): up to ten
salience peaks, visited from most to least salient (border peaks skipped). The
shape is linear (left–right, right–left or top–bottom) when more than 75% of
the steps keep one direction, a Z pattern with two or more reversals while
moving down, circular when the path closes on itself, otherwise irregular.

---

## Colour (Ch. 7, *Materiality and meaning*)

Colour is not a separate grammar in the book: it is a set of distinctive
features (2nd ed. pp. 233–235; 3rd ed. pp. 244–247), each a scale with a
meaning potential. SemioVis measures them for the image and for each palette
colour:

| Feature | Measure | 2nd ed. | 3rd ed. |
|---|---|---|---|
| Value | Mean lightness | p. 233 | p. 245 |
| Saturation | Mean HSV saturation | pp. 233–234 | p. 245 |
| Purity | Closeness of hues to a focal hue (red, orange, yellow, green, blue, violet, pink); greys excluded | p. 234 | pp. 245–246 |
| Modulation | Variation of colour within regions | p. 234 | p. 246 |
| Differentiation | Number of distinct hues in use | pp. 234–235 | p. 247 |
| Hue | Warmth: orange-red (warm) to blue (cool) | p. 235 | p. 247 |
| Transparency *(3rd ed.)* | Not measured: a still image does not show it reliably | — | p. 246 |
| Luminosity *(3rd ed.)* | Share of bright, saturated pixels (glowing colour) | — | pp. 246–247 |

Colour also enters modality (Ch. 5) and framing (Ch. 6) as above.

---

## Materiality (Ch. 7)

**Production technology** (2nd ed. pp. 217–218; 3rd ed. pp. 227–228):
*hand*, *recording* or *synthesizing*. SemioVis only *suggests* one, with a
stated confidence, from:

- camera EXIF data (recording);
- editing or drawing software named in the file (synthesizing);
- dense line work on flat or colourless ground (hand);
- large areas of perfectly flat colour and few distinct colours (synthesizing);
- sensor grain in smooth areas (recording).

A photograph of a painting is a photograph in the file: it is reported as
recording, with a note asking the analyst to confirm. Confidence is low unless
the evidence is strong.

**Surface** (3rd ed. p. 230) is not measured: the analyst records it.

---

## Verbal text and image (Ch. 6)

The book treats writing as one of the elements of a page or layout, read with
the same three systems as the rest of the composition (*Composition and the
multimodal text*, 2nd ed. p. 175 / 3rd ed. p. 179; writing as an element of the
page, 2nd ed. pp. 177–178 / 3rd ed. pp. 182–184). SemioVis reads the text with
OCR, then places it against the picture. Source:
`backend/core/heuristics/verbal.py`.

**Text present.** At least 0.3% of the image covered by text blocks with a
recognition confidence of 0.5 or more, and at least 3 characters
(*implementation choices*). Blocks are numbered in reading order.

**Masses.** The text's centre of mass is the mean of the text area; the
picture's is the centre of mass of the salience outside the text.

| Label | Rule | Pages |
|---|---|---|
| Ideal–Real | Text and picture centres more than 0.15 of the height apart (*implementation choice*): the upper one is Ideal, the lower Real; otherwise none | 2nd pp. 186–187; 3rd pp. 190–191 |
| Given–New | The same on the horizontal axis; left is Given, right New, mirrored for right-to-left reading | 2nd p. 183 (the passage on picture left / text right is not in the 3rd ed.) |
| Framing | *Segregated* when a frame line spanning 60% of the image lies between the two centres; else *separated* when the ground around the text is plain; else *integrated* (text set over the picture) | 2nd p. 178; 3rd p. 183; framing 3rd pp. 204–208 |
| Most salient | *Text* when the peak of the smoothed salience falls on a text block, or when the text holds at least half of all salience; else *picture* | 2nd p. 205; 3rd pp. 211–215 |

*Plain ground* (*implementation choice*): around each block, a ring 2% of the
image wide (other text excluded); the share of its pixels within an RGB
distance of 40 from the ring's median colour. The ground is plain when the
area-weighted median share over blocks is at least 0.6. A thin rule or border
crossing the ring barely changes it; a picture behind the text does.

**Image–text relation (not in the book).** The analyst can record:

- *status* and *logico-semantic relation* after Martinec, R., & Salway, A.
  (2005). A system for image–text relations in new (and old) media. *Visual
  Communication*, 4(3), 337–371. Status: equal (independent or complementary)
  or unequal (picture subordinate to text, or text subordinate to picture).
  Relation: elaboration (exposition, exemplification), extension, enhancement
  (time, place, reason or purpose), projection (locution, idea).
- *anchorage* or *relay*, Barthes' terms, which the book discusses (2nd ed.
  p. 18; 3rd ed. pp. 20–21).

No rule sets these. **Suggest** asks the local or cloud language model (the
same cascade as the interpretation text), sending the image, the recognised
text (up to 1,500 characters) and the analyst's context text, if any; the
analyst accepts or dismisses the answer, and
the report says which model suggested an accepted label.

---

## Reliability (not in the book)

Kress & van Leeuwen give no reliability procedure or figures; the module is a
methodological addition for empirical work (see `tasks/todo.md`, F7).

**Units and fields.** One unit is one image. Fields: representational
structure, contact (majority gaze over the faces), social distance, vertical
and horizontal angle, composition, reading path, production technology and
surface (analysts only: the app gives none), the four labels of verbal text
(when text was found) and the image–text status, relation and Barthes' terms
(analysts only). Values are machine codes, the
same in both editions. A secondary unit is each face, for its gaze: faces are
matched across coders by box overlap, IoU ≥ 0.5 (*implementation choice*);
unmatched faces count as missing.

**Which labels count.** The app's coder gives its automatic labels. An
analyst's label counts only if they confirmed or changed it (*implementation
choice*, default; a switch includes untouched fields, which then equal the
automatic label). Contact counts as reviewed when the gaze of every face was.

**Statistics** (`frontend/src/lib/reliability.ts`).

- *Agreement*: agreeing pairs of codes within images over all such pairs.
- *Cohen's κ* (Cohen 1960) for each pair of coders, over the images both coded;
  for ordinal fields with quadratic weights over the whole scale (Cohen 1968).
- *Krippendorff's α* from the coincidence matrix, nominal or ordinal, any
  number of coders, missing codes allowed (Krippendorff, *Content Analysis*,
  2004/2018; "Computing Krippendorff's alpha-reliability", 2011). Undefined
  (shown n/d) when no image has two codes or a single category is used.
- *95% interval for α*: percentile bootstrap over images, 1,000 resamples,
  fixed seed (*implementation choice*, following Zapf et al. 2016); not given
  below 5 images or when α is undefined in more than 10% of resamples.
- *Readings*: α ≥ 0.800 reliable, 0.667–0.800 tentative conclusions only
  (Krippendorff); κ bands of Landis & Koch (1977). Conventions, not rules.

**Validation.** The tests reproduce Krippendorff's 2011 example (nominal
α = 0.743, ordinal 0.815) and `irr::kappa2` (unweighted and squared weights).
On a session of 6 images and 3 coders, κ matched `irr::kappa2` and α matched an
independent implementation of the coincidence-matrix formula on every field.
`irr::kripp.alpha` gave slightly different α with three coders (e.g. 0.663
instead of 0.673, which a hand computation confirms), and returns 1 where α is
undefined.

---

## Not implemented

- **Ch. 8, *The third dimension*** (sculpture, three-dimensional space).
- Automatic image–text relations: they are coded by the analyst, with an
  optional suggestion from a language model.
- Mental, verbal/speech and conversion processes are only set by the analyst.

---

## How accurate is it?

`tests/annotated_eval.py` scores the automatic labels against an annotated set
of 24 public-domain or CC0 images (Wikimedia Commons, sources and licences in
`tests/fixtures/annotated/annotations.json`), labelled with every acceptable
value per field. Current result: 58 of 72 fields (81%); the four verbal-text
fields, scored on six posters, get 11 of 12. The set has a single coder; a second, independent
coding is needed before these numbers can be cited. The images, their sources and authors, the reference labels
and the app's labels, image by image: [validation-set.md](validation-set.md)
(regenerate with `python tests/validation_sheet.py`).
