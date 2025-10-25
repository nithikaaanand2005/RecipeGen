import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import SearchBar from "./SearchBar";
import Carousel from "./Carousel";
import RecipeCardList from "./RecipieCardList/RecipeCardList";
import { useRecipes } from "../context/RecipesContext";
import { useFavs } from "../context/FavoritesContext";
import Section from "./Section";
import CategoryCard from "./CategoryCard";
import { motion } from "framer-motion";
import "./Home.css";
import { Link } from 'react-router-dom';
import { auth } from '../firebase';

// Food type images from TheMealDB and Unsplash
const foodImages = {
  beef: 'https://www.themealdb.com/images/category/beef.png',
  chicken: 'https://www.themealdb.com/images/category/chicken.png',
  dessert: 'https://www.themealdb.com/images/category/dessert.png',
  lamb: 'https://www.themealdb.com/images/category/lamb.png',
  miscellaneous: 'https://www.themealdb.com/images/category/miscellaneous.png',
  pasta: 'https://www.themealdb.com/images/category/pasta.png',
  pork: 'https://www.themealdb.com/images/category/pork.png',
  seafood: 'https://www.themealdb.com/images/category/seafood.png',
  side: 'https://www.themealdb.com/images/category/side.png',
  starter: 'https://www.themealdb.com/images/category/starter.png',
  vegan: 'https://www.themealdb.com/images/category/vegan.png',
  vegetarian: 'https://www.themealdb.com/images/category/vegetarian.png',
  breakfast: 'https://www.themealdb.com/images/category/breakfast.png',
  goat: 'https://www.themealdb.com/images/category/goat.png',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
  bread: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
  pizza: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  sushi: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
  curry: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
  stew: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
  casserole: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop',
};

const placeholderImg = 'https://www.themealdb.com/images/category/miscellaneous.png';

// Helper function to get country code for flag API
const getCountryCode = (countryName) => {
  const countryMap = {
    'USA': 'us',
    'UK': 'gb',
    'France': 'fr',
    'Australia': 'au',
    'Italy': 'it',
    'Japan': 'jp',
    'India': 'in',
    'China': 'cn',
    'Jamaica': 'jm',
    'Thailand': 'th',
    'Greece': 'gr',
    'Spain': 'es',
    'Turkey': 'tr',
    'Korea': 'kr',
    'South Korea': 'kr',
    'Mexico': 'mx',
    'Germany': 'de',
    'Canada': 'ca',
    'Brazil': 'br',
    'Argentina': 'ar',
    'Russia': 'ru',
    'Lebanon': 'lb',
    'Hungary': 'hu',
    'Sweden': 'se',
    'Philippines': 'ph',
    'Ukraine': 'ua',
    'Morocco': 'ma',
    'Egypt': 'eg',
    'Tunisia': 'tn',
    'Ireland': 'ie',
    'Malaysia': 'my',
    'Portugal': 'pt',
    'Poland': 'pl',
    'Netherlands': 'nl',
    'Croatia': 'hr',
    'Norway': 'no',
    'Finland': 'fi',
    'Denmark': 'dk',
    'Indonesia': 'id',
    'Swiss': 'ch',
    'Switzerland': 'ch',
    'Austrian': 'at',
    'Austria': 'at',
    'Belgium': 'be',
    'Chilean': 'cl',
    'Chile': 'cl',
    'Colombia': 'co',
    'Peru': 'pe',
    'Venezuela': 've',
    'Cuba': 'cu',
    'Dominican Republic': 'do',
    'Ecuador': 'ec',
    'Guatemala': 'gt',
    'Honduras': 'hn',
    'Nicaragua': 'ni',
    'Panama': 'pa',
    'Paraguay': 'py',
    'Uruguay': 'uy',
    'Vietnam': 'vn',
    'Pakistan': 'pk',
    'Hawaii': 'us',
    'Alaska': 'us',
    'Ethiopia': 'et',
    'Scotland': 'gb',
    'Israel': 'il',
    'Sri Lanka': 'lk',
    'Srilankha': 'lk',
    // Add more as needed
  };
  return countryMap[countryName] || 'un'; // 'un' for unknown countries
};

