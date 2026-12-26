
function IngredientList({ ingredients }) {
  return (
    <div className="ingredients">
      <h3>Ingredients</h3>

      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default IngredientList;
