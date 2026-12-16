import { useEffect, useState } from 'react'
import Page from '../../components/Page.jsx'
import { COPY } from '../../copy.js'
import { ANSWER_LABELS } from './answerLabels.js'
import { doodleUrl } from './readerApi.js'

const formatDate = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

function Doodle({ path }) {
  const [url, setUrl] = useState(null)
  useEffect(() => { setUrl(null); if (path) doodleUrl(path).then(setUrl) }, [path])
  return url ? <img className="entry-doodle" src={url} alt="their doodle" /> : null
}

/** One entry as an open spread. All visitor text is rendered as plain text. */
export default function EntrySpread({ entry, position, total, onPrev, onNext }) {
  const answers = Object.entries(entry.answers ?? {}).filter(([, value]) => String(value).trim())
  return (
    <>
      <Page side="left">
        <p className="hand">{COPY.choice[entry.version]?.title}</p>
        <h1>{entry.name}</h1>
        <p className="label">{formatDate(entry.created_at)}{entry.contact && ` · ${entry.contact}`}</p>
        <p className="entry-body">{entry.message}</p>
        <div className="wall-foot">
          <button type="button" className="chip" disabled={position === 0} onClick={onPrev}>← previous</button>
          <span className="label">{position + 1} of {total}</span>
        </div>
      </Page>
      <Page side="right">
        <Doodle path={entry.doodle_path} />
        <dl className="answers">
          {answers.map(([key, value]) => (
            <div key={key}><dt className="label">{ANSWER_LABELS[key] ?? key}</dt><dd>{String(value)}</dd></div>
          ))}
        </dl>
        <div className="wall-foot"><span />
          <button type="button" className="chip" disabled={position + 1 >= total} onClick={onNext}>next →</button>
        </div>
      </Page>
    </>
  )
}
