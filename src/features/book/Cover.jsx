import Sticker from '../../components/Stickers.jsx'
import { COPY } from '../../copy.js'

const STICKERS = [
  { kind: 'butterfly', x: 12, y: 9, width: 18 },
  { kind: 'butterfly', x: 68, y: 19, width: 10, motion: 'float-late' },
  { kind: 'sparkle', x: 43, y: 7, width: 6, motion: 'twinkle' },
  { kind: 'sparkle', x: 82, y: 11, width: 5, motion: 'twinkle' },
  { kind: 'heart', x: 74, y: 5, width: 8, motion: 'float-late' },
  { kind: 'heart', x: 16, y: 71, width: 8 },
  { kind: 'sparkle', x: 30, y: 82, width: 5, motion: 'twinkle' },
  { kind: 'sparkle', x: 82, y: 68, width: 6, motion: 'twinkle' },
  { kind: 'heart', x: 70, y: 76, width: 12, motion: 'float-late' },
  { kind: 'butterfly', x: 40, y: 70, width: 14, motion: 'float-late' },
]

/** Front face of the cover leaf. Clicking it opens the book. */
export default function Cover({ onOpen }) {
  return (
    <button type="button" className="cover" onClick={onOpen} aria-label="open the book">
      <span className="cover__stitch" />
      <span className="cover__band" />
      <span className="cover__plate">
        <span className="hand">{COPY.kicker}</span>
        <span className="display">{COPY.title[0]}<br />{COPY.title[1]}</span>
      </span>
      {STICKERS.map((s, i) => <Sticker key={i} {...s} />)}
      <span className="cover__open hand">{COPY.tapToOpen}</span>
      <span className="lace" />
    </button>
  )
}
