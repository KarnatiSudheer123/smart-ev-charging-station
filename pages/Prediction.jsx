import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  BatteryCharging,
  CalendarDays,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import PredictionChart from '../components/PredictionChart'
import DashboardLayout from '../layouts/DashboardLayout'
import {
  historicalAvailability,
  hourlyPrediction,
  predictionStations,
  weeklyPrediction,
} from '../data/predictions'

export default function Prediction() {
  const navigate = useNavigate()
  const [stationId, setStationId] = useState('1')
  const [date, setDate] = useState('2026-12-12')
  const [profileOpen, setProfileOpen] = useState(false)
  const [toast, setToast] = useState('')

  const station = predictionStations.find((item) => item.id === Number(stationId)) || predictionStations[0]
  const forecast = useMemo(() => {
    const offset = (Number(stationId) - 1) * 4
    return hourlyPrediction.map((item) => ({
      ...item,
      occupancy: Math.max(12, Math.min(96, item.occupancy + offset)),
      demand: Math.max(18, Math.min(98, item.demand + offset)),
    }))
  }, [stationId])

  const predictedOccupancy = 84
  const availableChargers = Math.max(0, Math.round(station.chargers * (1 - predictedOccupancy / 100)))
  const dateLabel = date
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(`${date}T00:00:00Z`))
    : 'Select date'

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  return (
    <DashboardLayout>
      {({ onMenu }) => (
        <div className="prediction-page">
          <header className="prediction-header">
            <div className="prediction-header-left">
              <button type="button" className="prediction-mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={21} /></button>
              <div><span className="prediction-badge"><Sparkles size={12} /> AI INSIGHTS</span><h1>Availability Prediction</h1></div>
            </div>
            <div className="prediction-header-actions">
              <ThemeToggle />
              <button type="button" className="prediction-icon-button" onClick={() => showToast('No new prediction alerts')} aria-label="Notifications"><Bell size={18} /><span /></button>
              <div className="prediction-profile-wrap">
                <button type="button" className="prediction-profile" onClick={() => setProfileOpen((current) => !current)}>
                  <b>KS</b><div><strong>Karnati Sudheer</strong><small>EV Member</small></div><ChevronDown size={15} />
                </button>
                {profileOpen && (
                  <div className="prediction-profile-menu">
                    <button type="button" onClick={() => navigate('/profile')}>My profile</button>
                    <button type="button" onClick={() => navigate('/dashboard')}>Dashboard</button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {toast && <div className="prediction-toast" role="status">{toast}</div>}

          <main className="prediction-content">
            <section className="prediction-controls">
              <div className="prediction-controls-title">
                <div><span className="prediction-simulated">SIMULATED FORECAST</span><h2>Station demand outlook</h2></div>
                <p>Sample predictions only — not live station data.</p>
              </div>
              <div className="prediction-selectors">
                <label>
                  <span>Station</span>
                  <div><MapPin size={15} /><select value={stationId} onChange={(event) => setStationId(event.target.value)}>
                    {predictionStations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select></div>
                </label>
                <label>
                  <span>Forecast date</span>
                  <div><CalendarDays size={15} /><input type="date" value={date} min="2026-12-11" onChange={(event) => setDate(event.target.value)} /></div>
                </label>
              </div>
            </section>

            <section className="prediction-kpi-grid">
              <article className="prediction-kpi">
                <div className="prediction-kpi-icon"><TrendingUp size={20} /></div>
                <div><span>Predicted occupancy</span><strong>{predictedOccupancy}%</strong><small>At 5:00 PM · {dateLabel}</small></div>
              </article>
              <article className="prediction-kpi">
                <div className="prediction-kpi-icon green"><BatteryCharging size={20} /></div>
                <div><span>Expected available</span><strong>{availableChargers}</strong><small>of {station.chargers} chargers</small></div>
              </article>
              <article className="prediction-kpi">
                <div className="prediction-kpi-icon orange"><Clock3 size={20} /></div>
                <div><span>Peak charging hours</span><strong>5–6 PM</strong><small>Highest demand window</small></div>
              </article>
              <article className="prediction-kpi">
                <div className="prediction-kpi-icon blue"><Zap size={20} /></div>
                <div><span>Recommended time</span><strong>10:30 AM</strong><small>Best estimated availability</small></div>
              </article>
            </section>

            <section className="prediction-main-grid">
              <article className="prediction-card demand-card">
                <div className="prediction-card-heading">
                  <div><h2>Hourly demand forecast</h2><p>{station.name} · {dateLabel}</p></div>
                  <div className="prediction-chart-legend"><span><i className="occupancy" /> Occupancy</span><span><i className="demand" /> Demand</span></div>
                </div>
                <PredictionChart
                  data={forecast}
                  dataKey="occupancy"
                  secondDataKey="demand"
                  xKey="hour"
                  height={295}
                  gradientId="hourlyPrediction"
                  color="#38bdf8"
                />
              </article>

              <aside className="prediction-card insight-card">
                <div className="prediction-card-heading"><div><h2>Smart insight</h2><p>For this simulated forecast</p></div></div>
                <div className="prediction-gauge">
                  <div className="prediction-gauge-ring" style={{ '--occupancy': `${predictedOccupancy * 3.6}deg` }}>
                    <div><strong>{predictedOccupancy}%</strong><span>Peak occupancy</span></div>
                  </div>
                </div>
                <div className="prediction-insight-list">
                  <div><span className="insight-dot green" /><p><strong>Low congestion</strong><small>Before 11:00 AM</small></p></div>
                  <div><span className="insight-dot orange" /><p><strong>Peak window</strong><small>4:00 PM – 6:00 PM</small></p></div>
                  <div><span className="insight-dot blue" /><p><strong>Best arrival</strong><small>10:30 AM – 11:30 AM</small></p></div>
                </div>
              </aside>
            </section>

            <section className="prediction-bottom-grid">
              <article className="prediction-card">
                <div className="prediction-card-heading">
                  <div><h2>Weekly demand analytics</h2><p>Simulated demand score by weekday</p></div>
                  <span className="prediction-live-label">SAMPLE DATA</span>
                </div>
                <PredictionChart data={weeklyPrediction} type="bar" dataKey="demand" xKey="day" height={225} color="#22c55e" />
              </article>
              <article className="prediction-card">
                <div className="prediction-card-heading">
                  <div><h2>Historical availability</h2><p>Available chargers over the last 7 days</p></div>
                  <span className="prediction-live-label">HISTORICAL DEMO</span>
                </div>
                <PredictionChart data={historicalAvailability} type="line" dataKey="available" xKey="time" height={225} color="#8b5cf6" gradientId="historyPrediction" />
              </article>
            </section>
          </main>
        </div>
      )}
    </DashboardLayout>
  )
}
