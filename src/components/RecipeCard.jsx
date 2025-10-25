import React from "react";
import "./RecipeCard.css"; // optional, for styling

function RecipeCard({ recipe, onClick }) {
  return (
    <div className="recipe-card" onClick={onClick}>
      <img src={recipe.image} alt={recipe.title} className="recipe-img" />
      <div className="recipe-info">
        <h5 className="recipe-title">{recipe.title}</h5>
      </div>
    </div>
  );
}

export default RecipeCard;
