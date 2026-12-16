import Page from '../../components/Page.jsx'
import { COPY } from '../../copy.js'
import DoodleCanvas from '../doodle/DoodleCanvas.jsx'
import { useDoodle } from '../doodle/useDoodle.js'
import Field from './Field.jsx'
import { FORMS } from './formConfig.js'
import { useSignForm } from './useSignForm.js'

export default function SignSpread({ version, onSigned }) {
  const config = FORMS[version]
  const doodle = useDoodle()
  const form = useSignForm(version, doodle)

  const renderItem = (item) =>
    item.type === 'doodle'
      ? <DoodleCanvas key={item.id} doodle={doodle} />
      : <Field key={item.id} item={item} values={form.values} onChange={form.setValue} />

  return (
    <>
      <Page side="left">
        <p className="hand">{config.kicker}</p>
        <h1>{config.heading}</h1>
        {config.left.map(renderItem)}
      </Page>
      <Page side="right">
        {config.right.map(renderItem)}
        <input className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" onChange={(e) => form.setValue('website', e.target.value)} />
        <div className="actions">
          <button type="button" className="btn" disabled={!form.canContinue} onClick={() => onSigned(form.buildDraft())}>
            {COPY.sign}
          </button>
        </div>
      </Page>
    </>
  )
}
