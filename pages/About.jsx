import { ArrowRight, HeartHandshake, Leaf, MapPin, ShieldCheck, Target, Users, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const values = [
  {
    icon: Leaf,
    title: 'Cleaner mobility',
    text: 'We make electric travel easier, helping drivers replace fossil-fuel journeys with cleaner choices.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable access',
    text: 'Clear charger details and live availability help every journey begin with confidence.',
  },
  {
    icon: HeartHandshake,
    title: 'Community first',
    text: 'We build simple experiences that work for everyday drivers, station operators and communities.',
  },
]

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <span className="eyebrow"><Zap size={14} fill="currentColor" /> About EV Charge</span>
            <h1>Moving electric mobility <span>forward</span></h1>
            <p>
              EV Charge brings station discovery, transparent pricing and convenient booking
              together in one simple platform.
            </p>
            <div className="about-hero-actions">
              <Link className="btn btn-primary" to="/find-stations">
                Find a station <ArrowRight size={17} />
              </Link>
              <Link className="btn btn-outline" to="/register">Create an account</Link>
            </div>
          </div>

          <div className="about-hero-visual" role="img" aria-label="Electric vehicle charging">
            <div className="about-stat-card">
              <span><Zap size={20} fill="currentColor" /></span>
              <div><strong>One platform</strong><small>Search, book and charge</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-mission">
        <div className="container about-mission-grid">
          <div>
            <span className="section-kicker">OUR MISSION</span>
            <h2>Make every EV journey feel effortless</h2>
          </div>
          <div className="about-mission-copy">
            <p>
              Finding a dependable charger should not slow down your day. EV Charge gives
              drivers a clear view of nearby stations, available connectors and reservation options.
            </p>
            <p>
              Our platform also helps operators manage chargers and turn charging data into better
              availability, planning and payment decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-kicker">WHAT GUIDES US</span>
              <h2>Built around better journeys</h2>
            </div>
          </div>
          <div className="about-value-grid">
            {values.map(({ icon: Icon, title, text }) => (
              <article className="about-value-card" key={title}>
                <span className="about-value-icon"><Icon size={25} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-story">
        <div className="container about-story-grid">
          <div className="about-story-visual">
            <div className="about-story-image" role="img" aria-label="Modern electric charging infrastructure" />
            <div className="about-location-badge"><MapPin size={18} /><span><strong>Smart locations</strong><small>Built for local journeys</small></span></div>
          </div>
          <div className="about-story-copy">
            <span className="section-kicker">THE EV CHARGE STORY</span>
            <h2>A smarter connection between drivers and charging</h2>
            <p>
              EV adoption grows quickly, but availability, reservations and information are often
              spread across disconnected tools. EV Charge brings these essentials into one connected experience.
            </p>
            <div className="about-story-list">
              <div><span><Target size={20} /></span><p><strong>Plan with confidence</strong>Compare stations and choose the right charger.</p></div>
              <div><span><Users size={20} /></span><p><strong>Designed for everyone</strong>Simple flows for drivers and administrators.</p></div>
              <div><span><Leaf size={20} /></span><p><strong>Ready for the future</strong>Built for an increasingly connected EV ecosystem.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="section-kicker">START YOUR JOURNEY</span>
            <h2>Find a charger near you</h2>
          </div>
          <Link className="btn btn-primary cta-button" to="/find-stations">
            Explore stations <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
