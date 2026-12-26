
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";

function App() {
  return (
    <div className="app">

      <Header />

      <main className="container">

        <h2 className="section-title">Our Delicious Recipes</h2>

        <div className="recipe-grid">

          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}

        </div>

      </main>

      <footer className="footer">
        <p>© 2026 RecipeBox. Made with ❤️</p>
      </footer>

    </div>
  );
}

export default App;
