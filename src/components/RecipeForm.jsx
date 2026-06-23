import { useState } from "react";

const initialForm = {
  title: "",
  category: "",
  image: "",
  description: "",
  prepTime: "",
  cookTime: "",
  servings: "",
  ingredients: "",
  instructions: ""
};

export default function RecipeForm({ onAddRecipe }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.category.trim() || !form.description.trim()) {
      setError("Please enter a title, category, and description.");
      return;
    }

    const newRecipe = {
      ...form,
      id: Date.now(),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
      prepTime: Number(form.prepTime) || 0,
      cookTime: Number(form.cookTime) || 0,
      servings: Number(form.servings) || 1,
      ingredients: form.ingredients
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      instructions: form.instructions
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
    };

    onAddRecipe(newRecipe);
    setForm(initialForm);
    setError("");
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      {error && <p className="form-error">{error}</p>}

      <div className="form-grid">
        <label>
          Recipe title
          <input name="title" value={form.title} onChange={handleChange} />
        </label>

        <label>
          Category
          <input name="category" value={form.category} onChange={handleChange} />
        </label>

        <label className="full-width">
          Image URL
          <input name="image" value={form.image} onChange={handleChange} />
        </label>

        <label className="full-width">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} />
        </label>

        <label>
          Prep time
          <input type="number" min="0" name="prepTime" value={form.prepTime} onChange={handleChange} />
        </label>

        <label>
          Cook time
          <input type="number" min="0" name="cookTime" value={form.cookTime} onChange={handleChange} />
        </label>

        <label>
          Servings
          <input type="number" min="1" name="servings" value={form.servings} onChange={handleChange} />
        </label>

        <label className="full-width">
          Ingredients — one per line
          <textarea name="ingredients" value={form.ingredients} onChange={handleChange} />
        </label>

        <label className="full-width">
          Instructions — one step per line
          <textarea name="instructions" value={form.instructions} onChange={handleChange} />
        </label>
      </div>

      <button type="submit">Add recipe</button>
    </form>
  );
}
