import RecipeCard from '../RecipeCard/RecipeCard';
import PhotoCarousel from '../../../src/components/PhotoCarousel/PhotoCarousel';
import './RecipeCardList.css';
import { useState } from 'react';

export default function RecipeCardList ({ mealData }) {
  const [query, setQuery] = useState("");
  const filteredMeals = query.trim()
    ? mealData.filter(meal => (meal.name || meal.strMeal || '').toLowerCase().includes(query.trim().toLowerCase()))
    : mealData;

  function mealDataLoaded() {
    return (
      <ul className='recipe-cards-list'>
        {filteredMeals.map((meal, i) => {
          return <RecipeCard key={i} {...meal}/>
        })}
      </ul>
    );
  }

  return (
    <section className="recipe-cards-container">
      {mealData ? mealDataLoaded() : <PhotoCarousel />}
    </section>
  );
}