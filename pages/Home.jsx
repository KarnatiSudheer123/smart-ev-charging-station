import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Clock3,
  LocateFixed,
  MapPinned,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react'
import SearchBar from '../components/SearchBar'
import StationCard from '../components/StationCard'
import StatisticsCard from '../components/StatisticsCard'
import { featuredStations } from '../data/stations'

export default function Home() {
  const [location, setLocation] = useState('')
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  const searchStations = (event) => {
    event.preventDefault()
    if (!location.trim()) {
      setNotice('Enter a location to search stations.')
      return
    }
    navigate('/find-stations')
  }

  const useCurrentLocation = () => {
    setNotice('Detecting your location...')
    if (!navigator.geolocation) {
      setNotice('Location detection is not supported by this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocation('Current location')
        setNotice('Location detected successfully.')
      },
      () => setNotice('We could not access your location. Please enter it manually.')
    )
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow"><Zap size={14} fill="currentColor" /> Smarter charging starts here</span>
            <h1>Power Your Journey with <span>Smart EV Charging</span></h1>
            <p>Discover reliable charging stations, compare availability and reserve your slot in just a few taps.</p>
            <SearchBar
              location={location}
              setLocation={setLocation}
              onSearch={searchStations}
              onCurrentLocation={useCurrentLocation}
            />
            {notice && <div className="search-notice" role="status">{notice}</div>}
          </div>

          <div className="hero-status-card">
            <div className="live-status"><span /> 25 stations nearby</div>
            <div className="status-charges">
              <div><strong>18</strong><span>Available</span></div>
              <div><strong>7</strong><span>In use</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section stations-section" id="stations">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">NEARBY STATIONS</span>
              <h2>Featured charging stations</h2>
            </div>
            <button type="button" className="text-link" onClick={() => navigate('/find-stations')}>
              View all stations <ArrowRight size={17} />
            </button>
          </div>
          <div className="station-grid">
            {featuredStations.map((station) => <StationCard key={station.id} station={station} />)}
          </div>
        </div>
      </section>

      <section className="section why-section" id="about">
        <div className="container why-grid">
          <div className="why-visual">
            <div className="why-image" role="img" aria-label="Electric vehicle at a charging station" />
            <div className="floating-rating">
              <span className="rating-icon"><ShieldCheck size={22} /></span>
              <div><strong>98%</strong><small>Customer satisfaction</small></div>
            </div>
          </div>
          <div className="why-copy">
            <span className="section-kicker">WHY CHOOSE EV CHARGE</span>
            <h2>Charging made simple, safe and reliable</h2>
            <p>Everything you need to keep moving, brought together in one intelligent platform.</p>
            <div className="benefit-list">
              <div className="benefit">
                <span><MapPinned size={21} /></span>
                <div><h3>Real-time availability</h3><p>Compare nearby stations and choose an available charger.</p></div>
              </div>
              <div className="benefit">
                <span><Clock3 size={21} /></span>
                <div><h3>Easy slot reservations</h3><p>Reserve a charging window before you arrive.</p></div>
              </div>
              <div className="benefit">
                <span><ShieldCheck size={21} /></span>
                <div><h3>Secure &amp; transparent</h3><p>Clear charger details and pricing with no surprises.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="container">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-kicker">HOW IT WORKS</span>
              <h2>Three steps to a fully charged journey</h2>
            </div>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon"><LocateFixed size={26} /></div>
              <h3>Find a station</h3>
              <p>Search by location and filter stations to match your route.</p>
            </article>
            <article className="step-card featured-step">
              <span className="step-number">02</span>
              <div className="step-icon"><BatteryCharging size={26} /></div>
              <h3>Choose a charger</h3>
              <p>Select your preferred charger type, speed and time slot.</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon"><CheckCircle2 size={26} /></div>
              <h3>Start charging</h3>
              <p>Confirm your booking and arrive ready to plug in.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <StatisticsCard icon={MapPinned} value="2,500+" label="Charging stations" />
          <StatisticsCard icon={Zap} value="15,000+" label="Active chargers" />
          <StatisticsCard icon={CheckCircle2} value="98%" label="Booking success" />
          <StatisticsCard icon={BatteryCharging} value="50K+" label="Happy drivers" />
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-kicker">DRIVER STORIES</span>
              <h2>Trusted by everyday EV drivers</h2>
            </div>
          </div>
          <div className="testimonial-grid">
            {[
              ['“Booking a charger before work is effortless. The app is clear, fast and genuinely useful.”', 'Maya Johnson', 'Tesla Model 3'],
              ['“I found a reliable fast charger on my route and saved a lot of waiting time.”', 'Daniel Chen', 'Hyundai Ioniq 5'],
            ].map(([quote, name, vehicle]) => (
              <article className="testimonial-card" key={name}>
                <div className="stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="currentColor" />)}</div>
                <p>{quote}</p>
                <div className="testimonial-person">
                  <span>{name.split(' ').map((part) => part[0]).join('')}</span>
                  <div><strong>{name}</strong><small>{vehicle}</small></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="section-kicker">READY TO GO?</span>
            <h2>Find your next charging station</h2>
          </div>
          <button type="button" className="btn btn-primary cta-button" onClick={() => navigate('/find-stations')}>
            Search stations <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </>
  )
}
