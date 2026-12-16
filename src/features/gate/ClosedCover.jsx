/** Public view after closing. Shows nothing about the contents. */
export default function ClosedCover() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div>
        <p style={{ font: '600 30px var(--font-hand)', color: 'var(--berry)' }}>signing closed</p>
        <h1 style={{ font: 'italic 600 44px var(--font-display)', color: 'var(--berry)' }}>farewell slambook</h1>
        <p>the book closed at midnight on 31 dec · thank you ♡</p>
      </div>
    </main>
  )
}
