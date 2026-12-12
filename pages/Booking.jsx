import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BatteryCharging,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import Modal from '../components/Modal'
import { finderStations } from '../data/stations'
import { createBooking } from '../services/bookingService'
import { getAccessToken } from '../utils/storage'

const chargers = [
  { 
    id: 'CHG001', 
    type: 'CCS2 DC', 
    speed: '60 kW', 
    status: 'AVAILABLE' 
  },
  { 
    id: 'CHG002', 
    type: 'CCS2 DC', 
    speed: '60 kW', 
    status: 'OCCUPIED' 
  },
  { 
    id: 'CHG003', 
    type: 'CCS2 DC', 
    speed: '30 kW', 
    status: 'AVAILABLE' 
  },
  { 
    id: 'CHG004', 
    type: 'CCS2 DC', 
    speed: '30 kW', 
    status: 'OCCUPIED' 
  },
  { 
    id: 'CHG005', 
    type: 'CCS2 AC', 
    speed: '50 kW', 
    status: 'AVAILABLE' 
  },
  { 
    id: 'CHG006', 
    type: 'CCS2 DC', 
    speed: '7.4 kW', 
    status: 'INACTIVE' 
  },
  { 
    id: 'CHG007', 
    type: 'CCS2 DC', 
    speed: '30 kW', 
    status: 'AVAILABLE' 
  },
  { 
    id: 'CHG008', 
    type: 'CCS2 AC', 
    speed: '7.4 kW', 
    status: 'OCCUPIED' 
  },
  { 
    id: 'CHG009', 
    type: 'CCS2 AC', 
    speed: '7.4 kW', 
    status: 'AVAILABLE' 
  },
  { 
    id: 'CHG010', 
    type: 'CCS2 AC', 
    speed: '22 kW', 
    status: 'INACTIVE' 
  },
]

