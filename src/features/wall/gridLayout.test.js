import { describe, expect, it } from 'vitest'
import { firstFreeSpot, nearestFreeCell, takenCells, totalSpreads } from './gridLayout.js'

const fullPage = (page) => Array.from({ length: 8 }, (_, i) => ({ page, row: Math.floor(i / 2), col: i % 2 }))

describe('gridLayout', () => {
  it('snaps a click to the nearest free cell', () => {
    const taken = takenCells([{ page: 1, row: 1, col: 1 }], 1)
    expect(nearestFreeCell({ row: 1, col: 1 }, taken)).not.toEqual({ row: 1, col: 1 })
    expect(nearestFreeCell({ row: 3, col: 0 }, taken)).toEqual({ row: 3, col: 0 })
  })
  it('moves to the next page when one is full', () => {
    expect(firstFreeSpot(fullPage(1))).toEqual({ page: 2, row: 0, col: 0 })
  })
  it('offers a new spread once the last one is full', () => {
    expect(totalSpreads([...fullPage(1), ...fullPage(2)])).toBe(2)
    expect(totalSpreads(fullPage(1))).toBe(1)
  })
})
