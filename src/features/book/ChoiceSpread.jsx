import Page from '../../components/Page.jsx'
import { COPY } from '../../copy.js'

export default function ChoiceSpread({ onPick }) {
  return (
    <>
      <Page side="left">
        <p className="hand">{COPY.kicker}</p>
        <h1>{COPY.title.join(' ')}</h1>
        <p>{COPY.tagline}</p>
      </Page>
      <Page side="right">
        <p className="hand">{COPY.prompt}</p>
        {Object.entries(COPY.choice).map(([version, { title, body }]) => (
          <button key={version} type="button" className={`choice choice--${version}`} onClick={() => onPick(version)}>
            <h2>{title}</h2>
            <span>{body}</span>
            <span className="hand">sign here →</span>
          </button>
        ))}
      </Page>
    </>
  )
}
