/**
 * The book's terms in the four languages: [English, Italian, French, Spanish].
 * The interface shows the English term in every language (see bookTerm).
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
  narrative: ['narrative', 'narrativo', 'narratif', 'narrativo'],
  conceptual: ['conceptual', 'concettuale', 'conceptuel', 'conceptual'],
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
  // Detected objects (the detector's COCO classes); an analyst's own label is left as typed
  'obj:person': ['person', 'persona', 'personne', 'persona'],
  'obj:bicycle': ['bicycle', 'bicicletta', 'vélo', 'bicicleta'],
  'obj:car': ['car', 'auto', 'voiture', 'coche'],
  'obj:motorcycle': ['motorcycle', 'moto', 'moto', 'moto'],
  'obj:airplane': ['airplane', 'aereo', 'avion', 'avión'],
  'obj:bus': ['bus', 'autobus', 'bus', 'autobús'],
  'obj:train': ['train', 'treno', 'train', 'tren'],
  'obj:truck': ['truck', 'camion', 'camion', 'camión'],
  'obj:boat': ['boat', 'barca', 'bateau', 'barco'],
  'obj:traffic light': ['traffic light', 'semaforo', 'feu de circulation', 'semáforo'],
  'obj:fire hydrant': ['fire hydrant', 'idrante', 'bouche d’incendie', 'hidrante'],
  'obj:stop sign': ['stop sign', 'segnale di stop', 'panneau stop', 'señal de stop'],
  'obj:parking meter': ['parking meter', 'parchimetro', 'parcmètre', 'parquímetro'],
  'obj:bench': ['bench', 'panchina', 'banc', 'banco'],
  'obj:bird': ['bird', 'uccello', 'oiseau', 'pájaro'],
  'obj:cat': ['cat', 'gatto', 'chat', 'gato'],
  'obj:dog': ['dog', 'cane', 'chien', 'perro'],
  'obj:horse': ['horse', 'cavallo', 'cheval', 'caballo'],
  'obj:sheep': ['sheep', 'pecora', 'mouton', 'oveja'],
  'obj:cow': ['cow', 'mucca', 'vache', 'vaca'],
  'obj:elephant': ['elephant', 'elefante', 'éléphant', 'elefante'],
  'obj:bear': ['bear', 'orso', 'ours', 'oso'],
  'obj:zebra': ['zebra', 'zebra', 'zèbre', 'cebra'],
  'obj:giraffe': ['giraffe', 'giraffa', 'girafe', 'jirafa'],
  'obj:backpack': ['backpack', 'zaino', 'sac à dos', 'mochila'],
  'obj:umbrella': ['umbrella', 'ombrello', 'parapluie', 'paraguas'],
  'obj:handbag': ['handbag', 'borsa', 'sac à main', 'bolso'],
  'obj:tie': ['tie', 'cravatta', 'cravate', 'corbata'],
  'obj:suitcase': ['suitcase', 'valigia', 'valise', 'maleta'],
  'obj:frisbee': ['frisbee', 'frisbee', 'frisbee', 'frisbi'],
  'obj:skis': ['skis', 'sci', 'skis', 'esquís'],
  'obj:snowboard': ['snowboard', 'snowboard', 'snowboard', 'snowboard'],
  'obj:sports ball': ['sports ball', 'pallone', 'ballon', 'balón'],
  'obj:kite': ['kite', 'aquilone', 'cerf-volant', 'cometa'],
  'obj:baseball bat': ['baseball bat', 'mazza da baseball', 'batte de baseball', 'bate de béisbol'],
  'obj:baseball glove': ['baseball glove', 'guantone da baseball', 'gant de baseball', 'guante de béisbol'],
  'obj:skateboard': ['skateboard', 'skateboard', 'skateboard', 'monopatín'],
  'obj:surfboard': ['surfboard', 'tavola da surf', 'planche de surf', 'tabla de surf'],
  'obj:tennis racket': ['tennis racket', 'racchetta da tennis', 'raquette de tennis', 'raqueta de tenis'],
  'obj:bottle': ['bottle', 'bottiglia', 'bouteille', 'botella'],
  'obj:wine glass': ['wine glass', 'bicchiere da vino', 'verre à vin', 'copa de vino'],
  'obj:cup': ['cup', 'tazza', 'tasse', 'taza'],
  'obj:fork': ['fork', 'forchetta', 'fourchette', 'tenedor'],
  'obj:knife': ['knife', 'coltello', 'couteau', 'cuchillo'],
  'obj:spoon': ['spoon', 'cucchiaio', 'cuillère', 'cuchara'],
  'obj:bowl': ['bowl', 'ciotola', 'bol', 'cuenco'],
  'obj:banana': ['banana', 'banana', 'banane', 'plátano'],
  'obj:apple': ['apple', 'mela', 'pomme', 'manzana'],
  'obj:sandwich': ['sandwich', 'panino', 'sandwich', 'sándwich'],
  'obj:orange': ['orange', 'arancia', 'orange', 'naranja'],
  'obj:broccoli': ['broccoli', 'broccoli', 'brocoli', 'brócoli'],
  'obj:carrot': ['carrot', 'carota', 'carotte', 'zanahoria'],
  'obj:hot dog': ['hot dog', 'hot dog', 'hot-dog', 'perrito caliente'],
  'obj:pizza': ['pizza', 'pizza', 'pizza', 'pizza'],
  'obj:donut': ['donut', 'ciambella', 'beignet', 'dónut'],
  'obj:cake': ['cake', 'torta', 'gâteau', 'pastel'],
  'obj:chair': ['chair', 'sedia', 'chaise', 'silla'],
  'obj:couch': ['couch', 'divano', 'canapé', 'sofá'],
  'obj:potted plant': ['potted plant', 'pianta in vaso', 'plante en pot', 'planta en maceta'],
  'obj:bed': ['bed', 'letto', 'lit', 'cama'],
  'obj:dining table': ['dining table', 'tavolo da pranzo', 'table à manger', 'mesa de comedor'],
  'obj:toilet': ['toilet', 'wc', 'toilettes', 'inodoro'],
  'obj:tv': ['tv', 'televisore', 'téléviseur', 'televisor'],
  'obj:laptop': ['laptop', 'portatile', 'ordinateur portable', 'portátil'],
  'obj:mouse': ['mouse', 'mouse', 'souris', 'ratón'],
  'obj:remote': ['remote', 'telecomando', 'télécommande', 'mando a distancia'],
  'obj:keyboard': ['keyboard', 'tastiera', 'clavier', 'teclado'],
  'obj:cell phone': ['cell phone', 'cellulare', 'téléphone portable', 'teléfono móvil'],
  'obj:microwave': ['microwave', 'microonde', 'micro-ondes', 'microondas'],
  'obj:oven': ['oven', 'forno', 'four', 'horno'],
  'obj:toaster': ['toaster', 'tostapane', 'grille-pain', 'tostadora'],
  'obj:sink': ['sink', 'lavandino', 'évier', 'fregadero'],
  'obj:refrigerator': ['refrigerator', 'frigorifero', 'réfrigérateur', 'frigorífico'],
  'obj:book': ['book', 'libro', 'livre', 'libro'],
  'obj:clock': ['clock', 'orologio', 'horloge', 'reloj'],
  'obj:vase': ['vase', 'vaso', 'vase', 'jarrón'],
  'obj:scissors': ['scissors', 'forbici', 'ciseaux', 'tijeras'],
  'obj:teddy bear': ['teddy bear', 'orsacchiotto', 'ours en peluche', 'osito de peluche'],
  'obj:hair drier': ['hair drier', 'asciugacapelli', 'sèche-cheveux', 'secador de pelo'],
  'obj:toothbrush': ['toothbrush', 'spazzolino', 'brosse à dents', 'cepillo de dientes'],
}

const COL: Record<Lang, number> = { en: 0, it: 1, fr: 2, es: 3 }

function row(code: string, ed?: Edition): Row | undefined {
  return (ed === '3rd' && TERMS[`${code}@3rd`]) || TERMS[code]
}

/**
 * Owner's decision (13/12/2026): the methodological terms stay in English in
 * every language (Given–New, demand, Actor, close personal …), as researchers
 * cite them. Only these plain-language codes and the detector's object names
 * follow the interface language; the other columns are kept as reference
 * renderings (docs/i18n/terminology.md).
 */
const LOCALISED = new Set(['linear_lr', 'linear_rl', 'linear_tb'])
const localised = (code: string) => LOCALISED.has(code) || code.startsWith('obj:')

/** A term in the edition's wording (English; see above); unknown codes are spelled out. */
export function bookTerm(code: string, ed?: Edition): string {
  const r = row(code, ed)
  return r ? r[localised(code) ? COL[lang()] : 0] : code.replace(/_/g, ' ')
}

/** The English original of a term, for tooltips and the glossary. */
export const bookTermEn = (code: string, ed?: Edition) => row(code, ed)?.[0] ?? code.replace(/_/g, ' ')

export const hasTerm = (code: string) => code in TERMS

/** A participant's label in the current language: detector classes are translated, an analyst's own label is kept. */
export const objectName = (label: string) => (TERMS[`obj:${label}`] ? bookTerm(`obj:${label}`) : label)
