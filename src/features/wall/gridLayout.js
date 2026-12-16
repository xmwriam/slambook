import { WALL } from '../../config.js'

const key = (row, col) => `${row},${col}`
export const CELLS_PER_PAGE = WALL.cols * WALL.rows

export const pagesOfSpread = (spread) => [2 * spread - 1, 2 * spread]
export const spreadOfPage = (page) => Math.ceil(page / 2)

/** @returns {Set<string>} occupied "row,col" keys on one page */
export const takenCells = (names, page) => new Set(names.filter((n) => n.page === page).map((n) => key(n.row, n.col)))

/** Nearest free cell to a point given in grid units (cell centres sit on whole numbers). */
export function nearestFreeCell(point, taken, { cols, rows } = WALL) {
  let best = null
  let bestDistance = Infinity
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const distance = (row - point.row) ** 2 + (col - point.col) ** 2
      if (!taken.has(key(row, col)) && distance < bestDistance) [best, bestDistance] = [{ row, col }, distance]
    }
  }
  return best
}

/** First free spot, scanning pages in order. Pages are unbounded, so the wall never runs out. */
export function firstFreeSpot(names) {
  for (let page = 1; ; page++) {
    const cell = nearestFreeCell({ row: 0, col: 0 }, takenCells(names, page))
    if (cell) return { page, ...cell }
  }
}

/** Spreads to offer: every filled one, plus a blank one when the last is full. */
export function totalSpreads(names) {
  const last = spreadOfPage(names.reduce((max, n) => Math.max(max, n.page), 1))
  const filled = names.filter((n) => spreadOfPage(n.page) === last).length
  return filled >= 2 * CELLS_PER_PAGE ? last + 1 : last
}
