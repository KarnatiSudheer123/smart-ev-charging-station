import { MapPin, Navigation, Search } from 'lucide-react'

export default function SearchBar({ location, setLocation, onSearch, onCurrentLocation }) {
  return (
    <form className="search-bar" onSubmit={onSearch}>
      <label className="search-field">
        <MapPin size={20} />
        <input
          type="text"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Enter city or postcode"
          aria-label="Search location"
        />
      </label>
      <button type="button" className="location-button" onClick={onCurrentLocation}>
        <Navigation size={18} />
        <span>Current location</span>
      </button>
      <button type="submit" className="btn btn-primary search-submit">
        <Search size={18} />
        <span>Find charging stations</span>
      </button>
    </form>
  )
}
