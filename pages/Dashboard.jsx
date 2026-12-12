import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  BatteryCharging,
  CalendarClock,
  ChevronDown,
  Menu,
  MapPinned,
  Search,
  Zap,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ThemeToggle from '../components/ThemeToggle'
import StatisticsCard from '../components/StatisticsCard'
import BookingCard from '../components/BookingCard'
import DashboardLayout from '../layouts/DashboardLayout'
import { recentBookings, recentTransactions } from '../data/bookings'
import { useAuth } from '../context/AuthContext'

const chargingData = [
  { 
    month: 'JAN', 
    sessions: 320 
  },
  { 
    month: 'FEB', 
    sessions: 350 
  },
  { 
    month: 'MAR', 
    sessions: 380 
  },
  { 
    month: 'APR', 
    sessions: 400 
  },
  { 
    month: 'MAY', 
    sessions: 420 
  },
  { 
    month: 'JUN', 
    sessions: 450 
  },
  { 
    month: 'JUL', 
    sessions: 460 
  },
  { 
    month: 'AUG', 
    sessions: 470 
  },
  { 
    month: 'SEP', 
    sessions: 490 
  },
  { 
    month: 'OCT', 
    sessions: 510 
  },
  { 
    month: 'NOV', 
    sessions: 530 
  },
  { 
    month: 'DEC', 
    sessions: 470 
  },
]

const availabilityData = [
  { 
    day: 'MON', 
    available: 7 
  },
  { 
    day: 'TUE', 
    available: 6 
  },
  { 
    day: 'WED', 
    available: 8 
  },
  { 
    day: 'THU', 
    available: 5 
  },
  { 
    day: 'FRI', 
    available: 4 
  },
  { 
    day: 'SAT', 
    available: 7 
  },
  { 
    day: 'SUN', 
    available: 6 
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [profileOpen, setProfileOpen] = useState(false)
  const [toast, setToast] = useState('')

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2800)
  }

  return (
    <DashboardLayout>
      {({ onMenu }) => (
        <div className="dashboard-page">
          <header className="dashboard-header">
            <div className="header-left">
              <button type="button" className="mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={21} /></button>
              <div>
                <h1>Good morning, Karnati!</h1>
                <p>Here is what is happening with your EV charging.</p>
              </div>
            </div>
            <div className="dashboard-header-actions">
              <ThemeToggle />
              <button type="button" className="header-icon-button" onClick={() => showToast('No new notifications')} aria-label="Notifications">
                <Bell size={19} /><span />
              </button>
              <div className="profile-menu-wrap">
                <button type="button" className="profile-button" onClick={() => setProfileOpen((current) => !current)}>
                  <span className="avatar">KS</span>
                  <div><strong>Karnati Sudheer</strong><small>EV MEMBER</small></div>
                  <ChevronDown size={16} />
                </button>
                {profileOpen && (
                  <div className="profile-dropdown">
                    <button type="button" onClick={() => navigate('/profile')}>My profile</button>
                    <button type="button" onClick={() => navigate('/settings')}>Settings</button>
                    <button type="button" onClick={() => { logout(); navigate('/login', { replace: true }) }}>Log out</button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {toast && <div className="dashboard-toast" role="status">{toast}</div>}

          <section className="dashboard-content">
            <div className="dashboard-stat-grid">
              <StatisticsCard icon={MapPinned} value="25" label="Nearby stations" detail="+3 this week" />
              <StatisticsCard icon={Zap} value="68" label="Available chargers" detail="27 demo locations" />
              <StatisticsCard icon={CalendarClock} value="2" label="Upcoming bookings" detail="Next at 09:30 AM" />
              <StatisticsCard icon={BatteryCharging} value="18" label="Charging sessions" detail="+4 this month" />
            </div>

            <div className="quick-search-row">
              <div>
                <span className="section-kicker">QUICK SEARCH</span>
                <h2>Ready for your next charge?</h2>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => navigate('/find-stations')}>
                <Search size={18} /> Find a station
              </button>
            </div>

            <div className="dashboard-grid">
              <section className="dashboard-card charging-chart-card">
                <div className="card-heading">
                  <div><h2>Charging statistics</h2><p>Monthly charging sessions</p></div>
                  <select aria-label="Charging statistics period" defaultValue="2026">
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                  </select>
                </div>
                <div className="chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chargingData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="chargingGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="sessions" stroke="#38bdf8" strokeWidth={3} fill="url(#chargingGradient)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section className="dashboard-card availability-card">
                <div className="card-heading">
                  <div><h2>Availability overview</h2><p>Available chargers</p></div>
                </div>
                <div className="availability-chart-wrap">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={availabilityData} margin={{ top: 8, right: 0, left: -24, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="available" fill="#22c55e" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </div>

            <section className="dashboard-card recent-bookings">
              <div className="card-heading">
                <div><h2>Recent bookings</h2><p>Your latest charging reservations</p></div>
                <button type="button" className="text-link" onClick={() => navigate('/booking-history')}>View all</button>
              </div>
              <div className="booking-card-grid">
                {recentBookings.slice(0, 3).map((booking) => <BookingCard key={booking.id} booking={booking} />)}
              </div>
            </section>

            <section className="dashboard-card transaction-table-card">
              <div className="card-heading">
                <div><h2>Recent transactions</h2><p>Your latest demo payments</p></div>
                <button type="button" className="text-link" onClick={() => navigate('/transactions')}>View all</button>
              </div>
              <div className="table-scroll">
                <table className="dashboard-table">
                  <thead><tr><th>Transaction</th><th>Station</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                  <tbody>
                    {recentTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>{transaction.id}</td><td>{transaction.station}</td><td>{transaction.date}</td>
                        <td><strong>{transaction.amount}</strong></td>
                        <td><span className="paid-status">{transaction.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        </div>
      )}
    </DashboardLayout>
  )
}
