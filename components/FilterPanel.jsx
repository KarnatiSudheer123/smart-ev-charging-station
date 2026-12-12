import { RotateCcw, SlidersHorizontal } from 'lucide-react'

export default function FilterPanel({
  distance,
  setDistance,
  chargerType,
  setChargerType,
  availability,
  setAvailability,
  price,
  setPrice,
  sortBy,
  setSortBy,
  onReset,
}) {
  return (
    <aside className="finder-filter-panel">
      <div className="finder-filter-heading">
        <div><SlidersHorizontal size={17} /><strong>Filters</strong></div>
        <button type="button" onClick={onReset} aria-label="Reset filters"><RotateCcw size={15} /> Reset</button>
      </div>

      <label>
        <span>Distance</span>
        <select value={distance} onChange={(event) => setDistance(event.target.value)}>
          <option value="all">Any distance</option>
          <option value="2">Within 2 km</option>
          <option value="5">Within 5 km</option>
          <option value="10">Within 10 km</option>
        </select>
      </label>

      <label>
        <span>Charger type</span>
        <select value={chargerType} onChange={(event) => setChargerType(event.target.value)}>
          <option value="all">All types</option>
          <option value="CCS">CCS</option>
          <option value="CHAdeMO">CHAdeMO</option>
          <option value="Type 2">Type 2</option>
        </select>
      </label>

      <label>
        <span>Availability</span>
        <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
          <option value="all">Any status</option>
          <option value="available">Available now</option>
          <option value="busy">Limited availability</option>
        </select>
      </label>

      <label>
        <span>Maximum price</span>
        <select value={price} onChange={(event) => setPrice(event.target.value)}>
          <option value="all">Any price</option>
          <option value="0.35">Up to $0.35/kWh</option>
          <option value="0.45">Up to $0.45/kWh</option>
          <option value="0.55">Up to $0.55/kWh</option>
        </select>
      </label>

      <label>
        <span>Sort results</span>
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="distance">Nearest first</option>
          <option value="price">Lowest price</option>
          <option value="availability">Most available</option>
        </select>
      </label>
    </aside>
  )
}
