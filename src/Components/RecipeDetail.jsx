import { FaComment, FaShare } from "react-icons/fa";

const RecipeDetail = ({ recipe }) => {
  if (!recipe) {
    return <div className="recipe-detail-container"><h2>Recipe not found</h2></div>;
  }

  // Safely access arrays with default empty arrays
  const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  const steps = Array.isArray(recipe.steps) ? recipe.steps : [];
  const nutrients = Array.isArray(recipe.nutrients) ? recipe.nutrients : [];
  const reviews = Array.isArray(recipe.reviews) ? recipe.reviews : [];

  return (
    <div className="recipe-detail-container">
      <button className="back-button" onClick={() => window.close()}>
        ← Close Tab
      </button>

      {recipe.image && (
        <img 
          src={recipe.image} 
          alt={recipe.title || "Recipe"} 
          className="recipe-detail-image"
        />
      )}
      
      <h1 className="recipe-detail-title">{recipe.title || "Untitled Recipe"}</h1>
      {recipe.description && <p className="recipe-detail-description">{recipe.description}</p>}

      <h2 className="recipe-detail-ingredients">Ingredients</h2>
      {ingredients.length > 0 ? (
        <ol className="recipe-section-ingredients">
          {ingredients.map((ingredient, i) => (
            <li key={`ingredient-${i}`}>{ingredient}</li>
          ))}
        </ol>
      ) : (
        <p>No ingredients available.</p>
      )}

      {recipe.video && (
        <>
          <h2 className="recipe-section-title">Recipe Video</h2>
          <iframe
            className="recipe-video"
            src={recipe.video}
            title={recipe.title || "Recipe Video"}
            allowFullScreen
          ></iframe>
        </>
      )}

      <h2 className="recipe-section-title">Cooking Steps</h2>
      {steps.length > 0 ? (
        <ol className="recipe-steps">
          {steps.map((step, i) => (
            <li key={`step-${i}`} className="recipe-step">{step}</li>
          ))}
        </ol>
      ) : (
        <p>No cooking steps available.</p>
      )}
        
      <h2 className="recipe-nutrients">Nutritional information</h2>  
      {recipe.diets && <p className="recipe-section-diets">{recipe.diets}</p>}
      {nutrients.length > 0 ? (
        <ol className="recipe-nutritions">
          {nutrients.map((nutrient, i) => (
            <li key={`nutrient-${i}`} className="recipe-nutrition">{nutrient}</li>
          ))}
        </ol>
      ) : (
        <p>No nutritional information available.</p>
      )}

      <h2 className="recipe-section-title">Customer Reviews</h2>
      {reviews.length > 0 ? (
        <div className="recipe-reviews">
          {reviews.map((review, i) => (
            <div key={`review-${i}`} className="review-item">
              <div className="review-user">{review.user || "Anonymous"}</div>
              <p className="review-comment">{review.comment || "No comment"}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No reviews yet.</p>
      )}
      
      <br /><br />
      <div className="recipe-section-links">
        <FaShare/>
        <FaComment/>
      </div>
    </div>
  );
};

export default RecipeDetail;