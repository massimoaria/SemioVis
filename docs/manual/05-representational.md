# Representational meaning {#representational}

The **Representational** tab of the inspector codes what the image shows as
happening or as being: who the participants are, whether vectors link them,
and so whether the image is a *narrative* or a *conceptual* structure
(*Reading Images*, Ch. 2–3). The tab's heading reads **Representational ·
Ch. 2–3**.

![The Representational tab with a transactional image, the Participants and Process vectors layers on.](img/05-representational-tab.png)

## What the tab shows {#representational-tab}

From top to bottom:

- **Structure**: the headline label, for example *Narrative · transactional*
  or *Conceptual · analytical*, with a one-line definition and its page in the
  chosen edition. Below it are the **Confirm** and **Change…** buttons (see
  [Confirming and changing a label](#confirm-change)).
- A line inviting you to draw what the machine missed, with a **Start** link
  that selects the participant tool, or, once you have edited the
  representation, an **Edited by you** box (see [Editing the
  representation](#representational-editing)).
- **Participants**: every detected or drawn participant, people and animals
  first, then objects, each by confidence. Each row gives the label, the
  detection confidence (or *added by you*), the roles as small chips, a pencil
  to edit it and a bin to remove it. Hovering a row highlights the box on the
  image.
- **Vectors**: the *process vectors*, each as *Action*, *Eyeline* or *Line
  between participants*, followed by *(yours)* if you drew it, and the two
  participants it links (*nobody* when an end is free). Below the list:
  **Other diagonal lines** (lines that link no one and play no part in the
  classification) and **Dominant direction**.
- **Interpretation**: the text for this metafunction (see
  [Interpretation text and models](#interpretation)).
- **Across metafunctions**: one line each for structure, contact, distance,
  angle, composition and reading path. Click a line to open its tab.

On the image, the layers **Participants**, **Process vectors** and **Diagonal
lines** show the same evidence (see [Layers](#layers)).

## How SemioVis arrives at the label {#representational-rules}

The full rules, with every threshold, are in [the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md)
(*Representational meaning*). In outline:

**Participants.** An object detector finds people, animals and objects
(80 everyday classes). Each box becomes a participant. Faces and bodies are
matched to the person boxes that contain them.

**Vectors.** SemioVis builds three kinds:

- an *action* from an extended arm, found from the body keypoints;
- an *eyeline* from a face turned away from the viewer, in the direction of
  the head;
- a *line* from a strong diagonal edge in the image. Horizontal and vertical
  lines are dropped, since they mostly belong to the setting.

An arm or eyeline *reaches* a participant when its ray runs into another
box. A line counts only when it bridges two boxes, at least one of them a
person or an animal. Only vectors that come from or reach a participant are
**process vectors**; the book requires a vector that links participants for a
narrative (2nd ed. p. 59; 3rd ed. Ch. 2).

**Narrative structures** are checked in this order, the first that applies
winning:

| Label | What SemioVis looks for | Pages |
|---|---|---|
| Bidirectional | Two participants linked by vectors in both directions | 2nd ed. p. 66; 3rd ed. pp. 61–62 |
| Transactional | An action vector from an Actor reaches a Goal | 2nd ed. pp. 64–66; 3rd ed. pp. 60–61 |
| Reactional | An eyeline from a Reacter reaches a Phenomenon | 2nd ed. p. 67; 3rd ed. pp. 62–63 |
| Event | An action vector reaches a Goal but comes from no participant | 3rd ed. p. 60 |
| Non-transactional | Participants emit arms or eyelines that reach nobody | 2nd ed. p. 63; 3rd ed. p. 59 |

**Conceptual structures** are used when no process vector exists, checked in
this order:

| Label | What SemioVis looks for | Pages |
|---|---|---|
| Classificational | Three or more participants of one kind and similar size aligned in a row or column, or five or more of one kind | 2nd ed. p. 79; 3rd ed. pp. 76–80 |
| Analytical | A participant whose box contains at least two smaller ones: the Carrier and its Possessive Attributes | 2nd ed. p. 87; 3rd ed. p. 83 |
| Symbolic | Otherwise; the largest participant is taken as the Carrier | 2nd ed. p. 105; 3rd ed. p. 102 |

The size, angle and distance thresholds behind these tests are SemioVis's
choices: the book gives no numbers.

**Roles.** Actor and Goal come from action vectors, Reacter and Phenomenon
from eyelines, Carrier and Possessive Attribute from the analytical test, and
Carrier alone from the symbolic one. In a non-transactional image the emitter
is Actor (arm) or Reacter (eyeline).

### Processes only you can set {#representational-analyst-only}

Three narrative processes are never assigned automatically, because they
depend on things the detectors do not see:

- **mental**: a thought balloon links a Senser to a thought (2nd ed. p. 68;
  3rd ed. pp. 63–64);
- **verbal** (2nd edition) or **speech** (3rd edition): a speech balloon
  links a Sayer to an utterance (2nd ed. p. 68; 3rd ed. pp. 63–64);
- **conversion**: a chain in which a participant is Goal of one action and
  Actor of the next (2nd ed. pp. 68–70; 3rd ed. pp. 64–65).

Choose them with **Change…** on the **Structure** field. The **Symbolic
Attribute** role is also only set by hand.

> **Note.** With the 3rd edition selected the menu reads *Narrative · speech*;
> with the 2nd, *Narrative · verbal*. The stored code is the same, so projects
> and exports stay comparable across editions.

## Reviewing the label {#representational-review}

There are two ways to correct this tab, and they do different things.

1. **Change the label only.** Use **Change…** on **Structure** and pick
   another value. The participants and vectors stay as they are; the label
   shows *Changed by you* and the automatic value is kept underneath. The
   interpretation is rewritten for your choice.
2. **Correct the evidence.** Add, remove or retype participants and vectors
   (below). SemioVis then recomputes the structure and the roles from your
   version with the same rules as the automatic analysis.

Use the first when the evidence is right but the reading differs (for
example, a mental process); use the second when the machine missed or
invented a participant or a vector.

### Editing the representation {#representational-editing}

The drawing tools at the top left of the image (**Participant**, **Action**,
**Eyeline**, and **Look** to return to panning) are described in [The
representational editor](#editor). In the inspector you can also:

- click the pencil next to a participant to rename it, set its kind
  (**Person**, **Animal**, **Object**) and toggle its roles: **Actor**,
  **Goal**, **Reacter**, **Phenomenon**, **Carrier**, **Possessive
  Attribute**, **Symbolic Attribute**. The legend shows whether the roles are
  *(from the vectors)* or *(set by you)*; **Back to roles from the vectors**
  undoes your choice;
- click the bin next to a participant or a vector to remove it.

Every edit starts a recomputation. The **Edited by you** box summarises what
you changed (for example "1 participant added, 1 vector drawn") and says
*Recomputing the structure…* while it works. The **Structure** field then
shows the status *From your edits*. **Discard** returns to the automatic
participants and vectors.

Roles you set by hand are kept when the structure is recomputed.

![The participant editor open on one row: name, kind and role chips.](img/05-participant-editor.png)

## Typical errors {#representational-errors}

- **Missed participants.** Small, partly hidden or unusual objects (logos,
  drawn figures, products outside the 80 classes) are often not detected.
  An analytical or symbolic reading may then rest on the wrong Carrier. Draw
  the participant.
- **Spurious line vectors.** A diagonal edge (a table, a road, a shadow) that
  happens to bridge a person and an object can produce a transactional label.
  Check the **Vectors** list: if a *Line between participants* is not an
  action, remove it.
- **Eyelines from head pose.** The eyeline follows the head, not the eyes. A
  person looking sideways with the head frontal produces no eyeline; a head
  turned while the eyes look at the lens produces one. Draw or remove
  eyelines as needed.
- **Arms that point by accident.** An outstretched arm resting on something,
  or raised in a gesture to nobody, can be read as an action or a
  non-transactional vector.
- **Group portraits.** Five or more people of similar size are taken as
  classificational even when they interact. Look at the vectors before
  confirming.
- **Event in the 2nd edition.** The rules can assign *event* whichever edition
  is selected; it is a 3rd-edition category (3rd ed. p. 60). If you work with
  the 2nd edition, change it to the label you prefer.
- **Balloons and captions.** Speech and thought balloons are not recognised.
  Set the mental or verbal/speech process yourself.
