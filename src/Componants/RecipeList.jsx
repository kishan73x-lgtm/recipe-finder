
import React from 'react'
import RecipeCard from './RecipeCard'


const RecipeList = ({ recipes, onSelect }) => {
  return (
    <div className="recipe-list">
       {recipes.map((recipe) => (
         <RecipeCard
          key={recipe.idMeal}
           recipe={recipe}
          onClick={() => onSelect(recipe)}
         />
       ))}
     </div>
  )
}

export default RecipeList

