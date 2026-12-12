import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap } from 'lucide-react'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (password.length < 8) setMessage('Password must contain at least 8 characters.')
    else if (password !== confirmPassword) setMessage('Passwords do not match.')
    else setMessage('Demo password reset complete. Connect the backend reset endpoint before production use.')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-brand"><span><Zap size={20} fill="currentColor" /></span> EV <strong>CHARGE</strong></div>
        <div className="auth-heading"><span className="section-kicker">NEW PASSWORD</span><h1>Reset your password</h1><p>Choose a strong password for your account.</p></div>
        <form className="auth-form" onSubmit={submit}>
          <label><span>New password</span><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" /></label>
          <label><span>Confirm password</span><input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" /></label>
          {message && <p className="auth-info" role="status">{message}</p>}
          <button className="btn btn-primary auth-submit" type="submit">Reset password <ArrowRight size={17} /></button>
        </form>
        <p className="auth-switch"><Link to="/login">Return to sign in</Link></p>
      </div>
    </section>
  )
}
