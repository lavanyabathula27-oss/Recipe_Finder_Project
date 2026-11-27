import { useState } from 'react'

function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  const [imageError, setImageError] = useState(false)

  const totalTime =
    (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0)
  const tags = (recipe.tags || []).slice(0, 3)
  const difficultyClass = recipe.difficulty
    ? `difficulty-badge difficulty-${recipe.difficulty.toLowerCase()}`
    : 'difficulty-badge'

  return (
    <article className={`recipe-card ${isFavourite ? 'is-favorite' : ''}`}>
      <div className="recipe-media">
        {recipe.image && !imageError ? (
          <img
            src={recipe.image}
            alt={recipe.name}
            className="recipe-image"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="recipe-image-fallback">No image available</div>
        )}

        <div className="recipe-overlay-top">
          <div className="recipe-badges">
            {recipe.cuisine && (
              <span className="cuisine-badge">{recipe.cuisine}</span>
            )}
            {recipe.difficulty && (
              <span className={difficultyClass}>{recipe.difficulty}</span>
            )}
          </div>

          <button
            type="button"
            className={`favorite-button ${isFavourite ? 'is-active' : ''}`}
            onClick={() => onToggleFavourite(recipe.id)}
            aria-label={
              isFavourite
                ? `Remove ${recipe.name} from favourites`
                : `Add ${recipe.name} to favourites`
            }
          >
            <svg
              className="heart-icon"
              viewBox="0 0 24 24"
              fill={isFavourite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="recipe-body">
        <div className="recipe-title-row">
          <h2 className="recipe-title">{recipe.name}</h2>
          {recipe.rating && (
            <span className="recipe-rating">
              <span className="recipe-rating-star" aria-hidden="true">
                ★
              </span>
              {recipe.rating.toFixed(1)}
              {recipe.reviewCount && (
                <span className="recipe-review-count">
                  ({recipe.reviewCount})
                </span>
              )}
            </span>
          )}
        </div>

        <div className="recipe-meta">
          {totalTime > 0 && (
            <span className="recipe-meta-item">⏱ {totalTime} min</span>
          )}
          {recipe.servings && (
            <span className="recipe-meta-item">
              🍽 {recipe.servings} servings
            </span>
          )}
          {recipe.caloriesPerServing && (
            <span className="recipe-meta-item">
              🔥 {recipe.caloriesPerServing} kcal
            </span>
          )}
        </div>

        {tags.length > 0 && (
          <div className="recipe-tags">
            {tags.map((tag) => (
              <span key={tag} className="recipe-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default RecipeCard
