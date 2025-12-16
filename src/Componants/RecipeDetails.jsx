
import React from 'react'


const RecipeDetails = ({ recipe }) => {
  return (
    <div className="recipe-details">
      <h2>{recipe.strMeal}</h2>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <p>Category : <strong  style={{color : "red"}} >{recipe.strCategory}</strong> </p>
      <p><b>Area:</b> {recipe.strArea}</p>
      <p><b>Instructions:</b></p>
      <p>{recipe.strInstructions}</p>
    </div>
  )
}

export default RecipeDetails
