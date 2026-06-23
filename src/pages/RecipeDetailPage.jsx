import { Link, useParams } from "react-router-dom";

export default function RecipeDetailPage({ recipes }) {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === Number(id));

  if (!recipe) {
    return (
      <section className="empty-state">
        <h1>Recipe not found</h1>
        <Link to="/">Return to recipes</Link>
      </section>
    );
  }

  return (
    <article className="recipe-detail">
      <Link className="back-link" to="/">← Back to recipes</Link>

      <div className="detail-header">
        <img src={recipe.image} alt={recipe.title} />
        <div>
          <span className="category">{recipe.category}</span>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          <div className="detail-meta">
            <span><strong>{recipe.prepTime}</strong> prep minutes</span>
            <span><strong>{recipe.cookTime}</strong> cook minutes</span>
            <span><strong>{recipe.servings}</strong> servings</span>
          </div>
        </div>
      </div>

      <div className="detail-content">
        <section>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${ingredient}-${index}`}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((step, index) => (
              <li key={`${step}-${index}`}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
