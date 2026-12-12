import { CalendarDays, Clock3, MapPin, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BookingCard({ booking }) {
  return (
    <article className="booking-card">
      <div className="booking-card-head">
        <span className={`booking-status ${booking.status.toLowerCase()}`}>{booking.status}</span>
        <small>{booking.id}</small>
      </div>
      <h3>{booking.station}</h3>
      <p><MapPin size={14} /> {booking.address}</p>
      <div className="booking-card-details">
        <span><CalendarDays size={15} /> {booking.date}</span>
        <span><Clock3 size={15} /> {booking.time}</span>
        <span><Zap size={15} /> {booking.charger}</span>
      </div>
      <Link className="booking-view" to="/booking-history">View booking</Link>
    </article>
  )
}
