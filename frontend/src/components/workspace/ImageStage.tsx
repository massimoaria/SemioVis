import { useEffect, useMemo, useRef, useState } from 'react'
import { Arrow, Circle, Group, Image as KImage, Label, Layer, Line, Rect, Stage, Tag, Text } from 'react-konva'
import { Download } from 'lucide-react'
import type Konva from 'konva'
import { useStore, LAYERS, type ImageEntry, type LayerId } from '../../store/analysisStore'
import { editRep, effective } from '../../lib/runner'
import { addParticipant, addVector, isProcess } from '../../lib/editor'
import { EditTools } from './EditTools'
import { num, t } from '../../i18n'
import { bookTerm, objectName } from '../../i18n/terms'
import { cap } from '../../lib/labels'
import type {
  CompositionalResult, InteractiveResult, Meta, RepresentationalResult,
} from '../../types/analysis'

const AMBER = '#F0A84B'
const SKY = '#6CB6FF'
const VIOLET = '#B89CFF'
const MUTED = '#9A9CA3'
const INK = '#0F1012'

function useHtmlImage(url: string | undefined) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  useEffect(() => {
    if (!url) return setImg(null)
    const i = new window.Image()
    i.onload = () => setImg(i)
    i.src = url
    return () => { i.onload = null }
  }, [url])
  return img
}

function useSize(ref: React.RefObject<HTMLDivElement>) {
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [ref])
  return size
}

/** Saliency map -> transparent-to-hot colour canvas (blue, yellow, red). */
function heatCanvas(map: number[][]): HTMLCanvasElement | null {
  const h = map.length
  const w = map[0]?.length ?? 0
  if (!h || !w) return null
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(w, h)
  // Maps arrive downsampled and unnormalised: scale to the peak, then lift the
  // weak regions (gamma 0.5) so the distribution stays readable.
  let peak = 1e-9
  for (const row of map) for (const v of row) peak = Math.max(peak, v)
  const stops: [number, number[]][] = [[0, [40, 60, 200]], [0.5, [250, 220, 60]], [1, [232, 64, 50]]]
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = Math.sqrt(Math.max(0, Math.min(1, map[y][x] / peak)))
      const i = v < 0.5 ? 0 : 1
      const t = (v - stops[i][0]) / (stops[i + 1][0] - stops[i][0])
      const rgb = stops[i][1].map((a, k) => a + (stops[i + 1][1][k] - a) * t)
      const o = (y * w + x) * 4
      img.data.set([rgb[0], rgb[1], rgb[2], Math.round(230 * v)], o)
    }
  }
  ctx.putImageData(img, 0, 0)
  return c
}

interface Props { entry: ImageEntry }

