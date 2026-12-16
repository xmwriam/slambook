import { WALL } from '../../config.js'
import { COPY } from '../../copy.js'

const tilt = ({ page, row, col }) => ((row * 3 + col * 5 + page) % 7) - 3

/** One page of the invisible grid. Names are plain text, never HTML. */
export default function WallPage({ page, names, draft, displayName, onName, onPick }) {
  const handleClick = (e) => {
    if (e.target.closest('.signature--draft')) return
    const rect = e.currentTarget.getBoundingClientRect()
    onPick(page, {
      col: ((e.clientX - rect.left) / rect.width) * WALL.cols - 0.5,
      row: ((e.clientY - rect.top) / rect.height) * WALL.rows - 0.5,
    })
  }
  return (
    <div className="wall-grid" onClick={handleClick}>
      {names.map((n) => (
        <span key={`${n.page}-${n.row}-${n.col}`} className="signature" style={{ gridRow: n.row + 1, gridColumn: n.col + 1, '--tilt': `${tilt(n)}deg` }}>
          {n.display_name}
        </span>
      ))}
      {draft && (
        <div className="signature signature--draft" style={{ gridRow: draft.row + 1, gridColumn: draft.col + 1 }}>
          <input aria-label="your name on the wall" value={displayName} maxLength={60} placeholder={COPY.wall.namePlaceholder} onChange={(e) => onName(e.target.value)} />
        </div>
      )}
    </div>
  )
}
