const PATHS = {
  butterfly: (
    <>
      <path d="M30 25C20 5 2 8 6 24c2 9 14 10 24 1zM30 25C40 5 58 8 54 24c-2 9-14 10-24 1z" fill="#fff6f8" stroke="#5b1535" strokeWidth="2" />
      <path d="M30 25C22 32 14 46 22 46c6 0 8-12 8-21zM30 25c8 7 16 21 8 21-6 0-8-12-8-21z" fill="#cdb4e6" stroke="#5b1535" strokeWidth="2" />
    </>
  ),
  sparkle: <path d="M30 2l6 19 19 9-19 9-6 19-6-19-19-9 19-9z" fill="#f6e3a1" stroke="#5b1535" strokeWidth="2" />,
  heart: <path d="M30 54S8 40 5 26C3 15 14 8 22 12c4 2 6 5 8 8 2-3 4-6 8-8 8-4 19 3 17 14-3 14-25 28-25 28z" fill="#c2185b" stroke="#5b1535" strokeWidth="2" />,
}

/** A decorative, absolutely positioned sticker. `x`, `y`, `width` are percentages of the parent. */
export default function Sticker({ kind, x, y, width, motion = 'float' }) {
  return (
    <span className={`sticker sticker--${motion}`} style={{ left: `${x}%`, top: `${y}%`, width: `${width}%` }} aria-hidden="true">
      <svg viewBox="0 0 60 60">{PATHS[kind]}</svg>
    </span>
  )
}
