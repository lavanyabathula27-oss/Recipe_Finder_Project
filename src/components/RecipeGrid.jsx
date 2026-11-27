import RecipeCard from './RecipeCard'

const SKELETON_ITEMS = [1, 2, 3, 4, 5, 6, 7, 8]

function RecipeGrid({
  recipes,
  loading,
  error,
  onRetry,
  search,
  onClearSearch,
  favourites,
  onToggleFavourite,
  onlyFavourites,
  onShowAll,
}) {
  if (loading) {
    return (
      <div className="recipe-grid">
        {SKELETON_ITEMS.map((item) => (
          <div key={item} className="skeleton-card" aria-hidden="true">
            <div className="skeleton-media" />
            <div className="skeleton-body">
              <div className="skeleton-line title" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="status-panel">
        <h2>Unable to load recipes</h2>
        <p>{error}</p>
        <button type="button" className="retry-button" onClick={onRetry}>
          Try again
        </button>
      </div>
    )
  }

  if (recipes.length === 0) {
    if (onlyFavourites && !search.trim()) {
      return (
        <div className="status-panel">
          <h2>No favourite recipes yet</h2>
          <p>Tap the heart on any recipe card to add it to your favourites.</p>
          <button type="button" className="retry-button" onClick={onShowAll}>
            Browse all recipes
          </button>
        </div>
      )
    }

    if (search.trim()) {
      return (
        <div className="status-panel">
          <h2>No matching recipes</h2>
          <p>No recipes found matching &ldquo;{search.trim()}&rdquo;.</p>
          <div className="status-actions">
            <button
              type="button"
              className="retry-button"
              onClick={onClearSearch}
            >
              Clear search
            </button>
            {onlyFavourites && (
              <button
                type="button"
                className="secondary-button"
                onClick={onShowAll}
              >
                Browse all recipes
              </button>
            )}
          </div>
        </div>
      )
    }

    return (
      <div className="status-panel">
        <h2>No recipes found</h2>
        <p>The recipe API returned an empty list.</p>
      </div>
    )
  }

  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavourite={favourites.includes(recipe.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  )
}

export default RecipeGrid

