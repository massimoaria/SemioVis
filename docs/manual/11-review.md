# Reviewing and correcting labels {#review}

SemioVis proposes; you decide. Every classification in the Inspector can be
confirmed or changed, and the representational reading can be corrected by
drawing on the image. Your decisions are stored apart from the automatic
results and applied on top of them. This has three consequences:

- running an analysis again, or updating it after a change of settings,
  never loses your review;
- the automatic value is always kept, so you can go back to it;
- reports, exports and the reliability statistics can tell which labels you
  set and which the machine set.

## Confirm or change {#confirm-change}

Each reviewable label shows its name, its value, a status and two buttons.

![A label in the Interactive tab after it was changed: the status Changed by you, the automatic label underneath and the button that restores it.](img/11-changed-label.png)

1. Read the value. For the headline label of a tab (Structure,
   Composition, Production technology) a one-line definition with its page
   in the book follows.
2. Click **Confirm** if the value is right. The status becomes *Confirmed by
   you* and the **Confirm** button disappears.
3. Click **Change…** if it is wrong. A list opens with every value the field
   can take; the automatic one is marked *(automatic)*. Choose a value.
4. The status becomes *Changed by you*, and a line underneath keeps the
   automatic value, for example *Automatic label: Offer*.
5. To undo a change, click the round-arrow button (**Back to the automatic
   label**) next to **Change…**, or choose the value marked *(automatic)* in
   the list. The label returns to *Automatic*, not to *Confirmed*.

A label that you change after confirming it loses the confirmation: it is
*Changed by you* from then on.

### Status words {#status-words}

