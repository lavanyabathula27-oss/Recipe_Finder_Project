import { useEffect, useState } from 'react'
import RecipeGrid from './components/RecipeGrid'
import SearchBar from './components/SearchBar'
import './App.css'

const API_URL = 'https://dummyjson.com/recipes?limit=20'
const STORAGE_KEY = 'recipe-book:favorites'

function getSavedFavourites() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

async function fetchRecipesFromApi() {
  const response = await fetch(API_URL)
  if (!response.ok) {
    throw new Error('Could not load recipes. Please try again.')
  }
  const data = await response.json()
  return data.recipes || []
}

function App() {
  const [recipes, setRecipes] = useState([])
  const [search, setSearch] = useState('')
  const [favourites, setFavourites] = useState(getSavedFavourites)
  const [onlyFavourites, setOnlyFavourites] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchRecipesFromApi()
      .then((list) => setRecipes(list))
      .catch((err) => setError(err.message || 'Something went wrong.'))
      .finally(() => setLoading(false))
  }, [])

  function handleRetry() {
    setLoading(true)
    setError('')
    fetchRecipesFromApi()
      .then((list) => setRecipes(list))
      .catch((err) => setError(err.message || 'Something went wrong.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites))
    } catch {
      // Ignore if localStorage is unavailable
    }
  }, [favourites])

  function toggleFavourite(id) {
    if (favourites.includes(id)) {
      setFavourites(favourites.filter((favId) => favId !== id))
    } else {
      setFavourites([...favourites, id])
    }
  }

  const query = search.trim().toLowerCase()

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(query)
    const matchesFavourite = !onlyFavourites || favourites.includes(recipe.id)
    return matchesSearch && matchesFavourite
  })

  const favouriteCount = recipes.filter((recipe) =>
    favourites.includes(recipe.id),
  ).length

  let countText = `${recipes.length} recipes`
  if (loading) {
    countText = 'Loading recipes…'
  } else if (query || onlyFavourites) {
    countText = `${visibleRecipes.length} of ${recipes.length} recipes`
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div>
            <p className="eyebrow">Home Kitchen Collection</p>
            <h1>Recipe Book</h1>
            <p className="subtitle">
              Browse delicious dishes, search by title, and heart your
              favourites.
            </p>
          </div>

          <div className="header-badges">
            <div className="saved-pill" aria-live="polite">
              <svg
                className="saved-pill-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span>
                {favouriteCount}{' '}
                {favouriteCount === 1 ? 'favourite' : 'favourites'}
              </span>
            </div>

            <div className="count-pill" aria-live="polite">
              {countText}
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="controls-bar">
          <SearchBar
            value={search}
            onChange={setSearch}
            disabled={loading || Boolean(error)}
          />

          <div className="filter-tabs">
            <button
              type="button"
              className={`filter-tab ${!onlyFavourites ? 'is-active' : ''}`}
              onClick={() => setOnlyFavourites(false)}
              disabled={loading || Boolean(error)}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-tab ${onlyFavourites ? 'is-active' : ''}`}
              onClick={() => setOnlyFavourites(true)}
              disabled={loading || Boolean(error)}
            >
              Favourites ({favouriteCount})
            </button>
          </div>
        </div>

        <RecipeGrid
          recipes={visibleRecipes}
          loading={loading}
          error={error}
          onRetry={handleRetry}
          search={search}
          onClearSearch={() => setSearch('')}
          favourites={favourites}
          onToggleFavourite={toggleFavourite}
          onlyFavourites={onlyFavourites}
          onShowAll={() => setOnlyFavourites(false)}
        />
      </main>
    </div>
  )
}

export default App
