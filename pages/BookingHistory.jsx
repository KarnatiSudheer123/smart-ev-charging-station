import { useEffect, useState } from 'react'
import { CalendarClock, MapPin } from 'lucide-react'
import { fetchBookingHistory, cancelBooking } from '../services/bookingService'
import { getAccessToken } from '../utils/storage'
import { recentBookings } from '../data/bookings'

export default function BookingHistory() {
  const [bookings, setBookings] = useState(recentBookings)
  const [notice, setNotice] = useState('Demo booking history')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = getAccessToken()
    if (!token || token.startsWith('demo-')) return
    setLoading(true)
    fetchBookingHistory()
      .then((items) => {
        setBookings(items.map((item) => ({
          id: item.bookingReference,
          apiId: item.id,
          station: item.stationName,
          address: item.chargerCode,
          date: new Date(item.startTime).toLocaleDateString(),
          time: new Date(item.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: item.status,
          charger: item.chargerCode,
        })))
        setNotice('Live booking history')
      })
      .catch(() => setNotice('Backend unavailable — showing demo booking history'))
      .finally(() => setLoading(false))
  }, [])

  const handleCancel = async (booking) => {
    if (!booking.apiId) return
    try {
      await cancelBooking(booking.apiId)
      setBookings((current) => current.map((item) =>
        item.apiId === booking.apiId ? { ...item, status: 'CANCELLED' } : item
      ))
      setNotice('Booking cancelled')
    } catch {
      setNotice('The booking could not be cancelled')
    }
  }

  return (
    <section className="history-page">
      <div className="container">
        <div className="history-heading">
          <div><span className="section-kicker">MY BOOKINGS</span><h1>Booking history</h1></div>
          <span className="history-status">{loading ? 'Loading...' : notice}</span>
        </div>
        <div className="history-table-card">
          <div className="history-table">
            <div className="history-row history-table-head"><strong>Reference</strong><strong>Station</strong><strong>Date & time</strong><strong>Status</strong><strong>Action</strong></div>
            {bookings.map((booking) => (
              <div className="history-row" key={booking.id}>
                <b>{booking.id}</b>
                <div><strong>{booking.station}</strong><small><MapPin size={12} /> {booking.address}</small></div>
                <div><strong><CalendarClock size={13} /> {booking.date}</strong><small>{booking.time}</small></div>
                <span className={`history-status-pill ${booking.status?.toLowerCase()}`}>{booking.status}</span>
                {booking.apiId && booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED'
                  ? <button type="button" className="history-cancel" onClick={() => handleCancel(booking)}>Cancel</button>
                  : <span>—</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