| Status | Meaning |
|---|---|
| *Automatic* | the value computed by SemioVis, not yet reviewed |
| *Confirmed by you* | you agreed with the automatic value |
| *Changed by you* | you chose a different value |
| *From your edits* | (Structure only) the value follows the participants and vectors you edited; see [The editor](#editor) |
| *Suggested, fairly clear cues* / *Suggested, weak cues* | (Production technology only) the automatic suggestion, with how clear the cues in the file were |

### Which labels can be reviewed {#reviewable-labels}

| Tab | Labels with Confirm and Change… |
|---|---|
| **Representational** | **Structure** |
| **Interactive** | **Gaze** of each face; **Social distance (main figure)**, when a distance could be measured; **Vertical angle**; **Horizontal angle** |
| **Compositional** | **Composition**; **Reading path** |
| **Materiality** | **Production technology** |
| **Text** | **Ideal–Real**; **Given–New**; **Framing between text and picture**; **Most salient element** |

A few things are coded differently:

- **Contact** in the Interactive tab is not set directly. It follows the
  majority of the faces' **Gaze** labels, so change the gaze of the faces.
- **Surface** in the Materiality tab is a plain list (**Not set**, Paper,
  Canvas, Wall, Screen, Billboard, Packaging, Textile, Other). The file
  cannot tell the surface, so there is no automatic value to confirm.
- The **Image–text relation** in the Text tab (**Status**, **Logico-semantic
  relation**, **Barthes**) has no automatic value either. You choose each one
  from its list, or ask a model with **Suggest** and then **Accept** or
  **Dismiss** its proposal. See [Text and image](#text).
- The **Coding orientation** in the Interactive tab is a setting, not a
  label: changing it analyses the image again. See
  [Coding orientation](#coding-orientation).
- Colour has no reviewable labels: its features are measurements.

Categories that SemioVis never detects are reached through **Change…**. The
**Structure** list contains every narrative and conceptual type, including
mental, speech (verbal in the 2nd edition) and conversion processes, which
only you can set. In the 3rd edition the **Composition** list still offers
*Centred · circular (2nd ed.)*, marked as a 2nd-edition category.

### The interpretation follows your changes {#rewrite}

When you change a label, SemioVis sends the corrected result to the
interpretation engine and the text of that metafunction is rewritten in
your terms. While it is being written the text is greyed out; when it is
done the card says *Rewritten after your changes.* If the engine cannot
write it, the card says *Could not rewrite the text after your changes.*;
click **Regenerate** to try again.

Two kinds of field do not trigger a rewrite, because they are not part of
any interpretation text:

- the materiality fields: **Production technology** and **Surface**;
- the image–text relation fields: **Status**, **Logico-semantic relation**
  and **Barthes**.

The four placement labels of the verbal text (**Ideal–Real**, **Given–New**,
**Framing between text and picture**, **Most salient element**) belong to
the compositional reading, so changing them rewrites the compositional
text.

Confirming a label never rewrites anything: the text already agrees with
it.

> **Note.** If you go back to the automatic value for every changed field of
> a metafunction, its rewritten text is dropped and the original text
> returns.

### Where the review appears {#review-appears}

- **Report view**: *Your review: N labels changed, M confirmed*, followed by
  a summary of your edits to participants and vectors. The report marks which
  labels you set and which the machine set. See [Reports](#reports).
- **Corpus**: the **Review** column and filter (*Automatic*, *Confirmed*,
  *Changed by you*). See [The corpus table](#corpus-table).
- **CSV export**: the columns `review`, `changed_fields` and
  `editor_changes`. See [Exports](#exports).
- **Project files** keep every confirmation, change and edit, and the
  rewritten texts. See [Projects and second coders](#projects).
- **Reliability** counts, by default, only the labels a coder confirmed or
  changed. See [Reliability](#reliability).

## The editor: participants, vectors and eyelines {#editor}

The representational reading depends on what the detectors found: a missed
participant or a missed arm can turn a transactional image into a
non-transactional one. Instead of only overriding the **Structure** label,
you can correct the evidence it is computed from. After each edit SemioVis
recomputes the structure and the roles with the same rules as the automatic
analysis, and rewrites the representational text.

The editor works on the **Representational** tab. A toolbar appears at the
top left of the image:

| Tool | Use |
|---|---|
| **Look** | the normal mode: scroll to zoom, drag to pan |
| **Participant** | drag a box around a participant the machine missed |
| **Action** | drag from the Actor to the Goal: an arm, a tool, a line of movement |
| **Eyeline** | drag from the Reacter's eyes to what they look at |

While a drawing tool is active, a hint under the toolbar repeats what to do.
Press **Esc** to stop drawing and return to **Look**. A short click does
nothing: only a drag draws.

![The editing toolbar with the Action tool selected, ready to draw a vector from one participant to another.](img/11-editor.png)

### Adding a participant {#add-participant}

1. Select **Participant** (or click **Start** in the hint under the
   Structure label).
2. Drag a box around the person, animal or object.
3. The new participant appears in the **Participants** list as
   *participant*, marked *added by you*. It is a person by default.
4. Click its pencil icon to give it a name and a kind (**Person**,
   **Animal**, **Object**). Press Enter or click elsewhere to keep the name.

### Drawing an action or an eyeline {#draw-vector}

1. Select **Action** or **Eyeline**.
2. Press on the participant the vector starts from (the Actor, or the
   Reacter's eyes) and drag to the participant it reaches (the Goal, or the
   Phenomenon). Release.
3. The vector is linked to the participant under its start point and to the
   one under its end point. Where boxes overlap, the smallest box under the
   point is used. A vector that ends on no participant has no Goal or
   Phenomenon, as in a non-transactional action.
4. The vector appears in the **Vectors** list as *Action (yours)* or
   *Eyeline (yours)*, with the two participants it links.

Draw the participants first, then the vectors between them.

### Removing, renaming and setting roles {#edit-participants}

In the **Participants** list:

- the pencil icon opens the participant's editor: name, kind and **Roles**;
- the bin icon removes the participant. Vectors that pointed at it lose that
  end.

In the **Vectors** list, the bin icon removes a vector, automatic or drawn.

The roles (Actor, Goal, Reacter, Phenomenon, Carrier, Possessive Attribute,
Symbolic Attribute) normally follow from the vectors, and the editor says
*Roles (from the vectors)*. Click a role to switch it on or off: from then
on the participant's roles are *set by you* and are kept when the structure
is recomputed. **Back to roles from the vectors** returns to the computed
roles.

### Following and discarding your edits {#discard-edits}

After the first edit, a box under the Structure label reads **Edited by
you**, with a summary such as *1 participant added, 1 vector drawn*, and the
state of the recomputation: *Recomputing the structure…*, *Structure and
roles follow your edits.*, or, if it failed, *The structure could not be
recomputed; edit again to retry.* The Structure label shows the status *From
your edits*.

**Discard** throws away all the edits and returns to the automatic
participants and vectors. It cannot be undone.

Edits and label changes combine: the edits are applied first, then any value
you chose with **Change…** for the Structure. If you change the Structure by
hand, that value wins over the one recomputed from your edits.

The edits are listed in the report, in the `editor_changes` column of the
CSV, and in the participants CSV, where participants you drew have
`added_by_analyst` set to 1.
