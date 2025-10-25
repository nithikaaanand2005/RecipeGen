import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import MealInfo from './MealInfo/MealInfo';
import { useRecipes } from '../context/RecipesContext';
import { useFavs } from '../context/FavoritesContext';
import Navbar from './Navbar';
import { motion } from 'framer-motion';

export default function RecipeDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { allRecipes } = useRecipes();
  const { favs, toggle } = useFavs();

  useEffect(() => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.meals && data.meals[0]) {
          setMeal(data.meals[0]);
        } else {
          // Try to find in local recipes
          const local = allRecipes.find(r => String(r.id) === String(id));
          setMeal(local || null);
        }
        setLoading(false);
      });
  }, [id, allRecipes]);

  if (loading) return <div style={{textAlign:'center',marginTop:'2rem'}}>Loading...</div>;
  if (!meal) return <div style={{textAlign:'center',marginTop:'2rem'}}>Recipe not found.</div>;

  return (
    <>
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 60 }}
      >
        <MealInfo {...meal} favs={favs} toggleFav={toggle} />
      </motion.div>
    </>
  );
} 