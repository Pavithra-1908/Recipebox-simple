
import IngredientList from "./IngredientList";

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">

      <img src={recipe.image} alt={recipe.name} />

      <div className="recipe-content">

        <h2>{recipe.name}</h2>

        <div className="recipe-info">
          <span className={recipe.category === "Veg" ? "veg" : "non-veg"}>
            {recipe.category}
          </span>

          <span>⏰ {recipe.time} minutes</span>
        </div>

        <IngredientList ingredients={recipe.ingredients} />

      </div>
    </div>
  );
}

export default RecipeCard;
