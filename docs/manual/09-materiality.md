# Materiality {#materiality}

The **Materiality** tab records how the image was produced and on what
surface it is made or seen (*Reading Images*, Ch. 7, *Materiality and
meaning*). The tab's heading reads **Materiality · Ch. 7**. It is filled by
the compositional analysis and has no interpretation text of its own.

![The Materiality tab for a reproduction of a painting, with the cues listed and the Surface menu.](img/09-materiality-tab.png)

## What the tab shows {#materiality-tab}

- **Production technology**: the suggested class, with **Confirm** and
  **Change…** and the page in the chosen edition.
- **What the file shows**: the cues that led to the suggestion, as plain
  sentences, and one bar per technology showing its share of the evidence.
- **Surface**: a menu you set yourself.

## Production technology {#materiality-technology}

The book distinguishes three classes of production technology (2nd ed.
pp. 217–218; 3rd ed. pp. 227–228):

- **Hand**: made by the hand with hand-held tools (brush, pencil, chisel,
  pen);
- **Recording**: recorded by a more or less automated device (photography,
  film);
- **Synthesizing**: synthesized digitally by modelling what is shown (digital
  graphics, rendering, generated images).

A file cannot say how its image was made, so SemioVis only *suggests* a
class, from cues such as:

- camera data in the file (make, model or exposure), a strong cue for
  recording;
- editing, drawing or image-generation software named in the file, a cue for
  synthesizing;
- dense lines on a plain ground, as in a drawing, engraving or print (hand);
- large areas of perfectly flat colour, and few distinct colours
  (synthesizing);
- fine, even grain as from a camera sensor or scanner (recording).

When no cue applies, recording is assumed as the most common case, and the
cue list says so. The cues and their weights are SemioVis's choices (see
[the rules document](https://github.com/massimoaria/SemioVis/blob/main/docs/theory.md), *Materiality*).

The status next to the label states how strong the evidence is: *Suggested,
fairly clear cues* or *Suggested, weak cues*. After you change it, the
original is shown as *Suggested label*.

### The painting that is a photograph {#materiality-reproductions}

The book stresses that the boundaries are not clear-cut: photographs are
retouched, and paintings reach us as photographs. A reproduced painting is a
photograph or a scan as a file, so SemioVis reads it as recording. Whenever
recording is suggested without camera data, the cue list adds a reminder to
confirm. If what was made is a painting or a drawing, set the technology to
**Hand**.

## Surface {#materiality-surface}

The surface is where the image is made or seen: a wall or a screen favours
public viewing, a page private viewing (3rd ed. p. 230). The file cannot
tell, so SemioVis never sets it. Choose one of **Paper**, **Canvas**,
**Wall**, **Screen**, **Billboard**, **Packaging**, **Textile** or
**Other**, or leave it **Not set**. The book does not fix a list of
surfaces; this one is SemioVis's.

The surface is saved with the project, appears in the report and the
exports, and is one of the fields compared in [Reliability](#reliability),
where only analysts code it.

## Reviewing the tab {#materiality-review}

1. Read **What the file shows**. A suggestion backed only by "no clear cue"
   is a guess.
2. Use what you know about the image's source: where it was published, who
   made it. Write it in **Context for the interpreter** too (see
   [Context](#context)).
3. **Confirm** or **Change…** the technology, then set the **Surface**.

## Typical errors {#materiality-errors}

- **Stripped metadata.** Images downloaded from the web or social media
  usually lose their camera data. A photograph then rests on weak cues such
  as grain.
- **Software tags.** An editing program named in the file points to
  synthesizing even when it only cropped or resized a photograph.
- **Scans of prints and drawings.** Scanner grain can outweigh the line work
  and suggest recording.
- **Smooth digital photographs.** Heavy noise reduction or compression
  removes grain, and large flat areas (sky, studio backdrop) can suggest
  synthesizing.
- **Generated images.** Images made by generative models often look
  photographic and carry no tag; they may be suggested as recording.
