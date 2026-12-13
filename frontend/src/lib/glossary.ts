/**
 * The book the app follows: Kress & van Leeuwen, Reading Images, 2nd ed.
 * (2006) or 3rd ed. (2021). Each category has a one-line definition and the
 * pages where each edition defines it (2nd ed. checked against its index;
 * 3rd ed. against its index and body text).
 *
 * The 3rd edition renames modality "validity", the polarized composition
 * "oppositional" and the verbal process a "speech" process, adds the "event"
 * (a Goal without an Actor) and drops circular as a type of composition.
 */
import { useStore } from '../store/analysisStore'
import type { Edition } from '../types/analysis'

const DEF: Record<string, string> = {
  'narrative:transactional': 'A vector runs from an Actor to a Goal: someone does something to someone or something.',
  'narrative:non_transactional': 'An Actor emits a vector that points at no identifiable Goal.',
  'narrative:bidirectional': 'Two participants act on each other; each is both Actor and Goal.',
  'narrative:reactional': 'The vector is an eyeline: a Reacter looks at a Phenomenon.',
  'narrative:mental': 'A thought balloon links a Senser to the content of a thought.',
  'narrative:verbal': 'A speech balloon links a Sayer to an utterance.',
  'narrative:conversion': 'A participant is Goal of one action and Actor of the next, a relay.',
  'narrative:event': 'A vector reaches a Goal but no Actor is shown: something happens, nobody is seen doing it.',
  'conceptual:classificational': 'Participants shown as members of one class, often evenly spaced and alike.',
  'conceptual:analytical': 'A Carrier and its parts, the Possessive Attributes: a part–whole structure.',
  'conceptual:symbolic': 'What a participant is or means, through a salient Symbolic Attribute.',
  demand: 'The represented participant looks at the viewer and asks something of them.',
  offer: 'No gaze at the viewer: participants are offered as items of information to contemplate.',
  intimate: 'Head and face only: the distance of intimate relations.',
  personal: 'Head and shoulders to the waist: the distance of friends.',
  social: 'The whole figure, or most of it: the distance of impersonal business.',
  public: 'The whole figure with space around it: the distance between strangers.',
  very_public: 'Several figures, small in their setting: the most impersonal distance.',
  high: 'Seen from above: the viewer has power over the participant.',
  eye_level: 'Seen at eye level: viewer and participant are equals.',
  low: 'Seen from below: the participant has power over the viewer.',
  frontal: 'Seen from the front: the viewer is involved, “part of our world”.',
  oblique: 'Seen at an angle: detachment, “not part of our world”.',
  'centred:centre_margin': 'A Centre holds the nucleus of information; the Margins depend on it.',
  'centred:circular': 'Elements are arranged around the Centre on all sides.',
  'centred:triptych': 'A Mediator in the centre bridges two side elements.',
  // Colour (ch. 7): the distinctive features and their meaning potential.
  'colour:value': 'From light to dark: the grey scale, on which every culture builds meanings of light and darkness.',
  'colour:saturation': 'From intense to pale or drained: degrees of emotional intensity, from exuberant to subdued.',
  'colour:purity': 'From pure to hybrid: “Mondrian” primaries signify modernity, pale mixed tints postmodern hybridity.',
  'colour:modulation': 'From flat to modulated: flat colour is generic, an essential quality; modulated colour is specific, as actually seen.',
  'colour:differentiation': 'From monochrome to a varied palette: exuberance and adventurousness, or restraint.',
  'colour:hue': 'From blue to red: the red end is warmth, energy, foregrounding; the blue end cold, calm, distance.',
  'colour:transparency': 'From transparent to opaque: transparent colour seems lighter, less material, lying like a film over a surface.',
  'colour:luminosity': 'Colour that glows from within, as on a screen; lustre, its reflective cousin, makes surfaces “light up”.',
  // Materiality (ch. 7): production technologies.
  hand: 'Made by the hand with hand-held tools: brush, pencil, chisel, pen.',
  recording: 'Recorded by a more or less automated device of the eye: photography, film.',
  synthesizing: 'Synthesized digitally by modelling what is shown: digital graphics, rendering, generated images.',
  'polarized:given_new': 'Left is Given, the familiar point of departure; right is New, the message.',
  'polarized:ideal_real': 'Top is Ideal, the generalised promise; bottom is Real, specific and practical.',
  'polarized:given_new+ideal_real': 'Both axes at work: Given–New across, Ideal–Real down.',
  // Verbal text and image (Barthes, discussed in ch. 1)
  anchorage: 'The text fixes which of the picture’s possible meanings is meant.',
  relay: 'Text and picture complement each other, each carrying part of the message.',
}

const DISTANCE = ['intimate', 'personal', 'social', 'public', 'very_public']

const PAGES: Record<Edition, Record<string, string>> = {
  '2nd': {
    'narrative:transactional': 'pp. 64–66',
    'narrative:non_transactional': 'p. 63',
    'narrative:bidirectional': 'p. 66',
    'narrative:reactional': 'p. 67',
    'narrative:mental': 'p. 68',
    'narrative:verbal': 'p. 68',
    'narrative:conversion': 'pp. 68–70',
    'conceptual:classificational': 'p. 79',
    'conceptual:analytical': 'p. 87',
    'conceptual:symbolic': 'p. 105',
    no_vector: 'p. 59',
    demand: 'p. 118',
    offer: 'pp. 119–120',
    ...Object.fromEntries(DISTANCE.map((d) => [d, 'pp. 124–129'])),
    high: 'p. 140', eye_level: 'p. 140', low: 'p. 140',
    frontal: 'p. 136', oblique: 'p. 136',
    validity_markers: 'pp. 160–161',
    coding: 'pp. 165–166',
    'centred:centre_margin': 'pp. 194–196',
    'centred:circular': 'p. 209',
    'centred:triptych': 'pp. 198–200',
    'polarized:given_new': 'p. 181',
    'polarized:ideal_real': 'pp. 186–187',
    'polarized:given_new+ideal_real': 'p. 197',
    salience: 'p. 202',
    framing: 'pp. 203–204',
    reading_path: 'pp. 204–208',
    'colour:value': 'p. 233', 'colour:saturation': 'pp. 233–234', 'colour:purity': 'p. 234',
    'colour:modulation': 'p. 234', 'colour:differentiation': 'pp. 234–235', 'colour:hue': 'p. 235',
    colour_features: 'pp. 233–235',
    hand: 'pp. 217–218', recording: 'pp. 217–218', synthesizing: 'pp. 217–218', technology: 'pp. 217–218',
    // Verbal text as an element of composition (ch. 6) and Barthes (ch. 1)
    verbal_composition: 'pp. 177–178', verbal_ideal_real: 'pp. 186–187', verbal_given_new: 'p. 183',
    verbal_framing: 'p. 178', verbal_salience: 'p. 205', barthes: 'p. 18',
    anchorage: 'p. 18', relay: 'p. 18',
  },
  '3rd': {
    'narrative:transactional': 'pp. 60–61',
    'narrative:non_transactional': 'p. 59',
    'narrative:bidirectional': 'pp. 61–62',
    'narrative:reactional': 'pp. 62–63',
    'narrative:mental': 'pp. 63–64',
    'narrative:verbal': 'pp. 63–64',
    'narrative:conversion': 'pp. 64–65',
    'narrative:event': 'p. 60',
    'conceptual:classificational': 'pp. 76–80',
    'conceptual:analytical': 'p. 83',
    'conceptual:symbolic': 'p. 102',
    demand: 'p. 117',
    offer: 'pp. 118–119',
    ...Object.fromEntries(DISTANCE.map((d) => [d, 'pp. 123–129'])),
    high: 'pp. 138–140', eye_level: 'pp. 138–140', low: 'pp. 138–140',
    frontal: 'pp. 133–138', oblique: 'pp. 133–138',
    validity_markers: 'pp. 156–158',
    coding: 'pp. 159–165',
    'centred:centre_margin': 'pp. 198–202',
    'centred:triptych': 'pp. 202–204',
    'polarized:given_new': 'pp. 185–190',
    'polarized:ideal_real': 'pp. 190–198',
    'polarized:given_new+ideal_real': 'pp. 202–203',
    salience: 'p. 211',
    framing: 'pp. 204–210',
    reading_path: 'pp. 211–215',
    'colour:value': 'p. 245', 'colour:saturation': 'p. 245', 'colour:purity': 'pp. 245–246',
    'colour:modulation': 'p. 246', 'colour:transparency': 'p. 246', 'colour:luminosity': 'pp. 246–247',
    'colour:differentiation': 'p. 247', 'colour:hue': 'p. 247',
    colour_features: 'pp. 244–247',
    hand: 'pp. 227–228', recording: 'pp. 227–228', synthesizing: 'pp. 227–228', technology: 'pp. 227–228',
    surface: 'p. 230',
    // Given/New for picture and text is stated in the 2nd edition only (p. 183).
    verbal_composition: 'pp. 182–184', verbal_ideal_real: 'pp. 190–191',
    verbal_framing: 'pp. 183, 204–208', verbal_salience: 'pp. 211–215', barthes: 'pp. 20–21',
    anchorage: 'pp. 20–21', relay: 'pp. 20–21',
  },
}

const NOTE_3RD: Record<string, string> = {
  'centred:circular': 'The 3rd edition no longer counts circular as a type of composition, only as a reading-path shape (p. 215).',
}

/** Page reference for a concept, e.g. "pp. 64–66", or "" when unknown. */
export const pageOf = (key: string, ed: Edition) => PAGES[ed][key] ?? ''

/** " (pp. 64–66)" or "". */
export const cite = (key: string, ed: Edition) => (pageOf(key, ed) ? ` (${pageOf(key, ed)})` : '')

/** Definition followed by its page, or the edition's note. */
export function gloss(key: string, ed: Edition): string | undefined {
  if (ed === '3rd' && NOTE_3RD[key]) return NOTE_3RD[key]
  const d = DEF[key]
  if (!d) return undefined
  const p = pageOf(key, ed)
  return p ? `${d.slice(0, -1)} (${p}).` : d
}

const RENAMES_3RD: Record<string, string> = {
  Modality: 'Validity', modality: 'validity',
  Polarized: 'Oppositional', polarized: 'oppositional',
  verbal: 'speech', Verbal: 'Speech',
}

/** A term in the edition's wording: term('Modality', '3rd') = 'Validity'. */
export const term = (word: string, ed: Edition) => (ed === '3rd' ? RENAMES_3RD[word] ?? word : word)

/** Edition-aware helpers for components. */
export function useBook() {
  const ed = useStore((s) => s.settings.edition)
  return {
    ed,
    t: (w: string) => term(w, ed),
    cite: (k: string) => cite(k, ed),
    gloss: (k: string) => gloss(k, ed),
  }
}
