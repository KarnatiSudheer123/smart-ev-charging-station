import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Zap } from 'lucide-react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const submit = (event) => {
    event.preventDefault()
    setMessage(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? 'Demo request received. A reset link will be available when the backend email service is connected.'
      : 'Enter a valid email address.')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-brand"><span><Zap size={20} fill="currentColor" /></span> EV <strong>CHARGE</strong></div>
        <div className="auth-heading"><span className="section-kicker">PASSWORD RESET</span><h1>Forgot your password?</h1><p>Enter your account email to request a reset.</p></div>
        <form className="auth-form" onSubmit={submit}>
          <label><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          {message && <p className="auth-info" role="status">{message}</p>}
          <button className="btn btn-primary auth-submit" type="submit">Continue <ArrowRight size={17} /></button>
        </form>
        <Link className="auth-back" to="/login"><ArrowLeft size={16} /> Back to sign in</Link>
      </div>
    </section>
  )
}
