import { useCallback, useRef, useState } from 'react'

export const PENS = ['#c2185b', '#f29bb9', '#cdb4e6', '#a9cfe8', '#5b1535']
export const CANVAS_SIZE = { width: 600, height: 300 }

/** Drawing state for one doodle canvas: strokes are kept as data so undo is trivial. */
export function useDoodle() {
  const canvasRef = useRef(null)
  const strokes = useRef([])
  const drawing = useRef(false)
  const [color, setColor] = useState(PENS[0])

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (const { color: stroke, points } of strokes.current) {
      ctx.strokeStyle = stroke
      ctx.beginPath()
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.stroke()
    }
  }, [])

  const toCanvasPoint = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return [((e.clientX - rect.left) * CANVAS_SIZE.width) / rect.width, ((e.clientY - rect.top) * CANVAS_SIZE.height) / rect.height]
  }

  const handlers = {
    onPointerDown(e) {
      e.currentTarget.setPointerCapture(e.pointerId)
      drawing.current = true
      const point = toCanvasPoint(e)
      strokes.current.push({ color, points: [point, point] })
      redraw()
    },
    onPointerMove(e) {
      if (!drawing.current) return
      strokes.current.at(-1).points.push(toCanvasPoint(e))
      redraw()
    },
    onPointerUp() { drawing.current = false },
    onPointerCancel() { drawing.current = false },
  }

  const undo = () => { strokes.current.pop(); redraw() }
  const clear = () => { strokes.current = []; redraw() }
  /** @returns {string|null} PNG data URL, or null when nothing was drawn. */
  const toDataUrl = () => (strokes.current.length ? canvasRef.current.toDataURL('image/png') : null)

  return { canvasRef, color, setColor, handlers, undo, clear, toDataUrl }
}
