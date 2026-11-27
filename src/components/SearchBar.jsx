function SearchBar({ value, onChange, disabled }) {
  return (
    <div className="search-toolbar">
      <div className="search-input-wrap">
        <label htmlFor="recipe-search" className="sr-only">
          Search recipes by title
        </label>

        <svg
          className="search-icon"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M13 13l4.2 4.2" strokeLinecap="round" />
        </svg>

        <input
          id="recipe-search"
          type="text"
          className="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search recipes by title (e.g. Pasta, Curry, Salad)…"
          disabled={disabled}
        />

        {value && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onChange('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar

