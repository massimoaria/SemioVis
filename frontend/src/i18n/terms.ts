/**
 * The book's terms in the four languages: [English, Italian, French, Spanish].
 * Renderings follow docs/i18n/terminology.md (sources there). A key with
 * "@3rd" is the 3rd edition's wording of the same concept (validity,
 * oppositional, speech process).
 *
 * Terms are stored in running-text case; capitalised roles (Actor, Given …)
 * keep their capital, as in the book. Use cap() for an option label.
 */
import { lang } from '.'
import type { Lang } from './core'
import type { Edition } from '../types/analysis'

type Row = readonly [en: string, it: string, fr: string, es: string]

export const TERMS: Record<string, Row> = {
  // Metafunctions and tabs
  'meta:representational': ['representational', 'rappresentazionale', 'représentationnelle', 'representacional'],
  'meta:interactive': ['interactive', 'interattiva', 'interactive', 'interactiva'],
  'meta:compositional': ['compositional', 'composizionale', 'compositionnelle', 'composicional'],
  'meta:colour': ['colour', 'colore', 'couleur', 'color'],
  'meta:materiality': ['materiality', 'materialità', 'matérialité', 'materialidad'],
  'meta:text': ['text', 'testo', 'texte', 'texto'],

  // Representational (ch. 2–3)
  narrative: ['narrative', 'narrativo', 'narrative', 'narrativo'],
  conceptual: ['conceptual', 'concettuale', 'conceptuelle', 'conceptual'],
  transactional: ['transactional', 'transazionale', 'transactionnel', 'transaccional'],
  non_transactional: ['non-transactional', 'non transazionale', 'non transactionnel', 'no transaccional'],
  bidirectional: ['bidirectional', 'bidirezionale', 'bidirectionnel', 'bidireccional'],
  reactional: ['reactional', 'di reazione', 'réactionnel', 'de reacción'],
  event: ['event', 'evento', 'événement', 'acontecimiento'],
  mental: ['mental', 'mentale', 'mental', 'mental'],
  verbal: ['verbal', 'verbale', 'verbal', 'verbal'],
  'verbal@3rd': ['speech', 'di parola', 'de parole', 'de habla'],
  conversion: ['conversion', 'conversione', 'conversion', 'conversión'],
  classificational: ['classificational', 'classificatorio', 'classificatoire', 'clasificatorio'],
  analytical: ['analytical', 'analitico', 'analytique', 'analítico'],
  symbolic: ['symbolic', 'simbolico', 'symbolique', 'simbólico'],
  process: ['process', 'processo', 'processus', 'proceso'],
  processes: ['processes', 'processi', 'processus', 'procesos'],
  participant: ['participant', 'partecipante', 'participant', 'participante'],
  participants: ['participants', 'partecipanti', 'participants', 'participantes'],
  vector: ['vector', 'vettore', 'vecteur', 'vector'],
  eyeline: ['eyeline', 'linea dello sguardo', 'ligne du regard', 'línea de la mirada'],
  vectors: ['vectors', 'vettori', 'vecteurs', 'vectores'],
  Actor: ['Actor', 'Attore', 'Acteur', 'Actor'],
  Goal: ['Goal', 'Meta', 'But', 'Meta'],
  Reacter: ['Reacter', 'Reagente', 'Réacteur', 'Reactor'],
  Phenomenon: ['Phenomenon', 'Fenomeno', 'Phénomène', 'Fenómeno'],
  Senser: ['Senser', 'Percettore', 'Ressenteur', 'Experimentador'],
  Sayer: ['Sayer', 'Dicente', 'Locuteur', 'Hablante'],
  Carrier: ['Carrier', 'Portatore', 'Porteur', 'Portador'],
  'Possessive Attribute': ['Possessive Attribute', 'Attributo possessivo', 'Attribut possessif', 'Atributo posesivo'],
  'Possessive Attributes': ['Possessive Attributes', 'Attributi possessivi', 'Attributs possessifs', 'Atributos posesivos'],
  'Symbolic Attribute': ['Symbolic Attribute', 'Attributo simbolico', 'Attribut symbolique', 'Atributo simbólico'],

  // Interactive (ch. 4)
  demand: ['demand', 'domanda', 'demande', 'demanda'],
  offer: ['offer', 'offerta', 'offre', 'oferta'],
  contact: ['contact', 'contatto', 'contact', 'contacto'],
  'social distance': ['social distance', 'distanza sociale', 'distance sociale', 'distancia social'],
  intimate: ['intimate', 'intima', 'intime', 'íntima'],
  personal: ['personal', 'personale', 'personnelle', 'personal'],
  social: ['social', 'sociale', 'sociale', 'social'],
  public: ['public', 'pubblica', 'publique', 'pública'],
  very_public: ['very public', 'molto pubblica', 'très publique', 'muy pública'],
  extreme_close_up: ['extreme close-up', 'primissimo piano', 'très gros plan', 'primerísimo primer plano'],
  close_up: ['close-up', 'primo piano', 'gros plan', 'primer plano'],
  medium_close: ['medium close', 'mezzo primo piano', 'plan rapproché', 'plano medio corto'],
  medium: ['medium', 'piano medio', 'plan moyen', 'plano medio'],
  medium_long: ['medium long', 'figura intera', 'plan américain', 'plano americano'],
  long: ['long', 'campo medio', 'plan d’ensemble', 'plano general'],
  very_long: ['very long', 'campo lungo', 'plan général', 'gran plano general'],
  attitude: ['attitude', 'atteggiamento', 'attitude', 'actitud'],
  power: ['power', 'potere', 'pouvoir', 'poder'],
  involvement: ['involvement', 'coinvolgimento', 'implication', 'implicación'],
  vertical_angle: ['vertical angle', 'angolazione verticale', 'angle vertical', 'ángulo vertical'],
  horizontal_angle: ['horizontal angle', 'angolazione orizzontale', 'angle horizontal', 'ángulo horizontal'],
  high: ['high angle', 'angolazione dall’alto', 'plongée', 'ángulo alto'],
  eye_level: ['eye level', 'ad altezza d’occhi', 'à hauteur des yeux', 'a la altura de los ojos'],
  low: ['low angle', 'angolazione dal basso', 'contre-plongée', 'ángulo bajo'],
  frontal: ['frontal', 'frontale', 'frontal', 'frontal'],
  oblique: ['oblique', 'obliqua', 'oblique', 'oblicuo'],
  viewer_power: ['viewer power', 'potere dell’osservatore', 'pouvoir du spectateur', 'poder del espectador'],
  equality: ['equality', 'uguaglianza', 'égalité', 'igualdad'],
  subject_power: ['subject power', 'potere del partecipante rappresentato', 'pouvoir du participant représenté', 'poder del participante representado'],
  'involvement:high': ['high', 'alto', 'forte', 'alta'],
  'involvement:low': ['low', 'basso', 'faible', 'baja'],

  // Modality / validity (ch. 5)
  modality: ['modality', 'modalità', 'modalité', 'modalidad'],
  'modality@3rd': ['validity', 'validità', 'validité', 'validez'],
  'coding orientation': ['coding orientation', 'orientamento di codifica', 'orientation de codage', 'orientación de codificación'],
  naturalistic: ['naturalistic', 'naturalistico', 'naturaliste', 'naturalista'],
  sensory: ['sensory', 'sensoriale', 'sensoriel', 'sensorial'],
  technological: ['technological', 'tecnologico', 'technologique', 'tecnológico'],
  abstract: ['abstract', 'astratto', 'abstrait', 'abstracto'],
  'marker:saturation': ['colour saturation', 'saturazione del colore', 'saturation de la couleur', 'saturación del color'],
  'marker:differentiation': ['colour differentiation', 'differenziazione del colore', 'différenciation de la couleur', 'diferenciación del color'],
  'marker:modulation': ['colour modulation', 'modulazione del colore', 'modulation de la couleur', 'modulación del color'],
  'marker:contextualization': ['contextualization', 'contestualizzazione', 'contextualisation', 'contextualización'],
  'marker:representation': ['representation', 'rappresentazione', 'représentation', 'representación'],
  'marker:depth': ['depth', 'profondità', 'profondeur', 'profundidad'],
  'marker:illumination': ['illumination', 'illuminazione', 'éclairage', 'iluminación'],
  'marker:brightness': ['brightness', 'luminosità', 'luminosité', 'brillo'],

  // Composition (ch. 6)
  'information value': ['information value', 'valore informativo', 'valeur informationnelle', 'valor de la información'],
  salience: ['salience', 'salienza', 'saillance', 'prominencia'],
  framing: ['framing', 'incorniciatura', 'encadrement', 'enmarcado'],
  centred: ['centred', 'centrata', 'centrée', 'centrada'],
  polarized: ['polarized', 'polarizzata', 'polarisée', 'polarizada'],
  'polarized@3rd': ['oppositional', 'oppositiva', 'oppositionnelle', 'oposicional'],
  centre_margin: ['centre–margin', 'centro–margine', 'centre–marge', 'centro–margen'],
  circular: ['circular', 'circolare', 'circulaire', 'circular'],
  triptych: ['triptych', 'trittico', 'triptyque', 'tríptico'],
  given_new: ['Given–New', 'Dato–Nuovo', 'Donné–Nouveau', 'Dado–Nuevo'],
  ideal_real: ['Ideal–Real', 'Ideale–Reale', 'Idéal–Réel', 'Ideal–Real'],
  mixed: ['mixed', 'mista', 'mixte', 'mixta'],
  Given: ['Given', 'Dato', 'Donné', 'Dado'],
  New: ['New', 'Nuovo', 'Nouveau', 'Nuevo'],
  Ideal: ['Ideal', 'Ideale', 'Idéal', 'Ideal'],
  Real: ['Real', 'Reale', 'Réel', 'Real'],
  Centre: ['Centre', 'Centro', 'Centre', 'Centro'],
  Margin: ['Margin', 'Margine', 'Marge', 'Margen'],
  Mediator: ['Mediator', 'Mediatore', 'Médiateur', 'Mediador'],
  'reading path': ['reading path', 'percorso di lettura', 'parcours de lecture', 'recorrido de lectura'],
  linear_lr: ['left → right', 'sinistra → destra', 'gauche → droite', 'izquierda → derecha'],
  linear_rl: ['right → left', 'destra → sinistra', 'droite → gauche', 'derecha → izquierda'],
  linear_tb: ['top → bottom', 'alto → basso', 'haut → bas', 'arriba → abajo'],
  z_pattern: ['Z pattern', 'schema a Z', 'schéma en Z', 'patrón en Z'],
  spiral: ['spiral', 'spirale', 'spirale', 'espiral'],
  irregular: ['irregular', 'irregolare', 'irrégulier', 'irregular'],
  segregated: ['segregated', 'segregati', 'ségrégués', 'segregados'],
  separated: ['separated', 'separati', 'séparés', 'separados'],
  integrated: ['integrated', 'integrati', 'intégrés', 'integrados'],

  // Colour and materiality (ch. 7)
  'colour:value': ['value', 'valore', 'valeur', 'valor'],
  'colour:saturation': ['saturation', 'saturazione', 'saturation', 'saturación'],
  'colour:purity': ['purity', 'purezza', 'pureté', 'pureza'],
  'colour:modulation': ['modulation', 'modulazione', 'modulation', 'modulación'],
  'colour:differentiation': ['differentiation', 'differenziazione', 'différenciation', 'diferenciación'],
  'colour:hue': ['hue', 'tinta', 'teinte', 'tono'],
  'colour:transparency': ['transparency', 'trasparenza', 'transparence', 'transparencia'],
  'colour:lustre': ['lustre', 'lucentezza', 'brillance', 'lustre'],
  'colour:luminosity': ['luminosity', 'luminosità', 'luminosité', 'luminosidad'],
  warm: ['warm', 'caldo', 'chaud', 'cálido'],
  neutral: ['neutral', 'neutro', 'neutre', 'neutro'],
  cool: ['cool', 'freddo', 'froid', 'frío'],
  hand: ['hand', 'a mano', 'à la main', 'a mano'],
  recording: ['recording', 'registrazione', 'enregistrement', 'registro'],
  synthesizing: ['synthesizing', 'sintesi', 'synthèse', 'síntesis'],
  'production technology': ['production technology', 'tecnologia di produzione', 'technologie de production', 'tecnología de producción'],
  surface: ['surface', 'superficie', 'surface', 'superficie'],

  // Image–text relations (not in the book: Martinec & Salway 2005; Barthes 1964)
  anchorage: ['anchorage', 'ancoraggio', 'ancrage', 'anclaje'],
  relay: ['relay', 'ricambio', 'relais', 'relevo'],
  elaboration: ['elaboration', 'elaborazione', 'élaboration', 'elaboración'],
  extension: ['extension', 'estensione', 'extension', 'extensión'],
  enhancement: ['enhancement', 'aumento', 'rehaussement', 'realce'],
  projection: ['projection', 'proiezione', 'projection', 'proyección'],
  equal: ['equal', 'eguale', 'égal', 'igual'],
  unequal: ['unequal', 'diseguale', 'inégal', 'desigual'],
  independent: ['independent', 'indipendente', 'indépendant', 'independiente'],
  complementary: ['complementary', 'complementare', 'complémentaire', 'complementario'],
  exposition: ['exposition', 'esposizione', 'exposition', 'exposición'],
  exemplification: ['exemplification', 'esemplificazione', 'exemplification', 'ejemplificación'],
  locution: ['locution', 'locuzione', 'locution', 'locución'],
  idea: ['idea', 'idea', 'idée', 'idea'],
}

const COL: Record<Lang, number> = { en: 0, it: 1, fr: 2, es: 3 }

function row(code: string, ed?: Edition): Row | undefined {
  return (ed === '3rd' && TERMS[`${code}@3rd`]) || TERMS[code]
}

/** A term in the current language and the edition's wording; unknown codes are spelled out. */
export function bookTerm(code: string, ed?: Edition): string {
  return row(code, ed)?.[COL[lang()]] ?? code.replace(/_/g, ' ')
}

/** The English original of a term, for tooltips and the glossary. */
export const bookTermEn = (code: string, ed?: Edition) => row(code, ed)?.[0] ?? code.replace(/_/g, ' ')

export const hasTerm = (code: string) => code in TERMS
