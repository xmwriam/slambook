import { CANVAS_SIZE, PENS } from './useDoodle.js'

export default function DoodleCanvas({ doodle }) {
  return (
    <div className="field">
      <span className="label">doodle something for me</span>
      <canvas ref={doodle.canvasRef} className="doodle" {...CANVAS_SIZE} aria-label="doodle area" {...doodle.handlers} />
      <div className="pens">
        {PENS.map((pen) => (
          <button key={pen} type="button" className={`pen ${pen === doodle.color ? 'pen--on' : ''}`} style={{ background: pen }} aria-label={`pen ${pen}`} onClick={() => doodle.setColor(pen)} />
        ))}
        <span className="grow" />
        <button type="button" className="chip" onClick={doodle.undo}>undo</button>
        <button type="button" className="chip" onClick={doodle.clear}>clear</button>
      </div>
    </div>
  )
}
