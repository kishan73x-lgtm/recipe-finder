import { useState } from "react";
import axios from "axios";
import "./App.css";
import RecipeList from "./Componants/RecipeList";
import RecipeDetails from "./Componants/RecipeDetails";

const App =()=> {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loader, setLoader] = useState(false)
  const [error, setError] = useState("")

  const searchRecipes = async () => {
    if (!search) return;
    setLoader(true)
    setError("")
    setRecipes([])
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      if (response.data.meals === null) {
        setError("No recipes found");
      }
      else
        {
        setRecipes(response.data.meals);
      }
      
    } catch (error) {
      setError("something went wrong. plase try again.")
    }finally{
      setLoader(false)
    }
  };

  return (
    <div className="app">
      <h1>🍽️ Recipe Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={searchRecipes}>Search</button>
      </div>
        {selectedRecipe && <RecipeDetails recipe={selectedRecipe} />}

      {loader && <p className="loader">loading recipes..</p>}
      {error && <p className="error">{error}</p>}
      <RecipeList recipes={recipes} onSelect={setSelectedRecipe} />
 
    </div>
  );
}

export default App;
