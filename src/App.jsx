import { lazy, Suspense } from 'react'
import { useBookStatus } from './features/gate/useBookStatus.js'
import ClosedCover from './features/gate/ClosedCover.jsx'
import Book from './features/book/Book.jsx'

// Loaded only on #read, so the public bundle never contains the reading screens.
const ReaderApp = lazy(() => import('./features/reader/ReaderApp.jsx'))

function PublicApp() {
  const status = useBookStatus()
  if (status === 'loading') return null
  return status === 'closed' ? <ClosedCover /> : <Book />
}

export default function App() {
  if (window.location.hash === '#read') return <Suspense fallback={null}><ReaderApp /></Suspense>
  return <PublicApp />
}
