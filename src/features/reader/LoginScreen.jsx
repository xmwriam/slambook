import { useState } from 'react'
import { signIn } from './readerApi.js'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [failed, setFailed] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const { error } = await signIn(email, password)
    setFailed(Boolean(error))
  }

  return (
    <form className="reader-card" onSubmit={submit}>
      <h1>for my eyes only</h1>
      <div className="field"><label htmlFor="email">email</label><input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className="field"><label htmlFor="password">password</label><input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      {failed && <p role="alert">couldn’t sign in</p>}
      <button className="btn" type="submit">open</button>
    </form>
  )
}
