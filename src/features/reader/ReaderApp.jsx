import LoginScreen from './LoginScreen.jsx'
import MfaScreen from './MfaScreen.jsx'
import ReadingBook from './ReadingBook.jsx'
import { useOwnerSession } from './useOwnerSession.js'

/** Private route (#read). Security lives in the database; this only chooses what to show. */
export default function ReaderApp() {
  const { state, refresh } = useOwnerSession()
  if (state === 'loading') return null
  if (state === 'signedOut') return <LoginScreen />
  if (state === 'needsMfa') return <MfaScreen onDone={refresh} />
  return <ReadingBook />
}
