import { Link } from 'react-router-dom'
import { Globe2, MessageCircle, Share2, Mail, MapPin, Phone, Zap } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><Zap size={21} fill="currentColor" /></span>
            <span>EV <strong>CHARGE</strong></span>
          </Link>
          <p>Smart charging solutions for a cleaner, more connected journey.</p>
          <div className="socials">
            <a href="https://www.facebook.com/karnati.sudheer.18/" target="_blank" rel="noreferrer" aria-label="Facebook"><Share2 size={17} /></a>
            <a href="https://www.instagram.com/karnati_sudheer_05/" target="_blank" rel="noreferrer" aria-label="Instagram"><Globe2 size={17} /></a>
            <a href="https://www.linkedin.com/in/karnati-sudheer-21970437a/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><MessageCircle size={17} /></a>
          </div>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/find-stations">Find stations</Link>
          <Link to="/#how-it-works">How it works</Link>
          <Link to="/about">About us</Link>
        </div>

        <div>
          <h3>Support</h3>
          <Link to="/contact">Contact us</Link>
          <Link to="/login">User login</Link>
          <Link to="/register">Create account</Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p><MapPin size={16} /> Hyderabad, Telangana, India</p>
          <p><Phone size={16} /> +91 7997248754</p>
          <p><Mail size={16} /> karnatisudheer3@gmail.com</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} EV Charge. All rights reserved.</p>
        <div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div>
      </div>
    </footer>
  )
}