// Color gradients for different sections
const gradients = {
  popular: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  categories: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  countries: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  favorites: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
};

// Mapping from country names to TheMealDB area names
const countryToArea = {
  "USA": "American",
  "UK": "British",
  "France": "French",
  "Italy": "Italian",
  "Spain": "Spanish",
  "Germany": "German",
  "Greece": "Greek",
  "Ireland": "Irish",
  "Mexico": "Mexican",
  "China": "Chinese",
  "Japan": "Japanese",
  "India": "Indian",
  "Canada": "Canadian",
  "Jamaica": "Jamaican",
  "Morocco": "Moroccan",
  "Russia": "Russian",
  "Thailand": "Thai",
  "Turkey": "Turkish",
  "Vietnam": "Vietnamese",
  "Argentina": "Argentinian",
  "Egypt": "Egyptian",
  "Tunisia": "Tunisian",
  "Lebanon": "Lebanese",
  "Brazil": "Brazilian",
  "Malaysia": "Malaysian",
  "Philippines": "Filipino",
  "Portugal": "Portuguese",
  "Poland": "Polish",
  "Netherlands": "Dutch",
  "Croatia": "Croatian",
  "Norway": "Norwegian",
  "Sweden": "Swedish",
  "Finland": "Finnish",
  "Denmark": "Danish",
  "Hungary": "Hungarian",
  "Indonesia": "Indonesian",
  "South Korea": "Korean",
  "Ukraine": "Ukrainian",
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const { categories: mealdbCategories, countries, allRecipes } = useRecipes();
  const { favs, toggle } = useFavs();
  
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
  
  // --- Random Popular Recipes from random category ---
  const [randomRecipes, setRandomRecipes] = useState([]);
  const [randomLoading, setRandomLoading] = useState(false);
  const [mascotClicked, setMascotClicked] = useState(false);
  const [showPopularDishes, setShowPopularDishes] = useState(false);
  
  // Popular categories to fetch recipes from
  const popularCategories = ["Beef", "Chicken", "Dessert", "Pasta", "Seafood", "Vegetarian", "Breakfast", "Starter"];
  
  async function getCategoryRecipes() {
    setRandomLoading(true);
    // Pick a category from popular categories (cycling through them)
    const categoryIndex = Math.floor(Math.random() * popularCategories.length);
    const selectedCategory = popularCategories[categoryIndex];
    
    // Fetch recipes for that category
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(selectedCategory)}`);
    const data = await res.json();
    let meals = data.meals || [];
    // Shuffle and pick 8
    meals = meals.sort(() => 0.5 - Math.random()).slice(0, 8);
    // Fetch full details for each meal
    const detailedMeals = await Promise.all(
      meals.map(m =>
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`)
          .then(res => res.json())
          .then(d => d.meals && d.meals[0])
      )
    );
    setRandomRecipes(detailedMeals.filter(Boolean));
    setRandomLoading(false);
  }
  useEffect(() => {
    getCategoryRecipes();
    // eslint-disable-next-line
  }, []);
  function handleNewRandom() {
    getCategoryRecipes();
  }
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearchLoading(false);
      return;
    }
    setSearchLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query.trim())}`)
      .then(res => res.json())
      .then(data => {
        setSearchResults(data.meals || []);
        setSearchLoading(false);
      })
      .catch(() => {
        setSearchResults([]);
        setSearchLoading(false);
      });
  }, [query]);

  // Fetch categories from TheMealDB
  useEffect(() => {
    setCategoriesLoading(true);
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(res => res.json())
      .then(data => setCategories(data.categories || []))
      .finally(() => setCategoriesLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <SearchBar onChange={setQuery} />
      <main className="home">
        {query.trim() ? (
          searchLoading ? (
            <div style={{textAlign:'center',marginTop:'2rem'}}>Loading...</div>
          ) : (
            <RecipeCardList mealData={searchResults} />
          )
        ) : (
          <>
        <Carousel />
            {/* Popular Recipes: now random, interactive, and attractive */}
            <motion.div
              className="section-container popular-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Section title="Popular Recipes">
                <div className={`scroll-container ${showPopularDishes ? 'has-recipes' : ''}`}>
                  <motion.div
                    className="animated-character-trigger"
                    onClick={() => {
                      handleNewRandom();
                      setShowPopularDishes(true);
                    }}
                    whileHover={{ scale: 1.15, y: -6 }}
                    whileTap={{ scale: 0.95, y: 0 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontSize: '2.2rem',
                      marginBottom: '0',
                      marginTop: '1rem',
                      userSelect: 'none',
                      outline: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    tabIndex={0}
                    aria-label="Show new popular recipes"
                    role="button"
                  >
                    <motion.svg
                      width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ repeat: Infinity, duration: 1.6, repeatType: "loop" }}
                      style={{ display: 'block' }}
                    >
                      <ellipse cx="24" cy="32" rx="14" ry="8" fill="#fff" stroke="#e64a19" strokeWidth="2" />
                      <ellipse cx="24" cy="22" rx="10" ry="7" fill="#fff" stroke="#e64a19" strokeWidth="2" />
                      <ellipse cx="16" cy="20" rx="4" ry="3" fill="#fff" stroke="#e64a19" strokeWidth="1.5" />
                      <ellipse cx="32" cy="20" rx="4" ry="3" fill="#fff" stroke="#e64a19" strokeWidth="1.5" />
                      <ellipse cx="24" cy="16" rx="6" ry="4" fill="#fff" stroke="#e64a19" strokeWidth="1.5" />
                      <circle cx="20" cy="34" r="1.2" fill="#e64a19" />
                      <circle cx="28" cy="34" r="1.2" fill="#e64a19" />
                      {mascotClicked ? (
                        <path d="M21 36 Q24 41 27 36" stroke="#e64a19" strokeWidth="1.2" fill="none" />
                      ) : (
                        <path d="M22 37 Q24 39 26 37" stroke="#e64a19" strokeWidth="1.2" fill="none" />
                      )}
                    </motion.svg>
                  </motion.div>
                  {showPopularDishes && (
                    randomLoading ? (
                      <div style={{textAlign:'center',margin:'2rem 0'}}>
                        <div className="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
                      </div>
                    ) : (
                      randomRecipes.map((recipe, i) => (
                        <motion.div
                          key={`${recipe.idMeal || recipe.id || i}-${Date.now()}`}
                          className="recipe-card popular-card"
                          initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                          transition={{ 
                            delay: i * 0.15,
                            duration: 0.6,
                            type: "spring",
                            stiffness: 100
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            rotateY: 5,
                            boxShadow: "0 25px 50px rgba(255, 112, 67, 0.3)",
                            transition: { duration: 0.3 }
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Link to={`/recipe/${recipe.idMeal || recipe.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <motion.div 
                              className="card-image-container"
                              whileHover={{ scale: 1.1 }}
                              transition={{ duration: 0.3 }}
                            >
                              <img 
                                src={recipe.strMealThumb || recipe.image || "https://via.placeholder.com/250x200?text=No+Image"} 
                                alt={recipe.strMeal || recipe.name} 
                                className="recipe-image"
                              />
                              <div className="image-overlay" />
                            </motion.div>
                            <motion.div 
                              className="recipe-title"
                              whileHover={{ color: '#ff7043' }}
                              transition={{ duration: 0.3 }}
                            >
                              {recipe.strMeal || recipe.name}
                            </motion.div>
                            <motion.div 
                              className="recipe-meta"
                              whileHover={{ color: '#e64a19' }}
                              transition={{ duration: 0.3 }}
                            >
                              {(recipe.strCategory || recipe.category) + ' • ' + (recipe.strArea || recipe.country)}
                            </motion.div>
                          </Link>
                        </motion.div>
                      ))
                    )
                  )}
                </div>
              </Section>
            </motion.div>

            {/* Favorites section - fetched online */}
            <motion.div
              className="section-container favorites-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Section title="Favorites">
                <div className="scroll-container">
                  {apiFavLoading ? (
                    <div>Loading favorites...</div>
                  ) : favRecipes.length === 0 ? (
                    <div>No favorites yet.</div>
                  ) : (
                    favRecipes.map((fav, i) => (
                      <motion.div
                        key={fav.idMeal || fav.id}
                        className="recipe-card favorite-card"
                        initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ delay: i * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                        whileHover={{ scale: 1.05, rotateY: 5, boxShadow: "0 25px 50px rgba(102, 126, 234, 0.3)", transition: { duration: 0.3 } }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Link to={`/recipe/${fav.idMeal || fav.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                          <motion.div className="card-image-container" whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                            <img src={fav.strMealThumb || fav.image || "https://via.placeholder.com/250x200?text=No+Image"} alt={fav.strMeal || fav.name} className="recipe-image" />
                            <div className="image-overlay" />
                          </motion.div>
                          <motion.div className="recipe-title" whileHover={{ color: '#667eea' }} transition={{ duration: 0.3 }}>
                            {fav.strMeal || fav.name}
                          </motion.div>
                          <motion.div className="recipe-meta" whileHover={{ color: '#764ba2' }} transition={{ duration: 0.3 }}>
                            {(fav.strCategory || fav.category) + ' • ' + (fav.strArea || fav.country)}
                          </motion.div>
                        </Link>
                      </motion.div>
                    ))
                  )}
                </div>
              </Section>
            </motion.div>

            {/* Categories section - fetched online */}
            <motion.div
              className="section-container categories-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Section title="Categories">
                <div className="scroll-container">
                  {categoriesLoading ? (
                    <div>Loading categories...</div>
                  ) : (
                    categories.map((cat, i) => (
                      <motion.div
                        key={cat.idCategory}
                        className="category-wrapper"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <CategoryCard
                          strCategory={cat.strCategory}
                          strCategoryThumb={cat.strCategoryThumb}
                        />
                      </motion.div>
                    ))
                  )}
                </div>
              </Section>
            </motion.div>

            {/* Countries: enhanced with gradient background and interactive colors */}
            <motion.div
              className="section-container countries-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Section title="Explore by Country">
                <div className="scroll-container">
                  {countries.map((country, i) => {
                    const area = countryToArea[country] || country;
                    return (
                      <Link to={`/area/${area}`} key={country} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <motion.div
                          className="country-card"
                          tabIndex={0}
                          initial={{ opacity: 0, x: 40 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          whileHover={{ 
                            scale: 1.05,
                            y: -5,
                            boxShadow: "0 15px 35px rgba(79, 172, 254, 0.3)"
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <motion.div 
                            className="flag-container"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <img
                              src={
                                country === 'Hawaii'
                                  ? 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Flag_of_Hawaii.svg'
                                  : country === 'Alaska'
                                  ? 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Flag_of_Alaska.svg'
                                  : `https://flagcdn.com/w80/${getCountryCode(country).toLowerCase()}.png`
                              }
                              alt={country}
                              className="country-flag"
                            />
                          </motion.div>
                          <motion.span 
                            className="country-label"
                            whileHover={{ color: '#4facfe' }}
                            transition={{ duration: 0.3 }}
                          >
                            {country}
                          </motion.span>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </Section>
            </motion.div>
          </>
        )}
      </main>
    </>
  );
}
