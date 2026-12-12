import { useState } from 'react'
import { Bell, LockKeyhole, MonitorCog, Palette, Save, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const SETTINGS_KEY = 'ev-charge-settings'

const defaultSettings = {
  theme: 'light',
  distanceUnit: 'km',
  defaultView: 'map',
  bookingUpdates: true,
  stationAlerts: true,
  promotions: false,
}

function readSettings() {
  try {
    return { ...defaultSettings, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }
  } catch {
    return defaultSettings
  }
}

export default function Settings() {
  const { user } = useAuth()
  const { theme, setThemeMode } = useTheme()
  const [settings, setSettings] = useState(() => ({
    ...readSettings(),
    theme,
  }))
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [message, setMessage] = useState('')

  const updateSetting = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }))
  }

  const savePreferences = (event) => {
    event.preventDefault()
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    setThemeMode(settings.theme)
    setMessage('Settings saved successfully.')
  }

  const changePassword = (event) => {
    event.preventDefault()
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      setMessage('Complete all password fields.')
      return
    }
    if (passwords.next.length < 8) {
      setMessage('New password must contain at least 8 characters.')
      return
    }
    if (passwords.next !== passwords.confirm) {
      setMessage('New passwords do not match.')
      return
    }
    setPasswords({ current: '', next: '', confirm: '' })
    setMessage('Password form validated. Backend password update is not configured.')
  }

  return (
    <section className="settings-page">
      <div className="container settings-layout">
        <aside className="settings-summary">
          <span className="settings-icon"><MonitorCog size={25} /></span>
          <h1>Settings</h1>
          <p>Manage your preferences and account security.</p>
          <div className="settings-account">
            <small>Signed in as</small>
            <strong>{user?.fullName || 'EV Member'}</strong>
            <span>{user?.email || ''}</span>
          </div>
        </aside>

        <div className="settings-content">
          <form className="settings-card" onSubmit={savePreferences}>
            <div className="settings-card-heading">
              <span><Palette size={20} /></span>
              <div><h2>Appearance</h2><p>Choose how EV Charge looks.</p></div>
            </div>
            <div className="theme-options">
              {[
                ['light', 'Light', 'Light interface'],
                ['dark', 'Dark', 'Dark interface'],
              ].map(([value, label, description]) => (
                <label className={`theme-option ${settings.theme === value ? 'selected' : ''}`} key={value}>
                  <input
                    type="radio"
                    name="theme"
                    value={value}
                    checked={settings.theme === value}
                    onChange={() => updateSetting('theme', value)}
                  />
                  <span className={`theme-preview ${value}`}><i /><i /><i /></span>
                  <strong>{label}</strong>
                  <small>{description}</small>
                </label>
              ))}
            </div>
            <div className="settings-field-grid">
              <label>
                <span>Distance unit</span>
                <select value={settings.distanceUnit} onChange={(event) => updateSetting('distanceUnit', event.target.value)}>
                  <option value="km">Kilometres (km)</option>
                  <option value="mi">Miles (mi)</option>
                </select>
              </label>
              <label>
                <span>Default station view</span>
                <select value={settings.defaultView} onChange={(event) => updateSetting('defaultView', event.target.value)}>
                  <option value="map">Map</option>
                  <option value="list">List</option>
                </select>
              </label>
            </div>
            <button type="submit" className="btn btn-primary"><Save size={16} /> Save preferences</button>
          </form>

          <form className="settings-card" onSubmit={savePreferences}>
            <div className="settings-card-heading">
              <span><Bell size={20} /></span>
              <div><h2>Notifications</h2><p>Control the updates you receive.</p></div>
            </div>
            {[
              ['bookingUpdates', 'Booking updates', 'Changes, confirmations and reminders'],
              ['stationAlerts', 'Station alerts', 'Availability changes near saved locations'],
              ['promotions', 'Offers and promotions', 'News about EV Charge features'],
            ].map(([key, label, description]) => (
              <label className="toggle-row" key={key}>
                <span><strong>{label}</strong><small>{description}</small></span>
                <input
                  type="checkbox"
                  checked={settings[key]}
                  onChange={(event) => updateSetting(key, event.target.checked)}
                />
                <i aria-hidden="true" />
              </label>
            ))}
            <button type="submit" className="btn btn-primary"><Save size={16} /> Save notifications</button>
          </form>

          <form className="settings-card" onSubmit={changePassword}>
            <div className="settings-card-heading">
              <span><LockKeyhole size={20} /></span>
              <div><h2>Password and security</h2><p>Update your account password.</p></div>
            </div>
            <div className="settings-field-grid">
              <label className="full-field">
                <span>Current password</span>
                <input type="password" autoComplete="current-password" value={passwords.current} onChange={(event) => setPasswords((current) => ({ ...current, current: event.target.value }))} />
              </label>
              <label>
                <span>New password</span>
                <input type="password" autoComplete="new-password" value={passwords.next} onChange={(event) => setPasswords((current) => ({ ...current, next: event.target.value }))} />
              </label>
              <label>
                <span>Confirm new password</span>
                <input type="password" autoComplete="new-password" value={passwords.confirm} onChange={(event) => setPasswords((current) => ({ ...current, confirm: event.target.value }))} />
              </label>
            </div>
            <button type="submit" className="btn btn-primary"><ShieldCheck size={16} /> Update password</button>
          </form>

          {message && <div className="settings-message" role="status">{message}</div>}
        </div>
      </div>
    </section>
  )
}
