export default function FilterBar({ filterType, setFilterType, filterYear, setFilterYear }) {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear; y >= 1970; y--) {
    years.push(y);
  }

  return (
    <div className="filter-section">
      <div className="filter-group">
        <span className="filter-group-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: -2, marginRight: 5 }}>
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Type
        </span>
        <select
          className="filter-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">🎞️ All Types</option>
          <option value="movie">🎬 Movies</option>
          <option value="series">📺 Series</option>
          <option value="episode">📼 Episodes</option>
        </select>
      </div>

      <div className="filter-group">
        <span className="filter-group-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: -2, marginRight: 5 }}>
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          Year
        </span>
        <div className="year-combo">
          <input
            className="year-combo-input"
            type="text"
            placeholder="✏️ Type…"
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            maxLength={4}
          />
          <span className="year-combo-divider" />
          <select
            className="year-combo-select"
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
          >
            <option value="">📅 Select</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>
          {filterYear && (
            <button
              className="year-combo-clear"
              onClick={() => setFilterYear("")}
              title="Clear year"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
