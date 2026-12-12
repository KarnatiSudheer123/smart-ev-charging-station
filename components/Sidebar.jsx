import { NavLink, useNavigate } from 'react-router-dom'
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  History,
  LayoutDashboard,
  LogOut,
  MapPinned,
  Settings,
  UserRound,
  Zap,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Sidebar({ collapsed, onToggle, open, onClose }) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    onClose()
    navigate('/login', { replace: true })
  }

  const links = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Find Stations', to: '/find-stations', icon: MapPinned },
    { label: 'My Bookings', to: '/booking-history', icon: CalendarClock },
    { label: 'Transactions', to: '/transactions', icon: History },
    { label: 'Prediction', to: '/prediction', icon: Zap },
  ]

  const accountLinks = [
    { label: 'My Profile', to: '/profile', icon: UserRound },
    { label: 'Settings', to: '/settings', icon: Settings },
  ]

  return (
    <>
      {open && <button className="sidebar-backdrop" type="button" onClick={onClose} aria-label="Close sidebar" />}
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${open ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink className="brand" to="/" onClick={onClose}>
            <span className="brand-mark"><Zap size={20} fill="currentColor" /></span>
            {!collapsed && <span>EV <strong>CHARGE</strong></span>}
          </NavLink>
          <button type="button" className="sidebar-collapse" onClick={onToggle} aria-label="Toggle sidebar">
            {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          <span className="sidebar-label">MAIN MENU</span>
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={onClose}>
              <Icon size={19} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
          <span className="sidebar-label account-label">ACCOUNT</span>
          {accountLinks.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={onClose}>
              <Icon size={19} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="sidebar-link sidebar-logout" onClick={handleLogout}>
          <LogOut size={19} />
          {!collapsed && <span>LOG OUT</span>}
        </button>
      </aside>
    </>
  )
}
