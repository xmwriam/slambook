export default function Field({ item, values, onChange }) {
  if (item.type === 'pair') {
    return (
      <div className="field">
        <span className="label">{item.label}</span>
        <div className="pair">
          {item.fields.map((f) => <Field key={f.id} item={{ ...f, type: 'textarea', size: 'md', max: 400 }} values={values} onChange={onChange} />)}
        </div>
      </div>
    )
  }
  const id = `field-${item.id}`
  const Input = item.type === 'textarea' ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{item.label}</label>
      <Input id={id} className={`input--${item.size ?? 'sm'}`} value={values[item.id] ?? ''} maxLength={item.max} placeholder={item.placeholder} onChange={(e) => onChange(item.id, e.target.value)} />
    </div>
  )
}
