import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const [fullName, setFullName] = useState(user?.fullName || 'Alex Johnson')
  const [email, setEmail] = useState(user?.email || 'alex@example.com')
  const [mobile, setMobile] = useState('+1 555 0100')
  const [message, setMessage] = useState('')

  const submit = (event) => {
    event.preventDefault()
    setMessage('Demo profile updated. User API integration is pending.')
  }

  return (
    <section className="profile-page">
      <div className="container profile-layout">
        <div className="profile-summary">
          <span className="profile-avatar">{fullName.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
          <h1>{fullName}</h1><p>{email}</p><span className="profile-role">EV MEMBER</span>
        </div>
        <form className="profile-form" onSubmit={submit}>
          <div className="profile-form-heading"><span className="section-kicker">MY PROFILE</span><h2>Personal information</h2></div>
          <div className="profile-form-grid">
            <label><span>Full name</span><input value={fullName} onChange={(event) => setFullName(event.target.value)} /></label>
            <label><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label><span>Mobile number</span><input value={mobile} onChange={(event) => setMobile(event.target.value)} /></label>
          </div>
          {message && <p className="auth-info" role="status">{message}</p>}
          <button type="submit" className="btn btn-primary">Save changes</button>
        </form>
      </div>
    </section>
  )
}
