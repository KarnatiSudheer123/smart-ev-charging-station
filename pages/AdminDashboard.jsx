import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  BatteryCharging,
  Building2,
  ChevronDown,
  CircleDollarSign,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Users,
  Zap,
  CalendarClock,
  MapPinned,
  MoreHorizontal,
  LogOut,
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
import { useAuth } from '../context/AuthContext'

const revenueData = [
  { month: 'JAN', revenue: '₹95,000', bookings: 250 },
  { month: 'FEB', revenue: '₹1,05,000', bookings: 280 },
  { month: 'MAR', revenue: '₹1,15,000', bookings: 310 },
  { month: 'APR', revenue: '₹1,25,000', bookings: 330 },
  { month: 'MAY', revenue: '₹1,35,000', bookings: 350 },
  { month: 'JUN', revenue: '₹1,45,000', bookings: 380 },
  { month: 'JUL', revenue: '₹1,50,000', bookings: 400 },
  { month: 'AUG', revenue: '₹1,55,000', bookings: 410 },
  { month: 'SEP', revenue: '₹1,65,000', bookings: 440 },
  { month: 'OCT', revenue: '₹1,75,000', bookings: 470 },
  { month: 'NOV', revenue: '₹1,85,000', bookings: 4500 },
  { month: 'DEC', revenue: '₹2,40,000', bookings: 730 },
]

const stations = [
  { 
    id: 'EV-001', 
    name: 'ChargeZone Station', 
    city: 'Warangal', 
    chargers: 11, 
    available: 8, 
    status: 'Active', 
    revenue: '₹4,500' 
  },
  { 
    id: 'EV-002', 
    name: 'Tata Power Station', 
    city: 'Hanamkonda', 
    chargers: 12, 
    available: 5, 
    status: 'Active', 
    revenue: '₹3,200' 
  },
  { 
    id: 'EV-003', 
    name: 'Tata Power Station', 
    city: 'Warangal', 
    chargers: 16, 
    available: 12, 
    status: 'Active', 
    revenue: '₹5,100' 
  },
  { 
    id: 'EV-004', 
    name: 'Tata Power Station', 
    city: 'Warangal', 
    chargers: 11, 
    available: 3, 
    status: 'Active', 
    revenue: '₹2,800' 
  },
  { 
    id: 'EV-005', 
    name: 'Ather Grid Station', 
    city: 'Hanamkonda', 
    chargers: 13, 
    available: 0, 
    status: 'Active', 
    revenue: '₹1,800' 
  },
  { 
    id: 'EV-006', 
    name: 'Bolt.Earth Station', 
    city: 'Warangal', 
    chargers: 11, 
    available: 0, 
    status: 'Inactive', 
    revenue: '₹0' 
  },
  { 
    id: 'EV-007', 
    name: 'Star Engineering Station', 
    city: 'Warangal', 
    chargers: 11, 
    available: 0, 
    status: 'Active', 
    revenue: '₹1,500' 
  },
]

const users = [
  { 
    id: 'USR001', 
    name: 'Rahul Kumar', 
    email: 'rahul@example.com', 
    sessions: 8, 
    joined: '01-01-2026', 
    status: 'Active' 
  },
  { 
    id: 'USR002', 
    name: 'Priya Sharma', 
    email: 'priya@example.com', 
    sessions: 5, 
    joined: '05-01-2026', 
    status: 'Active' 
  },
  { 
    id: 'USR003', 
    name: 'Kiran Reddy', 
    email: 'kiran@example.com', 
    sessions: 4, 
    joined: '12-02-2026', 
    status: 'Active' 
  },
  { 
    id: 'USR004', 
    name: 'Sneha Rao', 
    email: 'sneha@example.com', 
    sessions: 6, 
    joined: '20-02-2026', 
    status: 'active' 
  },
  { 
    id: 'USR005', 
    name: 'Arjun Kumar', 
    email: 'arjun@example.com', 
    sessions: 3, 
    joined: '15-03-2026', 
    status: 'active' 
  },
  { 
    id: 'USR006', 
    name: 'Sravani', 
    email: 'sravani@example.com', 
    sessions: 2, 
    joined: '10-04-2026', 
    status: 'active'
  },
  { 
    id: 'USR007', 
    name: 'Naveen Reddy', 
    email: 'naveen@example.com', 
    sessions: 4, 
    joined: '18-05-2026', 
    status: 'active' 
  },
  { 
    id: 'USR008', 
    name: 'Anjali', 
    email: 'anjali@example.com', 
    sessions: 1, 
    joined: '25-06-2026', 
    status: 'active' 
  },
  { 
    id: 'USR009', 
    name: 'Rohit', 
    email: 'rohit@example.com', 
    sessions: 0, 
    joined: '05-07-2026', 
    status: 'active' 
  },
  { 
    id: 'USR004', 
    name: 'Divya', 
    email: 'divya@example.com', 
    sessions: 2, 
    joined: '12-08-2026', 
    status: 'active' 
  },
]

