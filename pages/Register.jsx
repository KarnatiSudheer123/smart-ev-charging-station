import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { register as registerApi } from '../services/authService'

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', mobile: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { loginDemo, loginBackend } = useAuth()

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    if (Object.values(form).some((value) => !value.trim())) {
      setError('Complete every registration field.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Enter a valid email address.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    try {
      const auth = await registerApi({
        fullName: form.fullName,
        email: form.email,
        mobileNumber: form.mobile,
        password: form.password,
      })
      loginBackend(auth)
      navigate('/dashboard', { replace: true })
    } catch (requestError) {
      if (requestError.response?.status === 409) {
        setError('An account already exists for this email.')
        return
      }
      loginDemo(form.email, form.fullName)
      navigate('/dashboard', { replace: true })
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-brand"><span><Zap size={20} fill="currentColor" /></span> EV <strong>CHARGE</strong></div>
        <div className="auth-heading"><span className="section-kicker">JOIN EV CHARGE</span><h1>Create your account</h1><p>Set up your profile and start reserving charging slots.</p></div>
        <form className="auth-form auth-form-grid" onSubmit={submit} noValidate>
          <label><span>Full name</span><input name="fullName" value={form.fullName} onChange={update} placeholder="Karnati Sudheer" autoComplete="name" /></label>
          <label><span>Email address</span><input name="email" type="email" value={form.email} onChange={update} placeholder="karnatisudheer3@gmail.com" autoComplete="email" /></label>
          <label><span>Mobile number</span><input name="mobile" value={form.mobile} onChange={update} placeholder="+91 7997248754" autoComplete="tel" /></label>
          <label><span>Password</span><input name="password" type="password" value={form.password} onChange={update} placeholder="Minimum 8 characters" autoComplete="new-password" /></label>
          <label><span>Confirm password</span><input name="confirmPassword" type="password" value={form.confirmPassword} onChange={update} placeholder="Repeat password" autoComplete="new-password" /></label>
          {error && <p className="auth-error auth-error-grid" role="alert">{error}</p>}
          <button className="btn btn-primary auth-submit auth-submit-grid" type="submit">Create account <ArrowRight size={17} /></button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </section>
  )
}
