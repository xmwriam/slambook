import { expect, it } from 'vitest'
import { ANSWER_LABELS } from './answerLabels.js'

it('labels paired and single questions', () => {
  expect(ANSWER_LABELS.first_impression).toBe('first impression vs now: then')
  expect(ANSWER_LABELS.song).toBe('a song that reminds you of me')
})
