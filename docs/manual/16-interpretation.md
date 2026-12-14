# Interpretation text and models {#interpretation}

Each of the three metafunctions comes with a short interpretation text, shown
in the **Interpretation** card at the bottom of the **Representational**,
**Interactive** and **Compositional** tabs. The text puts the labels and
measurements into words, in the terms of the edition you chose. It is a
draft to read critically: it is written from the same automatic evidence as
the labels, and a language model can add things the image does not show.

The labels never depend on the text. SemioVis computes every label with its
own rules and vision models; the text only describes them.

## The Interpretation card {#interpretation-card}

- The text itself.
- **Regenerate**: writes the text again. Before you have changed any label
  this runs the metafunction's analysis again; after a change it rewrites
  the text from your corrected labels.
- *Rewritten after your changes.* appears when the text follows your review;
  *Could not rewrite the text after your changes.* when the rewrite failed.
- A line naming the engine that wrote this text, for example *Written on
  this computer by the local model · nothing sent online.* or *Written by
  Google Gemini (cloud): the extracted features and the image were sent to
  the provider.* When a language model was chosen but none answered, the
  line says the text was written from rules and why, for example *Written
  from rules on this computer: Anthropic Claude, the chosen engine, did not
  answer.* Texts from projects saved with SemioVis 2.1 or earlier do not
  record the engine: for them the line describes the setting.

