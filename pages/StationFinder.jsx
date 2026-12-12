import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import {
  Clock3,
  LocateFixed,
  MapPin,
  Search,
  Star,
  Zap,
} from 'lucide-react'
import FilterPanel from '../components/FilterPanel'
import { finderStations } from '../data/stations'
import { fetchStations } from '../services/stationService'

const stationIcon = L.divIcon({
  className: 'ev-map-marker',
  html: '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg></span>',
  iconSize: [42, 42],
  iconAnchor: [21, 42],
  popupAnchor: [0, -38],
})

function MapFocus({ position }) {
  const map = useMap()
  useEffect(() => {
    if (position) map.setView(position, 13, { animate: true })
  }, [map, position])
  return null
}

export default function StationFinder() {
  const navigate = useNavigate()
  const [stations, setStations] = useState(finderStations)
  const [location, setLocation] = useState('San Francisco, CA')
  const [distance, setDistance] = useState('all')
  const [chargerType, setChargerType] = useState('all')
  const [availability, setAvailability] = useState('all')
  const [price, setPrice] = useState('all')
  const [sortBy, setSortBy] = useState('distance')
  const [selectedStation, setSelectedStation] = useState(null)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true

    fetchStations()
      .then((apiStations) => {
        if (!active || !Array.isArray(apiStations) || apiStations.length === 0) return
        setStations(apiStations.map((station) => ({
          id: station.id,
          name: station.name,
          address: station.address,
          city: '',
          distanceKm: station.distanceKm ?? 0,
          distance: station.distanceKm == null ? 'Location distance unavailable' : `${station.distanceKm.toFixed(1)} km`,
          available: Number(station.availableChargers ?? 0),
          occupied: Math.max(0, Number(station.totalChargers ?? 0) - Number(station.availableChargers ?? 0)),
          type: station.chargers?.[0]?.connectorType || 'EV',
          types: [...new Set((station.chargers || []).map((charger) => charger.connectorType))].join(' · ') || 'EV',
          speed: station.chargers?.[0]?.powerKw ? `${station.chargers[0].powerKw} kW` : 'Power unavailable',
          speedText: 'Live station',
          pricePerKwh: Number(station.pricePerKwh ?? 0),
          price: `$${Number(station.pricePerKwh ?? 0).toFixed(2)}/kWh`,
          hours: station.operatingHours || 'Hours unavailable',
          rating: 0,
          position: [Number(station.latitude), Number(station.longitude)],
        })))
        setNotice('Loaded live stations from the backend.')
      })
      .catch(() => setNotice('Backend unavailable — showing clearly labeled demo stations.'))

    return () => {
      active = false
    }
  }, [])

  const filteredStations = useMemo(() => {
    const filtered = stations.filter((station) => {
      if (distance !== 'all' && station.distanceKm > Number(distance)) return false
      if (chargerType !== 'all' && !station.types.includes(chargerType)) return false
      if (availability === 'available' && station.available === 0) return false
      if (availability === 'busy' && station.available >= 6) return false
      if (price !== 'all' && station.pricePerKwh > Number(price)) return false
      return true
    })

    return [...filtered].sort((first, second) => {
      if (sortBy === 'price') return first.pricePerKwh - second.pricePerKwh
      if (sortBy === 'availability') return second.available - first.available
      return first.distanceKm - second.distanceKm
    })
  }, [stations, distance, chargerType, availability, price, sortBy])

  const resetFilters = () => {
    setDistance('all')
    setChargerType('all')
    setAvailability('all')
    setPrice('all')
    setSortBy('distance')
  }

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setNotice('Location detection is not supported in this browser.')
      return
    }
    setNotice('Detecting your location...')
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocation('Current location')
        setNotice('Current location detected.')
      },
      () => setNotice('Location access was unavailable. Showing the demo area.')
    )
  }

  return (
    <div className="finder-page">
      <section className="finder-search-header">
        <div className="container">
          <div className="finder-title-row">
            <div>
              <span className="section-kicker">STATION FINDER</span>
              <h1>Find your next charge</h1>
            </div>
            <span className="finder-result-count">{filteredStations.length} demo stations found</span>
          </div>
          <div className="finder-search-row">
            <label className="finder-location-field">
              <MapPin size={18} />
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="City, address or postcode"
                aria-label="Search location"
              />
            </label>
            <button type="button" className="finder-location-button" onClick={useCurrentLocation}>
              <LocateFixed size={17} /> <span>Use current location</span>
            </button>
            <button
              type="button"
              className="btn btn-primary finder-search-button"
              onClick={() => setNotice(location.trim() ? `Showing stations near ${location}.` : 'Enter a location to search.')}
            >
              <Search size={18} /> Search
            </button>
          </div>
          {notice && <div className="finder-notice" role="status">{notice}</div>}
        </div>
      </section>

      <section className="finder-workspace">
        <div className="container finder-layout">
          <FilterPanel
            distance={distance}
            setDistance={setDistance}
            chargerType={chargerType}
            setChargerType={setChargerType}
            availability={availability}
            setAvailability={setAvailability}
            price={price}
            setPrice={setPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onReset={resetFilters}
          />

          <div className="finder-results">
            <div className="finder-results-heading">
              <p><strong>{filteredStations.length}</strong> charging stations</p>
            </div>
            {filteredStations.length === 0 ? (
              <div className="finder-empty">
                <MapPin size={28} />
                <h2>No stations match these filters</h2>
                <p>Reset the filters to see the full demo map.</p>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>Reset filters</button>
              </div>
            ) : (
              <div className="finder-station-list">
                {filteredStations.map((station) => (
                  <article
                    key={station.id}
                    className={`finder-station-card ${selectedStation?.id === station.id ? 'selected' : ''}`}
                    onMouseEnter={() => setSelectedStation(station)}
                  >
                    <div className="finder-card-top">
                      <div className="finder-station-icon"><Zap size={21} /></div>
                      <div className="finder-card-title">
                        <h2>{station.name}</h2>
                        <p><MapPin size={13} /> {station.address}</p>
                      </div>
                      <span className="finder-distance">{station.distance}</span>
                    </div>
                    <div className="finder-card-status">
                      <div className={station.available > 0 ? 'status-available' : 'status-unavailable'}>
                        <strong>{station.available}</strong>
                        <span>Available</span>
                      </div>
                      <div className="status-occupied">
                        <strong>{station.occupied}</strong>
                        <span>Occupied</span>
                      </div>
                      <div className="status-rating">
                        <strong><Star size={13} fill="currentColor" /> {station.rating}</strong>
                        <span>Rating</span>
                      </div>
                    </div>
                    <div className="finder-card-specs">
                      <div><span>Connector</span><strong>{station.types}</strong></div>
                      <div><span>Charging speed</span><strong>{station.speed} · {station.speedText}</strong></div>
                      <div><span>Price</span><strong>{station.price}</strong></div>
                      <div><span>Hours</span><strong><Clock3 size={13} /> {station.hours}</strong></div>
                    </div>
                    <div className="finder-card-actions">
                      <button type="button" className="btn btn-outline" onClick={() => navigate(`/stations/${station.id}`)}>View details</button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={station.available === 0}
                        onClick={() => navigate(`/booking/${station.id}`)}
                      >
                        {station.available > 0 ? 'Book now' : 'Unavailable'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="finder-map-panel">
            <MapContainer center={[37.7749, -122.4194]} zoom={12} scrollWheelZoom>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {selectedStation && <MapFocus position={selectedStation.position} />}
              {filteredStations.map((station) => (
                <Marker
                  key={station.id}
                  position={station.position}
                  icon={stationIcon}
                  eventHandlers={{ click: () => setSelectedStation(station) }}
                >
                  <Popup>
                    <div className="map-popup">
                      <strong>{station.name}</strong>
                      <span>{station.available} chargers available</span>
                      <b>{station.price}</b>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </section>
    </div>
  )
}