const timeSlots = [
  { 
    time: '09:00 AM - 10:00 AM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '10:00 AM - 11:00AM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '11:00 AM - 12:00 PM', 
    status: 'RESERVED' 
  },
  { 
    time: '09:00 AM - 10:00 AM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '10:00 AM - 11:00 AM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '02:00 PM - 03:00 PM', 
    status: 'OCCUPIED' 
  },
  { 
    time: '03:00 PM - 04:00 PM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '04:00 PM - 05:00 PM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '09:00 AM - 10:00 AM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '12:30 PM - 1:30 PM', 
    status: 'RESERVED' 
  },
  { 
    time: '01:00 PM - 2:00 PM', 
    status: 'OCCUPIED' 
  },
  { 
    time: '01:30 PM - 2:30 PM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '02:00 PM - 3:00 PM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '02:30 PM - 3:30 PM', 
    status: 'AVAILABLE' 
  },
  { 
    time: '03:00 PM - 4:00 PM', 
    status: 'OCCUPIED' 
  },
  { 
    time: '03:30 PM - 4:30 PM', 
    status: 'AVAILABLE' 
  },
]

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const station = finderStations.find((item) => item.id === Number(id)) || finderStations[0]

  const availableChargers = chargers.filter((charger) => charger.status === 'Available')
  const [selectedCharger, setSelectedCharger] = useState(availableChargers[0]?.id || '')
  const [date, setDate] = useState('2026-12-12')
  const [selectedTime, setSelectedTime] = useState('09:30 AM')
  const [vehicle, setVehicle] = useState('Tesla Model 3')
  const [duration, setDuration] = useState(45)
  const [modalOpen, setModalOpen] = useState(false)
  const [error, setError] = useState('')

  const charger = chargers.find((item) => item.id === selectedCharger)
  const estimatedEnergy = useMemo(() => {
    const speed = charger?.speed ? Number.parseInt(charger.speed, 10) : 50
    return Math.min(42, Math.max(12, Math.round((speed * duration) / 60)))
  }, [charger, duration])
  const estimatedPrice = estimatedEnergy * station.pricePerKwh

  const confirmBooking = async () => {
    if (!selectedCharger || !selectedTime || !date || !vehicle) {
      setError('Please complete every booking detail.')
      return
    }
    setError('')

    const token = getAccessToken()
    if (token && !token.startsWith('demo-') && /^\d+$/.test(selectedCharger)) {
      const startDate = new Date(`${date}T${selectedTime === '08:00 AM' ? '08:00' : '09:30'}:00`)
      const endDate = new Date(startDate.getTime() + duration * 60000)
      try {
        await createBooking({
          chargerId: Number(selectedCharger),
          startTime: startDate.toISOString(),
          endTime: endDate.toISOString(),
          vehicleName: vehicle,
        })
      } catch (requestError) {
        setError(requestError.response?.data?.detail || 'The booking could not be confirmed.')
        return
      }
    }
    setModalOpen(true)
  }

  const formattedDate = date
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(`${date}T00:00:00Z`))
    : 'Select date'

  return (
    <div className="booking-page">
      <section className="booking-header">
        <div className="container">
          <button type="button" className="booking-back" onClick={() => navigate(-1)}>
            <ArrowLeft size={17} /> Back
          </button>
          <span className="section-kicker">SLOT BOOKING</span>
          <h1>Reserve your charging slot</h1>
        </div>
      </section>

      <div className="container booking-layout">
        <main className="booking-form-card">
          <section className="booking-station-summary">
            <div className="booking-station-icon"><Zap size={24} /></div>
            <div>
              <span className="booking-status-label"><span /> Demo station available</span>
              <h2>{station.name}</h2>
              <p><MapPin size={14} /> {station.address}</p>
            </div>
            <div className="booking-station-rate">
              <strong>{station.price}</strong>
              <span>{station.distance} away</span>
            </div>
          </section>

          <section className="booking-section">
            <div className="booking-section-heading">
              <span>1</span>
              <div><h2>Select a charger</h2><p>Choose an available charging point</p></div>
            </div>
            <div className="charger-grid">
              {chargers.map((item) => {
                const statusClass = item.status.toLowerCase().replaceAll(' ', '-')
                const disabled = item.status !== 'Available'
                return (
                  <button
                    type="button"
                    key={item.id}
                    className={`charger-option ${selectedCharger === item.id ? 'selected' : ''}`}
                    onClick={() => !disabled && setSelectedCharger(item.id)}
                    disabled={disabled}
                  >
                    <span className={`charger-status ${statusClass}`}>{item.status}</span>
                    <div className="charger-option-icon"><BatteryCharging size={20} /></div>
                    <strong>{item.id}</strong>
                    <span>{item.type} · {item.speed}</span>
                  </button>
                )
              })}
            </div>
            <div className="charger-legend" aria-label="Charger status legend">
              <span><i className="legend-available" /> AVAILABLE</span>
              <span><i className="legend-reserved" /> RESERVED</span>
              <span><i className="legend-occupied" /> OCCUPIED</span>
              <span><i className="legend-service" /> OUT OF SERVICE</span>
            </div>
          </section>

          <section className="booking-section">
            <div className="booking-section-heading">
              <span>2</span>
              <div><h2>Choose date &amp; time</h2><p>Select your preferred charging window</p></div>
            </div>
            <div className="booking-date-row">
              <label>
                <span>Charging date</span>
                <div className="booking-input-with-icon">
                  <CalendarDays size={17} />
                  <input type="date" value={date} min="2026-12-11" onChange={(event) => setDate(event.target.value)} />
                </div>
              </label>
              <label>
                <span>Estimated duration</span>
                <select value={duration} onChange={(event) => setDuration(Number(event.target.value))}>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                  <option value={60}>1 hour</option>
                  <option value={90}>1 hour 30 minutes</option>
                </select>
              </label>
            </div>
            <div className="time-slot-grid">
              {timeSlots.map((slot) => (
                <button
                  type="button"
                  key={slot.time}
                  className={`time-slot ${slot.status} ${selectedTime === slot.time ? 'selected' : ''}`}
                  onClick={() => slot.status === 'available' && setSelectedTime(slot.time)}
                  disabled={slot.status !== 'available'}
                >
                  <span>{slot.time}</span>
                  <small>{slot.status}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="booking-section">
            <div className="booking-section-heading">
              <span>3</span>
              <div><h2>Select your vehicle</h2><p>Choose a vehicle from the demo garage</p></div>
            </div>
            <div className="vehicle-grid">
              {[
                ['Tesla Model 3', '85 kWh · CCS'],
                ['Hyundai Ioniq 5', '77 kWh · CCS'],
                ['Nissan Leaf', '62 kWh · CHAdeMO'],
              ].map(([name, details]) => (
                <button
                  type="button"
                  key={name}
                  className={`vehicle-option ${vehicle === name ? 'selected' : ''}`}
                  onClick={() => setVehicle(name)}
                >
                  <span className="vehicle-icon"><BatteryCharging size={19} /></span>
                  <div><strong>{name}</strong><small>{details}</small></div>
                  {vehicle === name && <CheckCircle2 size={18} />}
                </button>
              ))}
            </div>
          </section>
        </main>

        <aside className="booking-summary-card">
          <h2>Booking summary</h2>
          <div className="booking-summary-station">
            <div><Zap size={18} /></div>
            <div><strong>{station.name}</strong><span>{station.address}</span></div>
          </div>
          <dl>
            <div><dt><CalendarDays size={15} /> Date</dt><dd>{formattedDate}</dd></div>
            <div><dt><Clock3 size={15} /> Start time</dt><dd>{selectedTime}</dd></div>
            <div><dt><BatteryCharging size={15} /> Charger</dt><dd>{charger ? `${charger.id} · ${charger.type}` : 'Select charger'}</dd></div>
            <div><dt><ShieldCheck size={15} /> Vehicle</dt><dd>{vehicle}</dd></div>
          </dl>
          <div className="booking-estimate">
            <div><span>Estimated duration</span><strong>{duration} min</strong></div>
            <div><span>Estimated energy</span><strong>{estimatedEnergy} kWh</strong></div>
            <div className="estimate-total"><span>Estimated price</span><strong>${estimatedPrice.toFixed(2)}</strong></div>
          </div>
          {error && <p className="booking-error" role="alert">{error}</p>}
          <button type="button" className="btn btn-primary confirm-booking" onClick={confirmBooking}>
            Confirm booking
          </button>
          <p className="booking-demo-note">Frontend demo only — no payment or real reservation is processed.</p>
        </aside>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Booking confirmed"
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Keep browsing</button>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/booking-history')}>View bookings</button>
          </>
        }
      >
        <div className="booking-success">
          <span><CheckCircle2 size={34} /></span>
          <h3>Your demo slot is reserved</h3>
          <p>{station.name} · {charger?.id} at {selectedTime} on {formattedDate}</p>
          <div><strong>Reservation ID</strong><b>EV-{Math.floor(1000 + Math.random() * 9000)}</b></div>
        </div>
      </Modal>
    </div>
  )
}