When you change a label with **Change…**, the text of that metafunction is
rewritten automatically (see [Confirming and changing a
label](#confirm-change)). Materiality fields and the image–text relation do
not enter any text, so changing them rewrites nothing.

![The Interpretation card after a label was changed, showing the rewritten-text note and the engine line.](img/16-interpretation-card.png)

## The engines {#engines}

SemioVis can write the text with three kinds of engine. With the default
setting it tries them in this order and uses the first that answers:

1. **The local model**: a vision-language model (Qwen3.5) running on your
   computer, if you have downloaded it in **Models**. Nothing leaves your
   computer.
2. **A cloud model**, if you have entered your own API key in Settings:
   Anthropic Claude, OpenAI, Google Gemini or Mistral, tried in that order
   among those with a key. The image and the measured features are sent to
   that provider (see [What is sent](#interpretation-sent)).
3. **Rules**: a structured text assembled from the labels by SemioVis
   itself, always available, on your computer.

If an engine fails (no answer, an error, a timeout), the next one is tried;
you always get a text.

The header of the window shows the state of the local model in a small
button: *Local model ready*, *Starting local model*, *Downloading model …%*,
*No local model*, or *Rule-based text* when the engine is set to rules.
Click it to open **Models**.

### Choosing the engine {#interpretation-engine}

In **Settings**, under **Interpretation**, the **Engine** menu offers:

- **Best available (local model, then cloud, then rules)**: the default
  order above.
- **Local model only**.
- **Rules only (fast, no model)**.
- **Anthropic Claude (cloud, key needed)**, **Google Gemini (cloud, key
  needed)**, **OpenAI (cloud, key needed)**, **Mistral (cloud, key
  needed)**: one provider only.

With a single engine chosen, the rule-based text is still the fallback if
that engine cannot answer; the card then says so. Choose **Rules only** when you need texts that
are identical every time, or when the image must not be processed by any
language model.

The same engine setting serves the **Suggest** button of the **Text** tab
(see [The Suggest button](#text-suggest)). With **Rules only** there is no
suggestion.

### The rule-based text {#interpretation-rules}

The rules turn each label into one or more sentences in the book's terms,
for example the structure and the roles, the contact and the distance, or
the composition and the reading path, and add the verbal text when present.
They are written in 2nd-edition terms and rewritten for the 3rd edition when
it is selected. They do not look at the image beyond the measurements and
cannot notice anything the labels miss.

### What a language model is asked {#interpretation-prompt}

Local and cloud models receive the same request: the measured features of
the metafunction as structured data, the text you wrote in **Context for the
interpreter** (see [Context](#context)), a note on which edition's terms to
use, and instructions to write about 150 to 200 words of academic prose in the
interface language (see [Language](#language)),
treating the features as cues that may be wrong. The analysis request also
includes the image.

## What is sent to a cloud provider {#interpretation-sent}

Only when a cloud engine writes the text does anything leave your computer.
For each metafunction, one request goes to the provider with:

- **at analysis**: the image, as a JPEG of the copy SemioVis analyses (at
  most 1600 px on the long side), the measured features of that metafunction
  (labels, participant names and boxes, vector counts, zone salience,
  framing counts; for the compositional text also the first verbal-text
  blocks, up to 600 characters), your context text, and the instructions;
- **after you change a label**: the corrected features, your context text
  and the instructions, without the image.

Analysing one image with a cloud engine therefore sends the image up to
three times, once per metafunction. **Suggest** in the **Text** tab sends one
further request (see [What is sent when a cloud model
answers](#text-suggest-privacy)).

The file name, the project file, your other images and your API keys for
other providers are not sent. Each provider's own terms apply to what it
receives.

> **Note.** In the default mode, the engine line of the card reads *Written
> by the best engine available: …* when the local model is not running. If
> you have entered a cloud key, that means the cloud model is used. Choose
> **Local model only** or **Rules only** if images must stay on your
> computer.

## Adding a cloud key {#interpretation-keys}

1. Open **Settings** (the gear at the bottom of the left rail).
2. Under **Interpretation**, find the provider's field: **Anthropic**,
   **Google Gemini**, **OpenAI** or **Mistral**. The **get a key** link next
   to each opens the provider's page for creating one.
3. Paste the key and click **Save**.

Keys are stored in the operating system's credential store (Keychain on
macOS, Credential Manager on Windows), not in a file, and are handed only to
SemioVis's own analysis engine on your computer, which uses them to call the
provider. They are never written to project files or exports. To remove a
key, empty its field and click **Save**.

If the credential store refuses the key, the dialog says *The API keys could
not be stored in the system keychain.*

The cloud models used in this version are Claude Opus 5.5 (Anthropic),
GPT-4o (OpenAI), Gemini 2.5 Flash (Google) and Mistral Small (Mistral). Use
of a provider is billed to your key by that provider.

## Models {#models}

The **Models** view lists the models SemioVis runs on your computer. Its
first line states the principle: images never leave the computer unless you
choose a cloud interpreter.

![The Models view with the 4B model recommended for this computer and the image-analysis models loaded.](img/16-models-view.png)

### The local language model {#models-local}

The card **Interpretation · local language model** shows the state of the
model (*Not running*, *Downloading*, *Starting*, *Ready* or *Error*) and how
much memory the computer has. Two variants are offered:

| Variant | Download | Use |
|---|---|---|
| **Qwen3.5 4B (best quality, 16 GB RAM recommended)** | 3.4 GB | Better texts; needs more memory |
| **Qwen3.5 2B (faster, for 8 GB RAM)** | 1.9 GB | Faster, for computers with less memory |

The variant suited to your computer is marked *recommended here*: the 4B
model on computers with 16 GB of memory or more, the 2B model below. The
memory shown is the installed memory, as the computer's maker states it. Both are released by
the Qwen team under the Apache-2.0 licence.

To install one:

1. Open **Models** and click **Download** next to the variant.
2. A progress bar shows the download. **Cancel** stops it; a later
   **Download** resumes from where it stopped.
3. When the download is complete, its integrity is checked, the model starts
   (*Starting*) and after a short wait is *Ready*. The variant is marked
   *Installed* and *in use*.

From then on the model starts in the background each time SemioVis starts.
The files are downloaded from Hugging Face, only when you click
**Download**.

To free disk space, click **Remove** next to an installed variant and confirm:
its files are deleted from the computer. If it was the model in use, the
other variant becomes the one in use if it is installed; otherwise the texts
come from a cloud engine or from the rules. You can download it again at any
time.

If the view says *The model runner is not part of this build*, this copy of
SemioVis cannot run a local model: the texts come from rules or a cloud
engine.

A local model needs time and memory: writing the three texts for an image
can take from a few seconds to a minute or more, depending on the computer.

### The vision models {#models-vision}

The card **Image analysis** lists the models behind the labels, with a dot
that shows whether each is loaded. All ship with the app and run on your
computer.

| Line in Models | Model | Licence | Used for |
|---|---|---|---|
| **Objects and participants** | YOLOX-s | Apache-2.0 | Participants (80 object classes) |
| **People and body pose** | RTMO-s | Apache-2.0 | Bodies and keypoints: arm vectors, shots, torso rotation |
| **Faces and head pose** | YuNet | MIT | Faces and head pose: gaze, eyelines, angles |
| **Facial expressions** | FER+ | MIT | The expression shown for each face |
| **Depth** | MiDaS v2.1 small | MIT | Foreground share in salience |
| **Verbal text (OCR)** | PP-OCRv6 small | Apache-2.0 | The **Text** tab |
| **Learned saliency (optional)** | UNISAL | Apache-2.0 | The learned saliency method |

UNISAL is optional and may be missing from a build; the other saliency
methods do not need it (see [Salience and the saliency
map](#compositional-salience)). Lines, colour and the other saliency methods
are computed directly from the pixels, without a model.

SemioVis itself is released under the MIT licence; every bundled model is
under Apache-2.0 or MIT.
