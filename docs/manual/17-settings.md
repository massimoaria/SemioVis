# Settings {#settings}

Open the Settings dialog with the **Settings** icon at the bottom of the
rail, or with **Change…** under **Analysis settings** in the Layers panel.
The dialog has two groups, **Analysis** and **Interpretation**; the
first also holds the interface **Language**. Changes take
effect when you click **Save**; **Cancel** or the cross closes the dialog
without saving.

![The Settings dialog with the Analysis and Interpretation groups.](img/17-settings.png)

Settings are kept on your computer between sessions. API keys are kept
separately, in the system credential store (see [API keys](#api-keys)).

## Analysis {#settings-analysis}

These five settings change the results. Each result remembers the settings
it was computed with. When you save a change:

- the image on screen is analysed again;
- the other images are brought up to date when you open them.

Your confirmations and changes are kept and applied to the new results.
The dialog itself notes: *Changing these updates the open image; other
images are updated when you open them.*

| Setting | Affects |
|---|---|
| **Edition of Reading Images** | every analysis (terms, page references, interpretation text) |
| **Reading direction** | compositional (and colour, materiality, text) |
| **Coding orientation** | interactive |
| **Grid** | compositional (and colour, materiality, text) |
| **Saliency** | compositional (and colour, materiality, text) |

Project files record these five settings, and opening a project adopts them
(see [Opening a project](#open-project)).

### Language {#language}

**Language**, at the top of the group, sets the language of the interface,
the interpretation texts and the reports: English, Italiano, Français or
Español. On first launch SemioVis follows the system language. It is not one
of the five settings above: it does not change any label, so results are not
analysed again. Interpretation texts written in another language are
rewritten in the new one when you open their image. The book's
methodological terms (Given–New, demand, Actor, social distance …) stay in
English in every language, as researchers cite them; CSV and JSON exports and project files keep the English codes, so files from
analysts working in different languages can be compared.

### Edition {#edition}

**Edition of Reading Images** chooses the edition SemioVis follows:

- **3rd edition (2021): validity, oppositional** (default);
- **2nd edition (2006): modality, polarized**.

The edition changes:

- the terms in the interface, the interpretation texts and the reports:
  *validity* for modality, *oppositional* for polarized, *speech* for the
  verbal process;
- the page references given next to labels and in reports;
- one rule: the 3rd edition no longer counts *circular* as a type of
  composition, only as a shape of the reading path (3rd ed. p. 215). The
  colour feature *luminosity* is discussed in the 3rd edition only.

The codes in CSV and JSON exports do not change with the edition (see
[How values are written](#csv-values)). For the differences in detail, see
[Two editions of the book](#editions) and the chapters on each
metafunction.

### Reading direction {#reading-direction}

**Reading direction** is **Left → right** (default) or **Right → left
(Arabic, Hebrew)**. The book reads the left of a horizontally polarized
composition as Given and the right as New (2nd ed. p. 181; 3rd ed.
pp. 185–190), a reading tied to left-to-right writing. With **Right → left**
the two sides are swapped. Use it for images made for readers of
right-to-left scripts.

### Coding orientation {#coding-orientation}

**Coding orientation** sets the standard against which validity (modality)
is judged (2nd ed. pp. 165–166; 3rd ed. pp. 159–165):

- **Naturalistic** (default): how closely the image matches what one would
  see with the naked eye, as in news photography;
- **Sensory**: the pleasure principle of advertising, food and fashion
  imagery, where intensified colour raises validity;
- **Technological**: the practical usefulness of a diagram or blueprint;
- **Abstract**: the scientific or artistic orientation, where reduction to
  essentials raises validity.

The same setting is offered as **Coding orientation** under the validity
profile in the Interactive tab, where it takes effect at once, without the
dialog. See [Interactive meaning](#interactive).

### Grid {#grid}

**Grid** divides the image into **3 × 3** (default) or **2 × 2** zones. The
zones are used for the **Information value by zone** panel, the **Semiotic
grid** layer, the colour temperature by zone and the zones CSV. The
composition type itself is decided on thirds of the saliency map whichever
grid you choose. See [Compositional meaning](#compositional).

### Saliency {#saliency}

**Saliency** chooses how the saliency map is computed. The map drives
salience, information value by zone and the reading path.

- **Spectral residual** (default): a fast measure of what stands out from
  the rest of the image.
- **Itti–Koch**: the classic model combining contrasts of intensity, colour
  and orientation.
- **Learned (UNISAL eye-tracking)**: a neural network trained on
  eye-tracking data. It is an optional model: when it is not included in
  your installation, SemioVis uses spectral residual instead and the
  **Compositional** tab says so. **Models** shows whether *Learned saliency
  (optional)* is loaded.

## Interpretation {#settings-interpretation}

### Engine {#engine}

**Engine** chooses who writes the interpretation texts:

| Option | Behaviour |
|---|---|
| **Best available (local model, then cloud, then rules)** | default: the local model if it is running, else the first cloud provider with a key, else rules |
| **Local model only** | the local model; rules if it is not running |
| **Rules only (fast, no model)** | rule-based text, written on this computer |
| **Anthropic Claude (cloud, key needed)** | Claude, with your Anthropic key |
| **Google Gemini (cloud, key needed)** | Gemini, with your Google key |
| **OpenAI (cloud, key needed)** | OpenAI, with your OpenAI key |
| **Mistral (cloud, key needed)** | Mistral, with your Mistral key |

Whatever the choice, if the chosen engine does not answer, the text is
written from rules, so there is always a text. The same engines are used for
the **Suggest** button of the image–text relation (see [Text and
image](#text)); **Rules only** turns suggestions off. See [Interpretation
text](#interpretation).

The header's status button shows **Rule-based text** when the engine is set
to rules only.

### API keys {#api-keys}

Four fields hold your own keys for **Anthropic**, **Google Gemini**,
**OpenAI** and **Mistral**. Each has a **get a key** link to the provider's
key page. All are optional.

- Cloud engines send the image, the measured features and your context to
  the provider. The dialog says so: *Cloud engines send the extracted
  features and the image to the provider.*
- Keys are kept on this computer, in the system credential store (Keychain
  on macOS, Credential Manager on Windows), and sent only to the analysis
  engine running on your computer. They are never written to project files
  or exports.
- To remove a key, clear its field and click **Save**.

If the keys cannot be stored, the dialog shows *The API keys could not be
stored in the system keychain.* and stays open. If the analysis engine does
not receive the new settings, it shows *Saved here, but the analysis engine
did not receive the change. It will be sent again at the next start.*