const transactions = [
  { 
    id: 'TXN001', 
    user: 'Rahul Kumar', 
    station: 'ChargeZone Station', 
    amount: '₹450', 
    date: '01-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN002', 
    user: 'Priya Sharma', 
    station: 'Tata Power Station', 
    amount: '₹320', 
    date: '02-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN003', 
    user: 'Kiran Reddy', 
    station: 'Ather Grid Station', 
    amount: '₹240', 
    date: '03-12-2026', 
    status: 'Unpaid' 
  },
  { 
    id: 'TXN004', 
    user: 'Sneha Rao', 
    station: 'Tata Power Station', 
    amount: '₹510', 
    date: '04-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN005', 
    user: 'Arjun Kumar', 
    station: 'ChargeZone Station', 
    amount: '₹600', 
    date: '05-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN006', 
    user: 'Sravani', 
    station: 'Ather Grid Station', 
    amount: '₹180', 
    date: '06-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN007', 
    user: 'Naveen Reddy', 
    station: 'Tata Power Station', 
    amount: '₹400', 
    date: '07-12-2026', 
    status: 'Unpaid' 
  },
  { 
    id: 'TXN008', 
    user: 'Anjali', 
    station: 'ChargeZone Station', 
    amount: '₹550', 
    date: '08-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN009', 
    user: 'Rohit', 
    station: 'Tata Power Station', 
    amount: '₹300', 
    date: '09-12-2026', 
    status: 'Paid' 
  },
  { 
    id: 'TXN010', 
    user: 'Divya', 
    station: 'Ather Grid Station', 
    amount: '₹350', 
    date: '10-12-2026', 
    status: 'Unpaid' 
  },

]

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [stationSearch, setStationSearch] = useState('')
  const [stationStatus, setStationStatus] = useState('All')
  const [stationPage, setStationPage] = useState(1)
  const [userSearch, setUserSearch] = useState('')
  const [toast, setToast] = useState('')

  const filteredStations = useMemo(() => stations.filter((station) => {
    const matchesSearch = `${station.name} ${station.city}`.toLowerCase().includes(stationSearch.toLowerCase())
    const matchesStatus = stationStatus === 'All' || station.status === stationStatus
    return matchesSearch && matchesStatus
  }), [stationSearch, stationStatus])

  const filteredUsers = useMemo(() => users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(userSearch.toLowerCase())
  ), [userSearch])

  const notify = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard, active: true },
    { label: 'Stations', icon: MapPinned },
    { label: 'Bookings', icon: CalendarClock },
    { label: 'Users', icon: Users },
    { label: 'Revenue', icon: CircleDollarSign },
  ]

  return (
    <div className={`admin-shell ${collapsed ? 'admin-collapsed' : ''}`}>
      {mobileOpen && <button type="button" className="admin-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close admin sidebar" />}
      <aside className={`admin-sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="admin-brand">
          <button type="button" className="admin-logo" onClick={() => navigate('/')} aria-label="Go to EV Charge home"><Zap size={20} fill="currentColor" /></button>
          {!collapsed && <strong>EV <span>CHARGE</span></strong>}
        </div>
        <nav aria-label="Admin navigation">
          {!collapsed && <small>ADMIN MENU</small>}
          {navItems.map(({ label, icon: Icon, active }) => (
            <button type="button" key={label} className={active ? 'active' : ''} onClick={() => notify(`${label} section selected`)}>
              <Icon size={19} /><span>{label}</span>
            </button>
          ))}
          {!collapsed && <small>MANAGEMENT</small>}
          <button type="button" onClick={() => notify('Settings opened')}><Settings size={19} /><span>Settings</span></button>
        </nav>
        <button type="button" className="admin-sidebar-collapse" onClick={() => setCollapsed((current) => !current)} aria-label="Collapse sidebar">
          <ChevronDown size={16} />
        </button>
        <button type="button" className="admin-logout" onClick={() => { logout(); navigate('/login', { replace: true }) }}>
          <LogOut size={19} /><span>LOG OUT</span>
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div className="admin-header-title">
            <button type="button" className="admin-mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open admin navigation"><Menu size={21} /></button>
            <div><h1>Admin Dashboard</h1><p>Charging network overview</p></div>
          </div>
          <div className="admin-header-actions">
            <ThemeToggle />
            <button type="button" className="admin-icon-button" onClick={() => notify('No critical alerts')} aria-label="Notifications">
              <Bell size={18} /><span />
            </button>
            <button type="button" className="admin-profile" onClick={() => notify('Admin profile selected')}>
              <b>RM</b><div><strong>Robert Miles</strong><small>Administrator</small></div><ChevronDown size={15} />
            </button>
          </div>
        </header>

        {toast && <div className="admin-toast" role="status">{toast}</div>}

        <div className="admin-content">
          <section className="admin-kpi-grid">
            {[
              [Users, '12,480', 'Total users', '+8.2%', 'blue'],
              [Building2, '86', 'Charging stations', '+4 this month', 'cyan'],
              [Zap, '642', 'Total chargers', '86% networked', 'violet'],
              [BatteryCharging, '386', 'Available chargers', '60.1% capacity', 'green'],
              [CalendarClock, '1,284', 'Total bookings', '+12.4%', 'orange'],
              [CircleDollarSign, '$35.2K', 'Monthly revenue', '+9.6%', 'navy'],
            ].map(([Icon, value, label, detail, color]) => (
              <article className="admin-kpi" key={label}>
                <div className={`admin-kpi-icon ${color}`}><Icon size={20} /></div>
                <div><strong>{value}</strong><span>{label}</span><small>{detail}</small></div>
              </article>
            ))}
          </section>

          <section className="admin-analytics-grid">
            <article className="admin-card revenue-chart-card">
              <div className="admin-card-heading">
                <div><h2>Revenue statistics</h2><p>Monthly platform revenue</p></div>
                <select defaultValue="2026" aria-label="Revenue period"><option>2026</option><option>2025</option></select>
              </div>
              <div className="admin-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData} margin={{ top: 12, right: 5, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="adminRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.38} />
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="#38bdf8" strokeWidth={3} fill="url(#adminRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="admin-card booking-chart-card">
              <div className="admin-card-heading">
                <div><h2>Booking analytics</h2><p>Reservations per month</p></div>
              </div>
              <div className="admin-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData} margin={{ top: 12, right: 0, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#22c55e" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>
          </section>

          <section className="admin-card admin-table-card">
            <div className="admin-card-heading admin-table-heading">
              <div><h2>Charging stations</h2><p>Manage network locations and status</p></div>
              <div className="admin-table-tools">
                <label><Search size={15} /><input value={stationSearch} onChange={(event) => setStationSearch(event.target.value)} placeholder="Search stations" /></label>
                <select value={stationStatus} onChange={(event) => setStationStatus(event.target.value)} aria-label="Filter station status">
                  <option>All</option><option>Active</option><option>Maintenance</option><option>Offline</option>
                </select>
              </div>
            </div>
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead><tr><th>Station</th><th>Location</th><th>Chargers</th><th>Available</th><th>Revenue</th><th>Status</th><th /></tr></thead>
                <tbody>
                  {filteredStations.map((station) => (
                    <tr key={station.id}>
                      <td><div className="admin-station-cell"><span><Zap size={15} /></span><div><strong>{station.name}</strong><small>{station.id}</small></div></div></td>
                      <td>{station.city}</td><td>{station.chargers}</td><td><strong>{station.available}</strong></td><td>{station.revenue}</td>
                      <td><span className={`admin-status ${station.status.toLowerCase()}`}>{station.status}</span></td>
                      <td><button type="button" className="admin-row-menu" onClick={() => notify(`${station.name} actions opened`)} aria-label={`Actions for ${station.name}`}><MoreHorizontal size={17} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="admin-pagination">
              <span>{filteredStations.length} stations</span>
              <div>
                <button type="button" disabled={stationPage === 1} onClick={() => setStationPage((page) => page - 1)}>Previous</button>
                <button type="button" className="active" onClick={() => setStationPage(1)}>1</button>
                <button type="button" disabled={stationPage === 2} onClick={() => setStationPage(2)}>2</button>
                <button type="button" disabled={stationPage === 2} onClick={() => setStationPage(2)}>Next</button>
              </div>
            </div>
          </section>

          <section className="admin-bottom-grid">
            <article className="admin-card admin-users-card">
              <div className="admin-card-heading admin-table-heading">
                <div><h2>User management</h2><p>Recent registered users</p></div>
                <label className="admin-user-search"><Search size={15} /><input value={userSearch} onChange={(event) => setUserSearch(event.target.value)} placeholder="Search users" /></label>
              </div>
              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead><tr><th>User</th><th>Sessions</th><th>Joined</th><th>Status</th></tr></thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id}>
                        <td><div className="admin-user-cell"><b>{user.name.split(' ').map((part) => part[0]).join('')}</b><div><strong>{user.name}</strong><small>{user.email}</small></div></div></td>
                        <td>{user.sessions}</td><td>{user.joined}</td>
                        <td><span className={`admin-status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="admin-card admin-transactions-card">
              <div className="admin-card-heading"><div><h2>Recent transactions</h2><p>Latest demo payments</p></div></div>
              <div className="admin-transaction-list">
                {transactions.map((transaction) => (
                  <div className="admin-transaction" key={transaction.id}>
                    <span><CircleDollarSign size={16} /></span>
                    <div><strong>{transaction.user}</strong><small>{transaction.station} · {transaction.date}</small></div>
                    <div><strong>{transaction.amount}</strong><small className={transaction.status.toLowerCase()}>{transaction.status}</small></div>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  )
}
