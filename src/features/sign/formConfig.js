const text = (id, label, placeholder, extra = {}) => ({ id, label, placeholder, type: 'text', max: 400, ...extra })
const area = (id, label, placeholder, size = 'md', extra = {}) => ({ id, label, placeholder, type: 'textarea', size, max: 400, ...extra })

const name = text('name', 'your name', 'what do I call you?', { max: 60 })
const contact = text('contact', 'stay in touch', 'insta / number / email', { max: 120 })
const threeWords = text('three_words', 'describe me in 3 words', 'one, two, three')
const song = text('song', 'a song that reminds you of me', 'song or artist')
const doodle = { id: 'doodle', type: 'doodle' }

/** Declarative description of each form: edit fields here, not in components. */
export const FORMS = {
  wish: {
    kicker: 'just here to wish me?',
    heading: 'leave me a note',
    left: [name, contact, doodle],
    right: [area('message', 'your little message', 'write me something I can re-read in a new city', 'xl', { max: 2000 }), threeWords, song],
  },
  close: {
    kicker: 'for the ones who’ve been there',
    heading: 'for the real ones',
    left: [name, contact, area('favourite_memory', 'favourite memory of us', 'the one you’d replay if you could', 'xl'), area('roast', 'roast me, lovingly', 'one thing I do too much'), area('never_change', 'never change this', 'one thing')],
    right: [
      { id: 'then_now', type: 'pair', label: 'first impression vs now', fields: [{ id: 'first_impression', label: 'then', placeholder: 'what you thought when we met' }, { id: 'now', label: 'now', placeholder: 'what you know now' }] },
      area('message', 'your little message', 'say what you’d say at the airport', 'lg', { max: 2000 }),
      threeWords, song, doodle,
    ],
  },
}
