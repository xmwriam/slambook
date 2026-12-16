import { useEffect, useState } from 'react'
import Page from '../../components/Page.jsx'
import { useBookStatus } from '../gate/useBookStatus.js'
import EntrySpread from './EntrySpread.jsx'
import { fetchEntries, fetchEntryNames } from './readerApi.js'
import { useEntryPager } from './useEntryPager.js'

function useLoaded(load) {
  const [items, setItems] = useState(null)
  useEffect(() => { load().then(setItems).catch(() => setItems([])) }, [load])
  return items
}

const Shell = ({ turning, children }) => (
  <main className="stage"><div className="book"><div className="spread">{children}</div>{turning && <div className="turn" aria-hidden="true" />}</div></main>
)

function NamesSoFar() {
  const names = useLoaded(fetchEntryNames)
  return (
    <Shell>
      <Page side="left">
        <p className="hand">the book is still open</p>
        <h1>{names ? `${names.length} signed so far` : '…'}</h1>
        <ul className="names-list">{names?.map((n) => <li key={n.id}>{n.name}</li>)}</ul>
      </Page>
      <Page side="right"><p className="hand">the pages open at midnight on 31 dec ♡</p></Page>
    </Shell>
  )
}

function EntriesBook() {
  const entries = useLoaded(fetchEntries)
  const pager = useEntryPager(entries?.length ?? 0)
  if (!entries) return null
  if (!entries.length) return <Shell><Page side="left"><h1>no pages yet</h1></Page><Page side="right" /></Shell>
  return (
    <Shell turning={pager.turning}>
      <EntrySpread entry={entries[pager.index]} position={pager.index} total={entries.length} onPrev={pager.prev} onNext={pager.next} />
    </Shell>
  )
}

export default function ReadingBook() {
  const status = useBookStatus()
  if (status === 'loading') return null
  return status === 'open' ? <NamesSoFar /> : <EntriesBook />
}
