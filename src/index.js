import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { RecipesProvider } from "./context/RecipesContext";
import { FavoritesProvider } from "./context/FavoritesContext";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RecipesProvider>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </RecipesProvider>
  </React.StrictMode>
);
