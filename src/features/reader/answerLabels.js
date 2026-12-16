import { FORMS } from '../sign/formConfig.js'

const labelsFor = (item) => {
  if (item.type === 'doodle') return []
  if (item.type === 'pair') return item.fields.map((f) => [f.id, `${item.label}: ${f.label}`])
  return [[item.id, item.label]]
}

/** Maps stored answer keys back to the question text shown on the form. */
export const ANSWER_LABELS = Object.fromEntries(
  Object.values(FORMS).flatMap((form) => [...form.left, ...form.right]).flatMap(labelsFor),
)
