# Recipe Box

A React recipe application created for the following assignment requirements:

- Set up a React project
- Create a basic recipe user interface
- Create sample recipe data
- Display recipes as cards
- Add new recipes
- Display recipe details
- Search recipes by title, category, description, or ingredient

## Tech stack

- React
- React Router
- Vite
- JavaScript
- CSS
- localStorage

## Run the project locally

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Open the VS Code terminal.
4. Install dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL shown in the terminal, normally `http://localhost:5173`.

## GitHub setup

Create a new empty repository on GitHub. Do not add a README or `.gitignore` there because this project already includes both.

In the VS Code terminal, run:

```bash
git init
git add .
git commit -m "Build recipe app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example URL with the URL GitHub gives you.

## Main files

- `src/data/sampleRecipes.js`: sample recipe data
- `src/components/RecipeCard.jsx`: recipe card component
- `src/components/RecipeForm.jsx`: add-recipe form
- `src/components/SearchBar.jsx`: search input
- `src/pages/HomePage.jsx`: recipe list and search logic
- `src/pages/RecipeDetailPage.jsx`: detailed recipe view
- `src/pages/AddRecipePage.jsx`: add recipe page
- `src/App.jsx`: routes, recipe state, and localStorage

## How search works

The search term is compared against each recipe's title, category, description, and ingredients. The filtering happens in `HomePage.jsx` with JavaScript's `filter()` and `includes()` methods.

## How adding recipes works

The form creates a new recipe object and adds it to the recipes state in `App.jsx`. The recipes are also written to localStorage, so added recipes remain after refreshing the browser.
