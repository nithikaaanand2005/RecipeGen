import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import RecipeCard from '../RecipeCard/RecipeCard';
import '../spinner.css';
import './CategoryRecipeCardList.css';
import Navbar from '../Navbar';
import SearchBar from '../SearchBar';

export default function CategoryRecipeCardList () {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`)
      .then(res => res.json())
      .then(async data => {
        if (!data.meals) { setMeals([]); setLoading(false); return; }
        // Fetch full details for each meal
        const detailedMeals = await Promise.all(
          data.meals.map(m =>
            fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`)
              .then(res => res.json())
              .then(d => d.meals && d.meals[0])
          )
        );
        setMeals(detailedMeals.filter(Boolean));
        setLoading(false);
      })
      .catch(() => { setMeals([]); setLoading(false); });
  }, [category]);

  const filteredMeals = query.trim()
    ? meals.filter(meal => (meal.strMeal || '').toLowerCase().includes(query.trim().toLowerCase()))
    : meals;

  if (loading) return <div className='spinner-container'><div className="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>;

    return (
      <>
      <Navbar />
      <SearchBar onChange={setQuery} />
      <section className="category-recipe-cards-container">
        <h1 className='label'>{category.toLowerCase()}</h1>
        <ul className='recipe-cards-list'>
          {filteredMeals.map((meal) => (
            <RecipeCard
              key={meal.idMeal}
              idMeal={meal.idMeal}
              strMeal={meal.strMeal}
              strMealThumb={meal.strMealThumb}
              strCategory={meal.strCategory}
              strArea={meal.strArea}
              strInstructions={meal.strInstructions}
              strYoutube={meal.strYoutube}
            />
          ))}
        </ul>
    </section>
    </>
  );
}