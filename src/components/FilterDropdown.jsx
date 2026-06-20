function FilterDropdown({ cities, city, setCity }) {
  return (
    <select
      value={city}
      onChange={(e) => setCity(e.target.value)}
      className="dropdown"
    >
      <option value="">All Cities</option>

      {cities.map((cityName) => (
        <option key={cityName}>
          {cityName}
        </option>
      ))}
    </select>
  );
}

export default FilterDropdown;