const Card = ({ recipe, onClick }) => {
  return (
    <div className="recipe-card" onClick={() => onClick(recipe)}>
      <img src={recipe.image} alt={recipe.title} className="recipe-card-img" />

      <div className="recipe-card-content">
        <h3>{recipe.title}</h3>
        <p>{recipe.category.toUpperCase()}</p>
        <p>{recipe.diets}</p>
      </div>
    </div>
  );
};

export default Card;
