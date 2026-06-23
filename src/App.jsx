import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import sampleRecipes from "./data/sampleRecipes.js";
import HomePage from "./pages/HomePage.jsx";
import RecipeDetailPage from "./pages/RecipeDetailPage.jsx";
import AddRecipePage from "./pages/AddRecipePage.jsx";

export default function App() {
  const [recipes, setRecipes] = useState(() => {
    const savedRecipes = localStorage.getItem("recipes");
    return savedRecipes ? JSON.parse(savedRecipes) : sampleRecipes;
  });

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  function addRecipe(recipe) {
    setRecipes((currentRecipes) => [...currentRecipes, recipe]);
  }

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">Recipe Box</Link>
        <nav>
          <Link to="/">Recipes</Link>
          <Link className="nav-button" to="/add">Add recipe</Link>
        </nav>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage recipes={recipes} />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage recipes={recipes} />} />
          <Route path="/add" element={<AddRecipePage onAddRecipe={addRecipe} />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
