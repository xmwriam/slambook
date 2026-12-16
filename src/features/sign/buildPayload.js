/** Splits form values into the fixed columns and free-form answers the server expects. */
export function buildPayload(version, values, doodle) {
  const { name = '', contact = '', message = '', website = '', ...answers } = values
  return { version, name: name.trim(), contact, message, answers, doodle: doodle ?? undefined, website }
}
