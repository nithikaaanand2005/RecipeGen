import React from "react";
import { BrowserRouter as Router, Routes, Route, useParams } from "react-router-dom";

import LoginPage    from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import Home         from "./components/Home";      // ① import Home
import CategoryRecipeCardList from "./components/CategoryRecipeCard/CategoryRecipeCardList";
import { useRecipes } from "./context/RecipesContext";
import CategoryList from "./components/CategoryList";
import RecipeDetail from "./components/RecipeDetail";
import AreaList from "./components/AreaList";
import AreaRecipeCardList from "./components/AreaRecipeCardList/AreaRecipeList";
import FavoritesPage from "./components/FavoritesPage";
import Help from './components/Help';
import UserProfile from './components/UserProfile';

function CategoryRouteWrapper() {
  const { allRecipes } = useRecipes();
  const { category } = useParams();
  const mealData = allRecipes.filter(r => r.category === category);
  return <CategoryRecipeCardList mealData={mealData} />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth pages */}
        <Route path="/"          element={<LoginPage />} />
        <Route path="/register"  element={<RegisterPage />} />

        {/* Main application pages */}
        <Route path="/home"      element={<Home />} />
        <Route path="/category/:category" element={<CategoryRouteWrapper />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/category/all" element={<CategoryList />} />
        <Route path="/area" element={<AreaList />} />
        <Route path="/area/:area" element={<AreaRecipeCardList />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/help" element={<Help />} />
        <Route path="/profile" element={<UserProfile />} />
        {/* Optional 404 fallback */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
