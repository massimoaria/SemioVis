// TypeScript types matching backend Pydantic models

/** The three metafunctions (Kress & van Leeuwen, 2006, ch. 2-6). */
export type Meta = 'representational' | 'interactive' | 'compositional'
/** Inspector tabs: the metafunctions plus colour, which cuts across them. */
export type InspectorTab = Meta | 'colour' | 'materiality' | 'text'

export interface ImageMeta {
  image_id: string
  filename: string
  width: number
  height: number
  format: string
  thumbnail_base64: string
  description?: string
}

// --- Representational ---

export interface Vector {
  x1: number; y1: number; x2: number; y2: number
  angle: number; strength: number
  direction: 'horizontal' | 'vertical' | 'diagonal'
  source?: 'line' | 'limb' | 'gaze'       // diagonal edge, extended arm, eyeline
  from_participant?: number | null
  to_participant?: number | null
  drawn?: boolean                          // drawn by the analyst in the editor
}

export interface Participant {
  label: string
  confidence: number
  bbox: [number, number, number, number]
  is_human: boolean
  is_animal: boolean
  roles?: string[]                         // Actor, Goal, Reacter, Phenomenon, Carrier...
  added?: boolean                          // drawn by the analyst in the editor
  roles_by_analyst?: boolean               // roles set by hand, kept on reclassify
}

export interface RepresentationalResult {
  structure_type: 'narrative' | 'conceptual'
  narrative_subtype?: string | null
  conceptual_subtype?: string | null
  vectors: Vector[]
  participants: Participant[]
  vector_count: number
  dominant_direction: string
  interpretation: string
  /** Engine that wrote the interpretation: local_llm, a cloud provider or rules (absent in old projects). */
  interpretation_engine?: string
  /** Language of the interpretation text (absent in older results: English). */
  interpretation_language?: string
}

// --- Interactive ---

export interface FaceAnalysis {
  face_id: number
  face_bbox: [number, number, number, number]
  person_bbox?: [number, number, number, number] | null
  gaze_type: 'demand' | 'offer'
  pan_angle: number; tilt_angle: number; roll_angle: number
  social_distance: 'intimate' | 'personal' | 'social' | 'public' | 'very_public'
  shot_type: string
  emotions: Record<string, number>
}

export interface ModalityProfile {
  colour_saturation: number
  colour_differentiation: number
  colour_modulation: number
  contextualization: number
  representation: number
  depth: number
  illumination: number
  brightness: number
}

export interface InteractiveResult {
  faces: FaceAnalysis[]
  vertical_angle: 'high' | 'eye_level' | 'low'
  horizontal_angle: 'frontal' | 'oblique'
  power_relation: 'viewer_power' | 'equality' | 'subject_power'
  involvement: 'high' | 'low'
  modality_profile: ModalityProfile
  coding_orientation: string
  modality_score: number
  vanishing_point?: [number, number] | null
  main_shot_type?: string | null
  main_social_distance?: string | null
  interpretation: string
  /** Engine that wrote the interpretation: local_llm, a cloud provider or rules (absent in old projects). */
  interpretation_engine?: string
  /** Language of the interpretation text (absent in older results: English). */
  interpretation_language?: string
}

// --- Compositional ---

export interface SpatialZone {
  zone_id: string
  position_label: string
  semiotic_label: string
  mean_saliency: number
  visual_weight: number
  color_temperature: 'warm' | 'neutral' | 'cool'
  edge_density: number
  object_count: number
  tonal_contrast: number
  colour_contrast: number
  has_human_figure: boolean
  foreground_ratio: number
  sharpness: number
  information_value_score: number
}

export interface ColorSwatch {
  hex: string
  rgb: [number, number, number]
  proportion: number
  zone_association: string
  features?: { value: number; saturation: number; hue: number | null; purity: number | null } | null
}

/** Distinctive features of colour, 0–1 (2nd ed. pp. 233–235; 3rd ed. pp. 245–247). */
export interface ColourProfile {
  value: number
  saturation: number
  purity: number | null
  modulation: number
  differentiation: number
  hue: number | null
  luminosity: number
  chromatic_share: number
}

export type Technology = 'hand' | 'recording' | 'synthesizing'

/** Suggested production technology (2nd ed. pp. 217–218; 3rd ed. pp. 227–228). */
export interface Materiality {
  technology: Technology
  confidence: 'low' | 'medium'
  scores: Record<Technology, number>
  cues: string[]
  measures: Record<string, number>
  exif_software?: string | null
}

export interface FrameLine {
  x1: number; y1: number; x2: number; y2: number
  orientation?: string
}

export interface FramingAnalysis {
  disconnection_score: number
  connection_score: number
  frame_lines: FrameLine[]
  empty_space_regions: number
  colour_discontinuities: number
  colour_continuities: number
  visual_vectors: number
  shape_rhymes: number
}

export interface Waypoint { x: number; y: number; saliency: number; label: string }

export interface ReadingPath {
  waypoints: Waypoint[]
  path_shape: string
  is_linear: boolean
}

/** A block of verbal text found by OCR (normalised coordinates). */
export interface TextBlock {
  bbox: [number, number, number, number]
  quad: [number, number][]
  text: string
  confidence: number
  det_score: number
}

/** Verbal text as an element of composition (ch. 6). */
export interface VerbalText {
  /** False when the OCR model is not installed. */
  available: boolean
  has_text: boolean
  blocks: TextBlock[]
  text_share: number
  ideal_real?: 'image_ideal_text_real' | 'text_ideal_image_real' | 'none' | null
  given_new?: 'image_given_text_new' | 'text_given_image_new' | 'none' | null
  framing?: 'segregated' | 'separated' | 'integrated' | null
  salience?: 'text' | 'image' | null
}

export interface CompositionalResult {
  composition_type: 'centred' | 'polarized'
  centred_subtype?: string | null
  polarization_axes?: string[] | null
  has_triptych: boolean
  triptych_orientation?: string | null
  zones: SpatialZone[]
  saliency_map: number[][]
  /** Saliency method actually used: spectral when the learned model is missing (absent in old projects). */
  saliency_method?: 'spectral' | 'itti' | 'learned'
  color_palette: ColorSwatch[]
  framing: FramingAnalysis
  reading_path: ReadingPath
  dominant_structure: string
  colour_profile?: ColourProfile | null
  materiality?: Materiality | null
  verbal_text?: VerbalText | null
  interpretation: string
  /** Engine that wrote the interpretation: local_llm, a cloud provider or rules (absent in old projects). */
  interpretation_engine?: string
  /** Language of the interpretation text (absent in older results: English). */
  interpretation_language?: string
}

// --- Settings ---

export type InterpretationEngine =
  | 'auto' | 'local_llm' | 'rules' | 'anthropic' | 'openai' | 'gemini' | 'mistral'

/** Edition of Reading Images followed for terms and page references. */
export type Edition = '2nd' | '3rd'

export interface AppSettings {
  /** Interface language; also the language of interpretations and reports. */
  language: 'en' | 'it' | 'fr' | 'es'
  interpretationLLM: InterpretationEngine
  edition: Edition
  saliencyMethod: 'spectral' | 'itti' | 'learned'
  gridSize: '2x2' | '3x3'
  codingOrientation: 'naturalistic' | 'sensory' | 'technological' | 'abstract'
  readingDirection: 'ltr' | 'rtl'
  apiKeys: {
    anthropic: string
    gemini: string
    openai: string
    mistral: string
  }
}
