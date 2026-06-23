import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <div className="recipe-card-content">
        <span className="category">{recipe.category}</span>
        <h2>{recipe.title}</h2>
        <p>{recipe.description}</p>
        <div className="recipe-meta">
          <span>{recipe.prepTime + recipe.cookTime} minutes</span>
          <span>{recipe.servings} servings</span>
        </div>
        <Link className="button-link" to={`/recipes/${recipe.id}`}>
          View recipe
        </Link>
      </div>
    </article>
  );
}
