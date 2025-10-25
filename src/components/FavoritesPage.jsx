import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useFavs } from "../context/FavoritesContext";
import { useRecipes } from "../context/RecipesContext";
import Navbar from "./Navbar";
import "./FavoritesPage.css";

export default function FavoritesPage() {
  const { favs } = useFavs();
  const { allRecipes } = useRecipes();
  
  // State for storing fetched API recipes
  const [apiFavRecipes, setApiFavRecipes] = useState([]);
  const [apiFavLoading, setApiFavLoading] = useState(false);
  
  // Get local favorite recipes
  const localFavRecipes = allRecipes.filter(r => favs.includes(r.id));
  
  // Combine local and API favorite recipes
  const favRecipes = [...localFavRecipes, ...apiFavRecipes];
  
  // Fetch API recipes that are favorited
  useEffect(() => {
    const apiFavIds = favs.filter(id => !allRecipes.find(r => r.id === id));
    
    if (apiFavIds.length === 0) {
      setApiFavRecipes([]);
      setApiFavLoading(false);
      return;
    }
    
    setApiFavLoading(true);
    Promise.all(
      apiFavIds.map(id =>
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
          .then(res => res.json())
          .then(data => data.meals && data.meals[0])
          .catch(() => null)
      )
    ).then(results => {
      setApiFavRecipes(results.filter(Boolean));
      setApiFavLoading(false);
    });
  }, [favs, allRecipes]);

  return (
    <>
      <Navbar />
      <main className="favorites-page">
        <div className="favorites-container">
          <motion.h1 
            className="favorites-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your Favorite Recipes
          </motion.h1>
          
          {apiFavLoading ? (
            <motion.div 
              className="loading-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="loading-spinner">Loading your favorites...</div>
            </motion.div>
          ) : favRecipes.length === 0 ? (
            <motion.div 
              className="empty-favorites"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="empty-icon">❤️</div>
              <h2>No favorites yet</h2>
              <p>Start exploring recipes and add them to your favorites!</p>
              <Link to="/home" className="explore-btn">
                Explore Recipes
              </Link>
            </motion.div>
          ) : (
            <motion.div 
              className="favorites-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {favRecipes.map((recipe, i) => (
                <motion.div
                  key={recipe.idMeal || recipe.id}
                  className="favorite-recipe-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -5,
                    boxShadow: "0 20px 40px rgba(255, 112, 67, 0.15)"
                  }}
                >
                  <Link to={`/recipe/${recipe.idMeal || recipe.id}`} className="recipe-link">
                    <div className="recipe-image-container">
                      <img 
                        src={recipe.strMealThumb || recipe.image || "https://via.placeholder.com/300x200?text=No+Image"} 
                        alt={recipe.strMeal || recipe.name}
                        className="recipe-image"
                      />
                      <div className="image-overlay">
                        <span className="view-recipe">View Recipe</span>
                      </div>
                    </div>
                    <div className="recipe-info">
                      <h3 className="recipe-name">{recipe.strMeal || recipe.name}</h3>
                      <p className="recipe-meta">
                        {recipe.strCategory || recipe.category} • {recipe.strArea || recipe.country}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </main>
    </>
  );
} 