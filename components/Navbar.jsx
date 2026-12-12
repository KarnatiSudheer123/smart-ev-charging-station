import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Find Stations', to: '/find-stations' },
    { label: 'How It Works', to: '/#how-it-works' },
    { label: 'About', to: '/about' },
  ]

  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link className="brand" to="/" aria-label="EV Charge home" onClick={closeMenu}>
          <span className="brand-mark"><Zap size={21} fill="currentColor" /></span>
          <span>EV <strong>CHARGE</strong></span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-menu ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.label}
              className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
              to={link.to}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <Link className="btn btn-ghost nav-login" to="/login" onClick={closeMenu}>LOGIN</Link>
          <Link className="btn btn-primary nav-register" to="/register" onClick={closeMenu}>REGISTER</Link>
        </div>
      </div>
    </header>
  )
}
