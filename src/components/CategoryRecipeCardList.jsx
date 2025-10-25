import { useParams } from 'react-router';
import RecipeCard from './RecipeCard';
import './spinner.css';
import './CategoryRecipeCardList.css';

export default function CategoryRecipeCardList ({ mealData }) {
  const { category } = useParams();

  function mealDataLoaded() {
    return (
      <>
        <h1 className='label'>{category.toLowerCase()}</h1>
        <ul className='recipe-cards-list'>
          {mealData.map((meal, i) => {
            const recipe = {
              image: meal.image || meal.strCategoryThumb || 'https://via.placeholder.com/250x200?text=No+Image',
              title: meal.name || meal.strCategory || 'Recipe',
            };
            return <RecipeCard key={i} recipe={recipe} />
          })}
        </ul>
      </>
    );
  }
  
  return (
    <section className="category-recipe-cards-container">
      {mealData ? (
        mealDataLoaded()
      ) : (
        <div className='spinner-container'>
          <div className="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
        </div>
      )}
    </section>
  );
} 