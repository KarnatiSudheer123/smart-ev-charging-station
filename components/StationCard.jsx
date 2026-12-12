import { Clock3, MapPin, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function StationCard({ station }) {
  return (
    <article className="station-card">
      <div className="station-card-top">
        <div className="station-icon"><Zap size={22} /></div>
        <div>
          <h3>{station.name}</h3>
          <p><MapPin size={14} /> {station.address}</p>
        </div>
        <span className="distance">{station.distance}</span>
      </div>
      <div className="station-stats">
        <div><span className="status-dot available" /><strong>{station.available}</strong><small>Available</small></div>
        <div><span className="status-dot occupied" /><strong>{station.occupied}</strong><small>Occupied</small></div>
        <div><Zap size={14} /><strong>{station.speed}</strong><small>Fast charge</small></div>
      </div>
      <div className="station-meta">
        <span>{station.types}</span>
        <span><Clock3 size={14} /> 24/7</span>
        <strong>{station.price}</strong>
      </div>
      <div className="station-actions">
        <Link className="btn btn-outline" to={`/stations/${station.id}`}>View details</Link>
        <Link className="btn btn-primary" to={`/booking/${station.id}`}>Book now</Link>
      </div>
    </article>
  )
}
