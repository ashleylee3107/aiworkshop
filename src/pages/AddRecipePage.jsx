import { useNavigate } from "react-router-dom";
import RecipeForm from "../components/RecipeForm.jsx";

export default function AddRecipePage({ onAddRecipe }) {
  const navigate = useNavigate();

  function handleAddRecipe(recipe) {
    onAddRecipe(recipe);
    navigate(`/recipes/${recipe.id}`);
  }

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">Create something tasty</p>
        <h1>Add a new recipe</h1>
        <p>The recipe will be saved in your browser using localStorage.</p>
      </div>
      <RecipeForm onAddRecipe={handleAddRecipe} />
    </section>
  );
}
