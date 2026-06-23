import { useState } from "react";
import RecipeCard from "../components/RecipeCard.jsx";
import SearchBar from "../components/SearchBar.jsx";

export default function HomePage({ recipes }) {
  const [searchTerm, setSearchTerm] = useState("");
  const normalizedSearch = searchTerm.toLowerCase().trim();

  const filteredRecipes = recipes.filter((recipe) => {
    const searchableText = [
      recipe.title,
      recipe.category,
      recipe.description,
      ...recipe.ingredients
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedSearch);
  });

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Easy recipes for real life</p>
        <h1>Find your next favorite meal.</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </section>

      <section className="recipe-section">
        <div className="section-heading">
          <h2>{searchTerm ? "Search results" : "All recipes"}</h2>
          <span>{filteredRecipes.length} recipes</span>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="recipe-grid">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No recipes found</h2>
            <p>Try another recipe name, category, or ingredient.</p>
          </div>
        )}
      </section>
    </>
  );
}