export function ImageStage({ entry }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const { w: W, h: H } = useSize(wrap)
  const img = useHtmlImage(entry.url)
  const layers = useStore((s) => s.layers)
  const tab = useStore((s) => s.tab)
  const opacity = useStore((s) => s.opacity)
  const hover = useStore((s) => s.hover)
  const tool = useStore((s) => s.tool)
  const setTool = useStore((s) => s.setTool)
  // Shape being drawn, in image coordinates [0, 1].
  const [draft, setDraft] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null)
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 })
  const pathRef = useRef<Konva.Line>(null)
  const stageRef = useRef<Konva.Stage>(null)

  useEffect(() => setView({ zoom: 1, x: 0, y: 0 }), [entry.meta.image_id])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDraft(null); setTool('look') } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setTool])

  const rep = effective(entry, 'representational') as RepresentationalResult | null
  const int = effective(entry, 'interactive') as InteractiveResult | null
  const comp = effective(entry, 'compositional') as CompositionalResult | null

  const heat = useMemo(() => (comp?.saliency_map ? heatCanvas(comp.saliency_map) : null), [comp?.saliency_map])

  // Marching dashes along the reading path.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => {
      const n = pathRef.current
      if (n) { n.dashOffset(n.dashOffset() - 0.6); n.getLayer()?.batchDraw() }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const iw = img?.naturalWidth ?? entry.meta.width
  const ih = img?.naturalHeight ?? entry.meta.height
  const pad = 16
  const fit = W && H ? Math.min((W - 2 * pad) / iw, (H - 2 * pad) / ih) : 0
  const dw = iw * fit
  const dh = ih * fit
  const ox = (W - dw) / 2
  const oy = (H - dh) / 2
  const k = 1 / view.zoom // keep labels the same size on screen while zooming
  const X = (x: number) => x * dw
  const Y = (y: number) => y * dh

  const show = (id: LayerId) => layers[id]

  /** Save the image area with the visible overlays, at the image's own resolution. */
  const savePng = () => {
    const stage = stageRef.current
    if (!stage) return
    const z = view.zoom
    const url = stage.toDataURL({
      x: view.x + ox * z, y: view.y + oy * z, width: dw * z, height: dh * z,
      pixelRatio: iw / (dw * z), mimeType: 'image/png',
    })
    const a = document.createElement('a')
    a.href = url
    a.download = `${entry.meta.filename.replace(/\.[^.]+$/, '')}_semiovis.png`
    a.click()
  }
  const dim = (m: Meta) => (tab === 'colour' || tab === 'materiality' || tab === m ? 1 : 0.3)
  const layerMeta = (id: LayerId) => LAYERS.find((l) => l.id === id)!.meta

  const onWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault()
    const stage = e.target.getStage()!
    const p = stage.getPointerPosition()!
    const zoom = Math.min(8, Math.max(1, view.zoom * (e.evt.deltaY < 0 ? 1.12 : 1 / 1.12)))
    const wx = (p.x - view.x) / view.zoom
    const wy = (p.y - view.y) / view.zoom
    setView(zoom === 1 ? { zoom: 1, x: 0, y: 0 } : { zoom, x: p.x - wx * zoom, y: p.y - wy * zoom })
  }

  const editing = tab === 'representational' && !!rep && tool !== 'look'
  // Pointer -> image coordinates [0, 1], undoing pan and zoom.
  const toImage = (stage: Konva.Stage) => {
    const p = stage.getPointerPosition()
    if (!p || !dw) return null
    return { x: ((p.x - view.x) / view.zoom - ox) / dw, y: ((p.y - view.y) / view.zoom - oy) / dh }
  }
  const onDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!editing || e.evt.button !== 0) return
    const q = toImage(e.target.getStage()!)
    if (q && q.x >= 0 && q.x <= 1 && q.y >= 0 && q.y <= 1) setDraft({ x1: q.x, y1: q.y, x2: q.x, y2: q.y })
  }
  const onMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!draft) return
    const q = toImage(e.target.getStage()!)
    if (q) setDraft({ ...draft, x2: q.x, y2: q.y })
  }
  const onUp = () => {
    if (!draft) return
    const d = draft
    setDraft(null)
    if (Math.hypot((d.x2 - d.x1) * dw, (d.y2 - d.y1) * dh) < 8) return // a click, not a drag
    const id = entry.meta.image_id
    if (tool === 'box') void editRep(id, (e) => addParticipant(e, [d.x1, d.y1, d.x2, d.y2]))
    else if (tool === 'action' || tool === 'eyeline') void editRep(id, (e) => addVector(e, d.x1, d.y1, d.x2, d.y2, tool, iw / ih))
  }

  const chip = (x: number, y: number, text: string, bg: string, fg = INK, key?: string) => (
    <Label key={key} x={x} y={y} scaleX={k} scaleY={k} listening={false}>
      <Tag fill={bg} cornerRadius={5} />
      <Text text={text} fontFamily="Inter Variable, sans-serif" fontSize={12} fontStyle="600" fill={fg} padding={5} />
    </Label>
  )

  const n = comp?.zones.length === 4 ? 2 : 3
  // Label above a box, or inside it when the box touches the top edge.
  const above = (y: number) => (Y(y) < 28 * k ? Y(y) + 4 * k : Y(y) - 26 * k)

  return (
    <div ref={wrap} className="absolute inset-0" aria-label={t('workspace.stage.label', { name: entry.meta.filename })} role="img">
      {W > 0 && (
        <Stage
          ref={stageRef}
          width={W} height={H} scaleX={view.zoom} scaleY={view.zoom} x={view.x} y={view.y}
          draggable={view.zoom > 1 && !editing} onWheel={onWheel}
          onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
          style={{ cursor: editing ? 'crosshair' : undefined }}
          onDragEnd={(e) => e.target === e.target.getStage() && setView((v) => ({ ...v, x: e.target.x(), y: e.target.y() }))}
          onDblClick={() => !editing && setView({ zoom: 1, x: 0, y: 0 })}
        >
          <Layer>
            {img && <KImage image={img} x={ox} y={oy} width={dw} height={dh} listening={false} />}
            <Group x={ox} y={oy} clipX={0} clipY={0} clipWidth={dw} clipHeight={dh}>
              {/* ---- Compositional, drawn first so it sits under the rest ---- */}
              {comp && show('saliency') && heat && (
                <KImage image={heat} width={dw} height={dh} opacity={opacity * dim('compositional')} listening={false} />
              )}
              {comp && show('grid') && (
                <Group opacity={dim('compositional')} listening={false}>
                  {Array.from({ length: n - 1 }, (_, i) => (
                    <Group key={i}>
                      <Line points={[X((i + 1) / n), 0, X((i + 1) / n), dh]} stroke={VIOLET} strokeWidth={1.5} dash={[6, 6]} strokeScaleEnabled={false} opacity={0.85} />
                      <Line points={[0, Y((i + 1) / n), dw, Y((i + 1) / n)]} stroke={VIOLET} strokeWidth={1.5} dash={[6, 6]} strokeScaleEnabled={false} opacity={0.85} />
                    </Group>
                  ))}
                  {comp.zones.map((z, i) => {
                    const [r, c] = z.zone_id.split('_').map(Number)
                    // "Margin" alone is the backend's filler for unlabelled zones; in a
                    // centred image the other zones are margins anyway.
                    const label = z.semiotic_label.split(' / ').filter((l) => l !== 'Margin').map((l) => bookTerm(l)).join(' · ')
                    const hot = hover?.kind === 'zone' && hover.index === i
                    return (
                      <Group key={z.zone_id}>
                        {hot && <Rect x={X(c / n)} y={Y(r / n)} width={dw / n} height={dh / n} fill={VIOLET} opacity={0.18} />}
                        {label && chip(X(c / n) + 8 * k, Y(r / n) + 8 * k, label.toUpperCase(), 'rgba(20,21,24,0.85)', '#ECECEE')}
                      </Group>
                    )
                  })}
                </Group>
              )}
              {comp?.verbal_text?.blocks.length && show('text') ? (
                <Group opacity={tab === 'text' ? 1 : dim('compositional')} listening={false}>
                  {comp.verbal_text.blocks.map((b, i) => (
                    <Line key={i} closed points={b.quad.flatMap(([x, y]) => [X(x), Y(y)])}
                      stroke="#ECECEE" strokeWidth={1.5} dash={[4, 3]} strokeScaleEnabled={false} fill="rgba(236,236,238,0.08)" />
                  ))}
                </Group>
              ) : null}
              {comp && show('frames') && (
                <Group opacity={dim('compositional')} listening={false}>
                  {comp.framing.frame_lines.map((f, i) => (
                    <Line key={i} points={[X(f.x1), Y(f.y1), X(f.x2), Y(f.y2)]} stroke={VIOLET} strokeWidth={3} strokeScaleEnabled={false} />
                  ))}
                </Group>
              )}

              {/* ---- Representational ---- */}
              {rep && show('lines') && (
                <Group opacity={0.45 * dim(layerMeta('lines'))} listening={false}>
                  {rep.vectors.filter((v) => !isProcess(v)).map((v, i) => (
                    <Line key={i} points={[X(v.x1), Y(v.y1), X(v.x2), Y(v.y2)]} stroke={AMBER} strokeWidth={1.5} strokeScaleEnabled={false} />
                  ))}
                </Group>
              )}
              {rep && show('participants') && (
                <Group opacity={dim('representational')}>
                  {rep.participants.map((p, i) => {
                    const [x1, y1, x2, y2] = p.bbox
                    const roles = p.roles ?? []
                    const hot = hover?.kind === 'participant' && hover.index === i
                    const strong = roles.length > 0 || hot
                    return (
                      <Group key={i} listening={false}>
                        <Rect
                          x={X(x1)} y={Y(y1)} width={X(x2 - x1)} height={Y(y2 - y1)}
                          stroke={AMBER} strokeWidth={hot ? 3.5 : strong ? 2.5 : 1.25}
                          dash={strong ? undefined : [7, 5]} strokeScaleEnabled={false} cornerRadius={4 * k}
                          opacity={strong ? 1 : 0.7}
                        />
                        {(strong || rep.participants.length <= 6) &&
                          chip(X(x1), above(y1), roles.length ? `${objectName(p.label)} · ${roles.map((r) => bookTerm(r)).join(', ')}` : objectName(p.label),
                            strong ? AMBER : 'rgba(20,21,24,0.85)', strong ? INK : '#F6C27E')}
                      </Group>
                    )
                  })}
                </Group>
              )}
              {rep && show('vectors') && (
                <Group opacity={dim('representational')} listening={false}>
                  {rep.vectors.map((v, i) => isProcess(v) && (
                    <Arrow
                      key={i} points={[X(v.x1), Y(v.y1), X(v.x2), Y(v.y2)]}
                      stroke={hover?.kind === 'vector' && hover.index === i ? '#FFFFFF' : AMBER}
                      fill={hover?.kind === 'vector' && hover.index === i ? '#FFFFFF' : AMBER}
                      strokeWidth={(v.source === 'line' ? 3 : 4.5) + (hover?.kind === 'vector' && hover.index === i ? 1.5 : 0)}
                      dash={v.source === 'gaze' ? [10, 7] : undefined}
                      pointerLength={14 * k} pointerWidth={13 * k} strokeScaleEnabled={false}
                      shadowColor="#000" shadowBlur={6} shadowOpacity={0.5}
                    />
                  ))}
                </Group>
              )}

              {/* ---- Interactive ---- */}
              {int && show('gaze') && (
                <Group opacity={dim('interactive')} listening={false}>
                  {int.faces.map((f, i) => {
                    const [x1, y1, x2, y2] = f.face_bbox
                    const demand = f.gaze_type === 'demand'
                    const hot = hover?.kind === 'face' && hover.index === i
                    const cx = X((x1 + x2) / 2)
                    const cy = Y((y1 + y2) / 2)
                    const len = Y(y2 - y1) * 1.4
                    const rad = Math.PI / 180
                    return (
                      <Group key={f.face_id}>
                        <Rect
                          x={X(x1)} y={Y(y1)} width={X(x2 - x1)} height={Y(y2 - y1)} cornerRadius={4 * k}
                          stroke={demand ? SKY : MUTED} strokeWidth={hot ? 4 : demand ? 3 : 2}
                          dash={demand ? undefined : [6, 5]} strokeScaleEnabled={false}
                        />
                        {!demand && (
                          <Arrow
                            points={[cx, cy, cx + Math.sin(f.pan_angle * rad) * len, cy - Math.sin(f.tilt_angle * rad) * len]}
                            stroke={MUTED} fill={MUTED} strokeWidth={2} dash={[4, 4]} strokeScaleEnabled={false}
                            pointerLength={9 * k} pointerWidth={9 * k}
                          />
                        )}
                        {chip(X(x1), above(y1),
                          `${cap(bookTerm(demand ? 'demand' : 'offer'))} · ${num(Math.round(Math.abs(f.pan_angle)))}°`,
                          demand ? SKY : '#3A3C42', demand ? INK : '#ECECEE')}
                      </Group>
                    )
                  })}
                </Group>
              )}
              {int?.vanishing_point && show('vanishing') && (() => {
                const [vx, vy] = int.vanishing_point
                if (vx < -0.05 || vx > 1.05 || vy < -0.05 || vy > 1.05) return null
                return (
                  <Group x={X(vx)} y={Y(vy)} opacity={dim('interactive')} listening={false}>
                    <Circle radius={11 * k} stroke={SKY} strokeWidth={2} strokeScaleEnabled={false} />
                    <Line points={[-18 * k, 0, 18 * k, 0]} stroke={SKY} strokeWidth={2} strokeScaleEnabled={false} />
                    <Line points={[0, -18 * k, 0, 18 * k]} stroke={SKY} strokeWidth={2} strokeScaleEnabled={false} />
                  </Group>
                )
              })()}

              {/* ---- Shape being drawn ---- */}
              {draft && (tool === 'box' ? (
                <Rect
                  x={X(Math.min(draft.x1, draft.x2))} y={Y(Math.min(draft.y1, draft.y2))}
                  width={X(Math.abs(draft.x2 - draft.x1))} height={Y(Math.abs(draft.y2 - draft.y1))}
                  stroke={AMBER} strokeWidth={2.5} dash={[7, 5]} strokeScaleEnabled={false} fill="rgba(240,168,75,0.12)" listening={false}
                />
              ) : (
                <Arrow
                  points={[X(draft.x1), Y(draft.y1), X(draft.x2), Y(draft.y2)]} stroke={AMBER} fill={AMBER}
                  strokeWidth={4} dash={tool === 'eyeline' ? [10, 7] : undefined} strokeScaleEnabled={false}
                  pointerLength={14 * k} pointerWidth={13 * k} listening={false}
                />
              ))}

              {/* ---- Reading path, on top ---- */}
              {comp && show('path') && comp.reading_path.waypoints.length > 0 && (
                <Group opacity={dim('compositional')} listening={false}>
                  {comp.reading_path.waypoints.length > 1 && (
                    <Line
                      ref={pathRef}
                      points={comp.reading_path.waypoints.flatMap((p) => [X(p.x), Y(p.y)])}
                      stroke={VIOLET} strokeWidth={2.5} dash={[2, 8]} lineCap="round" tension={0.25}
                      strokeScaleEnabled={false} shadowColor="#000" shadowBlur={4} shadowOpacity={0.6}
                    />
                  )}
                  {comp.reading_path.waypoints.slice(0, 9).map((p, i) => (
                    <Group key={i} x={X(p.x)} y={Y(p.y)} scaleX={k} scaleY={k}>
                      <Circle radius={13} fill={VIOLET} stroke={INK} strokeWidth={1.5} />
                      <Text text={String(i + 1)} width={26} height={26} offsetX={13} offsetY={13} align="center" verticalAlign="middle" fontFamily="Inter Variable, sans-serif" fontSize={13} fontStyle="700" fill={INK} />
                    </Group>
                  ))}
                </Group>
              )}
            </Group>
          </Layer>
        </Stage>
      )}
      {tab === 'representational' && rep && <EditTools />}
      {img && (
        <button className="btn absolute top-3 right-3 min-h-[30px] px-2.5 bg-ink-850/90" onClick={savePng}
          title={t('workspace.stage.pngTitle')}>
          <Download className="w-4 h-4" /> PNG
        </button>
      )}
      {view.zoom > 1 && (
        <div className="absolute bottom-3 right-3 rounded-md bg-ink-850/90 px-2 py-1 text-[11px] text-fg-2">
          {t('workspace.stage.zoom', { zoom: num(Math.round(view.zoom * 100)) })}
        </div>
      )}
    </div>
  )
}
