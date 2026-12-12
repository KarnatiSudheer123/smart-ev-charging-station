import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { login as loginApi } from '../services/authService'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { loginDemo, loginBackend } = useAuth()

  const submit = async (event) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Enter both your email and password.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    try {
      const auth = await loginApi(email, password)
      loginBackend(auth)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch {
      loginDemo(email)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-brand"><span><Zap size={20} fill="currentColor" /></span> EV <strong>CHARGE</strong></div>
        <div className="auth-heading"><span className="section-kicker">WELCOME BACK</span><h1>Sign in to your account</h1><p>Manage bookings and find available chargers.</p></div>
        <form className="auth-form" onSubmit={submit} noValidate>
          <label><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" /></label>
          <label><span>Password</span><div className="auth-password"><input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="current-password" /><button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <div className="auth-row"><label className="auth-check"><input type="checkbox" /> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>
          <button className="btn btn-primary auth-submit" type="submit">Sign in <ArrowRight size={17} /></button>
        </form>
        <p className="auth-switch">New to EV Charge? <Link to="/register">Create an account</Link></p>
        <p className="auth-demo-note">Frontend demo authentication — no credentials are sent to a server.</p>
      </div>
    </section>
  )
}
