import { useEffect, useState } from "react";
import Card from "../Components/Card";
import RecipeDetail from "../Components/RecipeDetail";
import Recipesitem from "../data/Recipesitem";
import Search from "../Components/Search"; // adjust path if needed

const Recipes = ({ category }) => {
  const [viewMode, setViewMode] = useState("list");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // searchMatches comes from Search.onResults
  const [searchMatches, setSearchMatches] = useState([]);
  const [searchQueryActive, setSearchQueryActive] = useState(false);

  // Filter recipes by category if provided
  const baseFilteredByCategory = category
    ? Recipesitem.filter((recipe) => recipe.category === category)
    : Recipesitem;

  // Combine category + search filter:
  // If searchQueryActive === true (i.e., Search is querying), show only searchMatches (but still within category).
  const displayedRecipes = (() => {
    if (searchQueryActive) {
      // intersect searchMatches with baseFilteredByCategory by id
      const matchIds = new Set(searchMatches.map((r) => r.id));
      return baseFilteredByCategory.filter((r) => matchIds.has(r.id));
    }
    return baseFilteredByCategory;
  })();

  useEffect(() => {
    // Check if URL has recipe ID parameter
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get("recipeId");

    if (recipeId) {
      const recipe = Recipesitem.find((r) => r.id === parseInt(recipeId));
      if (recipe) {
        setSelectedRecipe(recipe);
        setViewMode("detail");
      }
    }
  }, []);

  const handleCardClick = (recipe) => {
    // Create URL with recipe ID
    const baseUrl = window.location.href.split("?")[0];
    const newUrl = `${baseUrl}?recipeId=${recipe.id}`;

    // Open in new tab
    window.open(newUrl, "_blank");
  };

  // Called when Search selects an item
  const handleSearchSelect = (item) => {
    // navigate / open detail — same as clicking the card
    handleCardClick(item);
  };

  // called by Search whenever results change
  const handleSearchResults = (results, query) => {
    if (query && query.length > 0) {
      setSearchMatches(results);
      setSearchQueryActive(true);
    } else {
      setSearchMatches([]);
      setSearchQueryActive(false);
    }
  };

  // Get page title based on category
  const getPageTitle = () => {
    if (category === "breakfast") return "Breakfast Recipes";
    if (category === "lunch") return "Lunch Recipes";
    if (category === "snacks") return "Snacks Recipes";
    if (category === "dinner") return "Dinner Recipes";
    if (category === "desserts") return "Dessert Recipes";
    return "All Recipes";
  };

  // If we're in detail mode
  if (viewMode === "detail" && selectedRecipe) {
    return <RecipeDetail recipe={selectedRecipe} />;
  }

  return (
    <div className="recipe-page-container">

      {/* Search — pass Recipesitem so it can search the whole dataset */}
      <div style={{ marginBottom: 18 }}>
        <Search
          items={Recipesitem}
          onSelect={handleSearchSelect}
          onResults={handleSearchResults}
          placeholder="Search recipes (try: chicken, c, cake...)"
          debounceMs={200}
        />
      </div>
            <h1 className="recipe-page-title">{getPageTitle()}</h1>


      <div className="app-container">
        {displayedRecipes.map((item) => (
          <Card key={item.id} recipe={item} onClick={handleCardClick} />
        ))}
      </div>

      <a href="/login">
        <p className="more">See more</p>
      </a>
    </div>
  );
};

export default Recipes;
