# Interactive meaning and validity {#interactive}

The **Interactive** tab codes the relation the image sets up between the
people shown and the viewer: contact, social distance, the vertical and
horizontal angle (*Reading Images*, Ch. 4), and modality, which the 3rd
edition calls *validity* (Ch. 5). The tab's heading reads **Interactive ·
Ch. 4–5**.

![The Interactive tab for a photograph of three people talking, with the Faces & gaze and Vanishing point layers on.](img/06-interactive-tab.png)

## What the tab shows {#interactive-tab}

- **Contact**: *Demand* or *Offer* in large type, followed by how many faces
  look at you ("2 of 3 faces look at you") or *no faces*, and the definition
  with its page.
- **Faces**: one block per face, the largest first. Each starts with a line
  such as "Face 1 · close-up shot · head turned 12° · looks happy" (the
  expression is shown only when the expression model is fairly sure), then a
  **Gaze** field to confirm or change. Hovering a block highlights the face on
  the image.
- **Social distance (main figure)**, **Vertical angle** and **Horizontal
  angle**, each with **Confirm** and **Change…**. The vertical angle carries
  its power relation (*viewer power*, *equality*, *subject power*), the
  horizontal angle its involvement (*high involvement*, *low involvement*).
- **Modality** (2nd edition) or **Validity** (3rd edition): a score, an
  eight-axis radar of the markers, and the **Coding orientation** menu.
- **Interpretation** and **Across metafunctions**, as in the other tabs.

On the image, **Faces & gaze** outlines each face, solid blue for a demand
and dashed grey for an offer, with a chip giving the gaze and the head turn
(for example "Demand · 8°"), and
**Vanishing point** marks the point used for the vertical angle when one was
found (see [Layers](#layers)).

## Contact {#interactive-contact}

Contact is coded **per face** and summarised for the image. A face is a
*demand* when the head faces the viewer, an *offer* otherwise (2nd ed.
p. 118 and pp. 119–120; 3rd ed. p. 117 and pp. 118–119). The image's contact
is the majority over the faces: demand only when more than half the faces
are demands. An image without faces is shown as an offer.

The book defines demand as a gaze that meets the viewer's and gives no angle.
SemioVis estimates head pose, not the direction of the eyes, and counts a
face as frontal within a tolerance of turn and tilt that is SemioVis's
choice (values in [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Interactive meaning*).

To review, set the **Gaze** of each face. The **Contact** headline follows
your choices; it has no buttons of its own.

## Social distance {#interactive-distance}

Social distance is read from the *shot*, that is, how much of the main
figure's body the frame shows (2nd ed. pp. 124–129; 3rd ed. pp. 123–129).
The main figure is the person with the largest face or, without faces, the
largest person. SemioVis finds the lowest visible part of the body (head,
shoulders, waist, knees, ankles) from the pose keypoints and maps the shot to
a distance:

| Shot | Distance |
|---|---|
| extreme close-up | intimate |
| close-up, medium close | personal |
| medium, medium long | social |
| long | public |
| very long | very public |

When the whole figure is visible, its height in the frame separates medium
long, long and very long shots. Without keypoints the height of the person's
box is used; without a body, the size of the face. The mapping of shots to
the book's five distances, and the height limits, are SemioVis's choices.

The field is shown only when the image contains a face or a person. Review
it with **Change…**: the options are **Intimate**, **Personal**, **Social**,
**Public**, **Very public**.

## Vertical angle {#interactive-vertical}

The vertical angle realises power (2nd ed. p. 140; 3rd ed. pp. 138–140):
**High angle** gives the viewer power, **Eye level** equality, **Low angle**
power to the participant.

SemioVis looks for the point where near-vertical lines converge. Lines
converging below the image mean the camera looked down (high angle); above
it, up (low angle); a point very far away, or parallel verticals, mean eye
level. People's own outlines are left out. When there are too few vertical
lines, the tilt of the faces turned to the viewer is used instead; without
them the result is eye level. The number of lines needed and the distance
counted as "far" are SemioVis's choices.

## Horizontal angle {#interactive-horizontal}

The horizontal angle realises involvement (2nd ed. p. 136; 3rd ed.
pp. 133–138): **Frontal** for involvement, **Oblique** for detachment.
SemioVis uses, in order, the median turn of the faces, the rotation of the
main person's torso (from the ratio of shoulder width to torso length), and,
in scenes without people, the horizontal position of the vanishing point.
The limits between frontal and oblique are SemioVis's choices.

## Modality or validity {#interactive-modality}

The 3rd edition renames modality *validity*; the app follows the edition you
chose in [Settings](#edition). SemioVis measures the eight markers of the
book (2nd ed. pp. 160–161; 3rd ed. pp. 156–158) on a 0 to 1 scale. On the
radar they are labelled:

- **Saturation**, **Differentiation**, **Modulation** (the three colour
  markers);
- **Context** (contextualisation), **Detail** (representation), **Depth**,
  **Illumination**, **Brightness**.

The markers are shown as a profile, not added up, because they can move in
opposite directions in the same image. The solid blue outline is *this
image*; the dashed outline marks, for each marker, the value that is most
real for the current coding orientation.

### Coding orientations {#interactive-coding}

What counts as "real" depends on the coding orientation (2nd ed.
pp. 165–166; 3rd ed. pp. 159–165). Choose it in the **Coding orientation**
menu at the bottom of the card, or in Settings:

- **Naturalistic**: the standard of photographic realism; the score is
  highest when the markers sit near a typical photographic level.
- **Sensory**: more is more real (saturated, deep, richly modulated images,
  as in food or perfume advertising).
- **Technological**: less is more real (the reduced look of a diagram or
  blueprint).
- **Abstract**: reduction of colour, context, detail and depth counts as more
  real (scientific and art images).

The **score** is computed for the chosen orientation. The formulas and the
photographic norm are SemioVis's choices that follow the shape of the book's
scales; they are not values from the book (see [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Modality /
validity*).

Changing the orientation marks the interactive results of the image as
outdated: the inspector shows **Settings changed since this analysis.** with
an **Update** button. The orientation is an analysis setting, so it applies
to the whole session, not to one image (see [Analysis
settings](#analysis-settings)).

> **Note.** The modality score and the coding orientation have no **Confirm**
> or **Change…** buttons. Choose the orientation that fits the image's
> context; the profile itself is a measurement, not a label.

![The validity (modality) radar: the profile of this image against the highest validity for the coding orientation.](img/06-modality-radar.png)

## Typical errors {#interactive-errors}

- **Eyes versus head.** A head turned three-quarters with the eyes on the
  lens is a demand in the book's sense but may be coded as an offer; a
  frontal head with eyes looking away may be coded as a demand. Check every
  face.
- **Missed faces.** Profiles, very small faces, faces in shadow and drawn
  faces are often not detected; the contact is then decided by the faces that
  were found, or set to offer. Reliability treats an image with no detected
  face as having no contact label (see [Reliability](#reliability)).
- **Cropped bodies.** A figure cut by the frame edge, or hidden behind a
  table, can be read as a closer shot than intended.
- **Several people.** Distance is coded for the main figure only. In group
  scenes, decide which figure the reading should rest on.
- **Architecture and tilted cameras.** Converging verticals in buildings are
  a good cue; a rotated camera or a scene without verticals is not, and the
  face-tilt fallback is weak.
- **Orientation chosen by default.** The score is relative to the
  orientation. A diagram scored with the naturalistic orientation looks low
  in modality for the wrong reason.
