import { useEffect, useState } from 'react'
import Page from '../../components/Page.jsx'
import { COPY } from '../../copy.js'
import { isSpotTaken, submitEntry } from '../../lib/api.js'
import { firstFreeSpot, nearestFreeCell, pagesOfSpread, spreadOfPage, takenCells, totalSpreads } from './gridLayout.js'
import WallPage from './WallPage.jsx'
import { useWall } from './useWall.js'

const W = COPY.wall

export default function WallSpread({ draft }) {
  const { names, loaded, reload } = useWall()
  const [spread, setSpread] = useState(1)
  const [spot, setSpot] = useState(null)
  const [displayName, setDisplayName] = useState(draft.name)
  const [skip, setSkip] = useState(false)
  const [status, setStatus] = useState('idle')

  // Start on the first free spot so the signature is placed even without clicking.
  useEffect(() => {
    if (!loaded || spot || status === 'sent') return
    const free = firstFreeSpot(names)
    setSpot(free)
    setSpread(spreadOfPage(free.page))
  }, [loaded, names, spot, status])

  const pick = (page, point) => {
    if (status === 'sent') return
    const [here, other] = [page, pagesOfSpread(spreadOfPage(page)).find((p) => p !== page)]
    for (const candidate of [here, other]) {
      const cell = nearestFreeCell(point, takenCells(names, candidate))
      if (cell) return setSpot({ page: candidate, ...cell })
    }
  }

  const send = async () => {
    setStatus('sending')
    try {
      await submitEntry({ ...draft, displayName: displayName.trim(), showName: !skip, wallSpot: skip ? undefined : spot })
      await reload()
      setStatus('sent')
    } catch (error) {
      if (isSpotTaken(error)) { await reload(); setSpot(null) }
      setStatus(isSpotTaken(error) ? 'taken' : 'error')
    }
  }

  const canSend = status !== 'sending' && status !== 'sent' && (skip || (spot && displayName.trim()))
  const spreads = totalSpreads(names)
  const renderPage = (page) => (
    <WallPage
      page={page}
      names={names.filter((n) => n.page === page)}
      draft={!skip && status !== 'sent' && spot?.page === page ? spot : null}
      displayName={displayName}
      onName={setDisplayName}
      onPick={pick}
    />
  )
  const [leftPage, rightPage] = pagesOfSpread(spread)

  return (
    <>
      <Page side="left">
        <p className="hand">{W.kicker}</p>
        <h1>{W.heading}</h1>
        <p className="hand">{W.hint}</p>
        {renderPage(leftPage)}
        <div className="wall-foot"><span className="label">page {leftPage}</span>
          <button type="button" className="chip" disabled={spread === 1} onClick={() => setSpread(spread - 1)}>{W.earlier}</button>
        </div>
      </Page>
      <Page side="right">
        {renderPage(rightPage)}
        <div className="wall-actions">
          <label className="skip"><input type="checkbox" checked={skip} onChange={(e) => setSkip(e.target.checked)} />{W.skip}</label>
          <span className="hand">{W.signThen}</span>
          <button type="button" className="btn btn--small" disabled={!canSend} onClick={send}>{status === 'sending' ? W.sending : W.send}</button>
        </div>
        {W.messages[status] && <p role="status" className="hand">{W.messages[status]}</p>}
        <div className="wall-foot"><span className="label">page {rightPage}</span>
          <button type="button" className="chip" disabled={spread >= spreads} onClick={() => setSpread(spread + 1)}>{W.more}</button>
        </div>
      </Page>
    </>
  )
}
