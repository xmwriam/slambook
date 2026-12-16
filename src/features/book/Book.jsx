import ChoiceSpread from './ChoiceSpread.jsx'
import Cover from './Cover.jsx'
import WallSpread from '../wall/WallSpread.jsx'
import SignSpread from '../sign/SignSpread.jsx'
import { useState } from 'react'
import { useBookNavigation } from './useBookNavigation.js'

const FORM_VIEWS = ['wish', 'close']

function Leaf({ open, children }) {
  return (
    <div className={`leaf ${open ? 'leaf--open' : ''}`}>
      <div className="leaf__face">{children}</div>
      <div className="leaf__face leaf__back" />
    </div>
  )
}

function CurrentSpread({ view, goTo, draft, setDraft }) {
  if (view === 'choice' || view === 'cover') return <ChoiceSpread onPick={goTo} />
  if (FORM_VIEWS.includes(view)) return <SignSpread key={view} version={view} onSigned={(d) => { setDraft(d); goTo('wall') }} />
  return <WallSpread draft={draft} />
}

export default function Book() {
  const { view, turning, goTo } = useBookNavigation()
  const [draft, setDraft] = useState(null)
  const closed = view === 'cover'
  return (
    <main className="stage">
      <div className={`book ${closed ? 'book--closed' : ''}`}>
        <div className="spread"><CurrentSpread view={view} goTo={goTo} draft={draft} setDraft={setDraft} /></div>
        <Leaf open={!closed}><Cover onOpen={() => goTo('choice')} /></Leaf>
        {turning && <div className="turn" aria-hidden="true" />}
      </div>
    </main>
  )
}
