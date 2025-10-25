import { createContext, useContext, useState } from "react";

const sample = [
  // Beef Dishes
  {
    id: 1,
    name: "Grilled Ribeye Steak",
    category: "Beef",
    country: "USA",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop",
    instructions: "Preheat grill to high. Season ribeye with salt and pepper. Grill 4-5 min per side for medium-rare. Rest 5 min before slicing. Serve with your favorite sides.",
    youtube: "https://www.youtube.com/embed/1-SJGQ2HLp8"
  },
  {
    id: 2,
    name: "Beef Tacos",
    category: "Beef",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Cook ground beef with taco seasoning. Warm tortillas. Fill with beef, lettuce, cheese, salsa. Serve immediately.",
    youtube: "https://www.youtube.com/embed/4aZr5hZXP_s"
  },
  {
    id: 3,
    name: "Beef Stew",
    category: "Beef",
    country: "Ireland",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Brown beef cubes. Add onions, carrots, potatoes. Pour in beef broth and herbs. Simmer 2 hours until tender. Serve hot.",
    youtube: "https://www.youtube.com/embed/2tM1LFFxeKg"
  },
  {
    id: 4,
    name: "Beef Wellington",
    category: "Beef",
    country: "UK",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Sear beef tenderloin. Wrap in mushroom duxelles and prosciutto. Encase in puff pastry. Bake at 425°F for 40 min. Rest, slice, and serve.",
    youtube: "https://www.youtube.com/embed/5uXIPhxL5XA"
  },
  {
    id: 5,
    name: "Beef Bourguignon",
    category: "Beef",
    country: "France",
    image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop",
    instructions: "Brown beef in batches. Sauté bacon, onions, mushrooms. Add wine, broth, herbs. Simmer 2-3 hours. Serve with potatoes or bread.",
    youtube: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    name: "Beef Stir Fry",
    category: "Beef",
    country: "China",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Slice beef thinly. Stir fry with vegetables in hot wok. Add soy sauce and garlic. Serve over rice.",
    youtube: "https://www.youtube.com/embed/7r1J6U6NqfI"
  },
  {
    id: 7,
    name: "Beef Curry",
    category: "Beef",
    country: "India",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Sauté onions, garlic, ginger. Add beef and brown. Stir in curry spices and tomatoes. Simmer until beef is tender. Serve with rice.",
    youtube: "https://www.youtube.com/embed/8Q3YqgV3rU8"
  },
  {
    id: 8,
    name: "Beef Pho",
    category: "Beef",
    country: "Vietnam",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Prepare beef broth with spices. Cook rice noodles. Slice beef thinly. Assemble noodles, beef, and broth in bowl. Garnish with herbs.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 9,
    name: "Beef Bulgogi",
    category: "Beef",
    country: "Korea",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Marinate beef in soy, sugar, garlic, sesame oil. Grill or pan-fry. Serve with rice and kimchi.",
    youtube: "https://www.youtube.com/embed/3AAdKl1UYZs"
  },
  {
    id: 10,
    name: "Beef Empanadas",
    category: "Beef",
    country: "Argentina",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Cook ground beef with onions and spices. Fill pastry rounds. Fold and seal. Bake until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 11,
    name: "Beef Kebab",
    category: "Beef",
    country: "Turkey",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Marinate beef cubes. Skewer with vegetables. Grill until cooked. Serve with flatbread.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 12,
    name: "Beef Satay",
    category: "Beef",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Marinate beef strips. Skewer and grill. Serve with peanut sauce.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 13,
    name: "Beef Stroganoff",
    category: "Beef",
    country: "Russia",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Sauté beef strips and onions. Add mushrooms and sour cream. Simmer and serve over noodles.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 14,
    name: "Beef Teriyaki",
    category: "Beef",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Cook beef in teriyaki sauce. Serve with steamed rice and vegetables.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 15,
    name: "Beef Fajitas",
    category: "Beef",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Sauté beef strips with peppers and onions. Serve in tortillas with toppings.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 16,
    name: "Beef Rendang",
    category: "Beef",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Simmer beef with coconut milk and spices until tender and sauce is thick.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 17,
    name: "Beef Brisket",
    category: "Beef",
    country: "USA",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Slow cook brisket with BBQ sauce until fork-tender.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 18,
    name: "Beef Carpaccio",
    category: "Beef",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop",
    instructions: "Thinly slice raw beef, drizzle with olive oil, lemon, and capers.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 19,
    name: "Beef Lasagna",
    category: "Beef",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Layer pasta, beef ragu, and cheese. Bake until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 20,
    name: "Beef Chili",
    category: "Beef",
    country: "USA",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Cook ground beef with beans, tomatoes, and chili spices.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 21,
    name: "Beef Stroganoff Pie",
    category: "Beef",
    country: "UK",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Fill pie crust with beef stroganoff mixture and bake.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 22,
    name: "Beef and Broccoli",
    category: "Beef",
    country: "China",
    image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop",
    instructions: "Stir fry beef and broccoli with soy sauce and garlic.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 23,
    name: "Beef Shawarma",
    category: "Beef",
    country: "Lebanon",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Marinate beef, grill, and serve in pita with veggies.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 24,
    name: "Beef Goulash",
    category: "Beef",
    country: "Hungary",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Simmer beef with paprika, onions, and potatoes.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 25,
    name: "Beef Meatballs",
    category: "Beef",
    country: "Sweden",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Mix beef with breadcrumbs and spices, form balls, and bake.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 26,
    name: "Beef Tostadas",
    category: "Beef",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop",
    instructions: "Top crispy tortillas with beef, beans, and salsa.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 27,
    name: "Beef Pot Pie",
    category: "Beef",
    country: "USA",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    instructions: "Fill pie crust with beef stew and bake until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 28,
    name: "Beef Quesadilla",
    category: "Beef",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    instructions: "Fill tortillas with beef and cheese, grill until crispy.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 29,
    name: "Beef Hotpot",
    category: "Beef",
    country: "China",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    instructions: "Cook beef and vegetables in simmering broth at the table.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 30,
    name: "Beef Samosa",
    category: "Beef",
    country: "India",
    image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop",
    instructions: "Fill pastry with spiced beef, fold, and fry until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },

  // Chicken Dishes
  {
    id: 16,
    name: "Roast Chicken",
    category: "Chicken",
    country: "UK",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    ingredients: [
      "1 whole chicken",
      "2 tbsp olive oil",
      "1 tsp salt",
      "1/2 tsp black pepper",
      "2 sprigs rosemary"
    ],
    instructions: "Rub chicken with oil, salt, pepper, and rosemary. Roast at 200°C for 1 hour.",
    youtube: "https://www.youtube.com/embed/4aZr5hZXP_s"
  },
  {
    id: 17,
    name: "Chicken Tikka Masala",
    category: "Chicken",
    country: "India",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    ingredients: [
      "500g chicken breast",
      "1 cup yogurt",
      "2 tbsp tikka masala paste",
      "1 onion",
      "400g canned tomatoes"
    ],
    instructions: "Marinate chicken in yogurt and tikka paste. Grill, then simmer in sauce with onions and tomatoes.",
    youtube: "https://www.youtube.com/embed/vKq8b8bPj0A"
  },
  {
    id: 18,
    name: "Chicken Curry",
    category: "Chicken",
    country: "India",
    image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop",
    ingredients: [
      "500g chicken thighs",
      "2 onions",
      "3 cloves garlic",
      "1 tbsp curry powder",
      "400ml coconut milk"
    ],
    instructions: "Sauté onions and garlic, add chicken and curry powder, then coconut milk. Simmer until cooked.",
    youtube: "https://www.youtube.com/embed/xp6z07kKQp0"
  },
  {
    id: 19,
    name: "Chicken Parmesan",
    category: "Chicken",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "2 chicken breasts",
      "1 cup breadcrumbs",
      "1 cup marinara sauce",
      "1/2 cup mozzarella",
      "1/4 cup parmesan"
    ],
    instructions: "Bread and fry chicken, top with sauce and cheese, bake until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 20,
    name: "Chicken Stir Fry",
    category: "Chicken",
    country: "China",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop",
    ingredients: [
      "2 chicken breasts",
      "2 cups mixed vegetables",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 clove garlic"
    ],
    instructions: "Stir fry chicken and vegetables, add soy sauce and sesame oil, cook until done.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 21,
    name: "Chicken Adobo",
    category: "Chicken",
    country: "Philippines",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup soy sauce",
      "1/4 cup vinegar",
      "2 cloves garlic",
      "1 tsp black pepper"
    ],
    instructions: "Marinate chicken in soy sauce, vinegar, garlic, and pepper. Pan-fry until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 22,
    name: "Chicken Shawarma",
    category: "Chicken",
    country: "Lebanon",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup olive oil",
      "1/2 cup lemon juice",
      "2 cloves garlic",
      "1 tsp cumin",
      "1 tsp paprika",
      "1 tsp coriander"
    ],
    instructions: "Marinate chicken in olive oil, lemon juice, garlic, cumin, paprika, and coriander. Grill until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 23,
    name: "Chicken Satay",
    category: "Chicken",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    ingredients: [
      "500g chicken",
      "1/2 cup coconut milk",
      "1/2 cup soy sauce",
      "1/2 cup brown sugar",
      "1/2 cup lime juice",
      "1/2 cup peanut oil",
      "1 tsp garlic",
      "1 tsp coriander",
      "1 tsp cumin"
    ],
    instructions: "Marinate chicken in coconut milk, soy sauce, brown sugar, lime juice, peanut oil, garlic, coriander, and cumin. Grill until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 24,
    name: "Chicken Kiev",
    category: "Chicken",
    country: "Ukraine",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "2 chicken breasts",
      "1/2 cup butter",
      "1/2 cup breadcrumbs",
      "1/2 cup parmesan",
      "1/2 cup parsley",
      "1/2 cup garlic",
      "1/2 cup lemon juice"
    ],
    instructions: "Butterfly chicken breasts, fill with a mixture of breadcrumbs, parmesan, parsley, garlic, and lemon juice. Bake until golden.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 25,
    name: "Chicken Marsala",
    category: "Chicken",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "2 chicken breasts",
      "1/2 cup marsala wine",
      "1/2 cup chicken broth",
      "1/2 cup heavy cream",
      "1/2 cup mushrooms",
      "1/2 cup flour",
      "1/2 cup butter"
    ],
    instructions: "Sauté chicken in flour, add marsala wine and broth. Add mushrooms and cream. Serve with pasta or rice.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 26,
    name: "Chicken Teriyaki",
    category: "Chicken",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup soy sauce",
      "1/2 cup sugar",
      "1/2 cup mirin",
      "1/2 cup rice vinegar",
      "1/2 cup water",
      "1/2 cup garlic",
      "1/2 cup ginger"
    ],
    instructions: "Marinate chicken in soy sauce, sugar, mirin, rice vinegar, water, garlic, and ginger. Grill until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 27,
    name: "Chicken Fajitas",
    category: "Chicken",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup olive oil",
      "1/2 cup lime juice",
      "1/2 cup soy sauce",
      "1/2 cup sugar",
      "1/2 cup garlic",
      "1/2 cup onions",
      "1/2 cup peppers"
    ],
    instructions: "Marinate chicken in olive oil, lime juice, soy sauce, sugar, garlic, onions, and peppers. Grill until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 28,
    name: "Chicken Korma",
    category: "Chicken",
    country: "India",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup yogurt",
      "1/2 cup cream",
      "1/2 cup onions",
      "1/2 cup garlic",
      "1/2 cup ginger",
      "1/2 cup tomatoes",
      "1/2 cup coconut milk"
    ],
    instructions: "Marinate chicken in yogurt, cream, onions, garlic, ginger, tomatoes, and coconut milk. Simmer until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 29,
    name: "Chicken Cacciatore",
    category: "Chicken",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup olive oil",
      "1/2 cup onions",
      "1/2 cup garlic",
      "1/2 cup tomatoes",
      "1/2 cup wine",
      "1/2 cup chicken broth",
      "1/2 cup mushrooms"
    ],
    instructions: "Sauté chicken in olive oil, onions, garlic, tomatoes, wine, and chicken broth. Add mushrooms. Simmer until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },
  {
    id: 30,
    name: "Chicken Biryani",
    category: "Chicken",
    country: "India",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop",
    ingredients: [
      "1 kg chicken",
      "1/2 cup yogurt",
      "1/2 cup basmati rice",
      "1/2 cup onions",
      "1/2 cup garlic",
      "1/2 cup ginger",
      "1/2 cup tomatoes",
      "1/2 cup spices"
    ],
    instructions: "Marinate chicken in yogurt, basmati rice, onions, garlic, ginger, tomatoes, and spices. Cook until cooked.",
    youtube: "https://www.youtube.com/embed/1QnL1MSb3_s"
  },

  // Dessert Dishes
  {id:31, name:"Chocolate Lava Cake", category:"Dessert", country:"France", image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop", instructions:"Melt chocolate and butter. Mix with eggs and flour. Bake in ramekins until edges are set but center is gooey. Serve warm.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:32, name:"Tiramisu", category:"Dessert", country:"Italy", image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop", instructions:"Layer coffee-soaked ladyfingers with mascarpone cream. Dust with cocoa powder. Chill for 4 hours.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:33, name:"Crème Brûlée", category:"Dessert", country:"France", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Make custard with cream, eggs, and vanilla. Bake in water bath. Sprinkle with sugar and torch until caramelized.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:34, name:"Apple Pie", category:"Dessert", country:"USA", image:"https://images.unsplash.com/photo-1535920527002-bc0c7642251c?w=400&h=300&fit=crop", instructions:"Fill pie crust with spiced apples. Cover with top crust. Bake until golden brown.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:35, name:"Cheesecake", category:"Dessert", country:"Greece", image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop", instructions:"Mix cream cheese with sugar and eggs. Pour into graham cracker crust. Bake until set.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:36, name:"Baklava", category:"Dessert", country:"Turkey", image:"https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop", instructions:"Layer phyllo dough with nuts and honey. Cut into diamonds. Bake until golden.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:37, name:"Gulab Jamun", category:"Dessert", country:"India", image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop", instructions:"Make dough from milk powder and flour. Form balls and deep fry. Soak in sugar syrup.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:38, name:"Mochi", category:"Dessert", country:"Japan", image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop", instructions:"Make rice dough. Fill with sweet bean paste. Shape into balls.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:39, name:"Pavlova", category:"Dessert", country:"Australia", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Make meringue base. Top with whipped cream and fresh fruits.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:40, name:"Churros", category:"Dessert", country:"Spain", image:"https://images.unsplash.com/photo-1535920527002-bc0c7642251c?w=400&h=300&fit=crop", instructions:"Make choux pastry. Pipe into hot oil. Fry until golden. Roll in cinnamon sugar.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:41, name:"Cannoli", category:"Dessert", country:"Italy", image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop", instructions:"Make crispy shells. Fill with sweet ricotta cream. Garnish with chocolate chips.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:42, name:"Éclair", category:"Dessert", country:"France", image:"https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop", instructions:"Make choux pastry shells. Fill with pastry cream. Top with chocolate glaze.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:43, name:"Red Velvet Cake", category:"Dessert", country:"USA", image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop", instructions:"Mix cocoa with red food coloring. Add to cake batter. Frost with cream cheese icing.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:44, name:"Black Forest Cake", category:"Dessert", country:"Germany", image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop", instructions:"Layer chocolate cake with cherries and whipped cream. Cover with chocolate shavings.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:45, name:"Mango Sticky Rice", category:"Dessert", country:"Thailand", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Steam sticky rice with coconut milk. Serve with fresh mango and coconut sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Lamb Dishes
  {id:46, name:"Lamb Chops", category:"Lamb", country:"Australia", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Season lamb chops with herbs. Grill to medium-rare. Rest before serving.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:47, name:"Lamb Biryani", category:"Lamb", country:"India", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Layer spiced lamb with basmati rice. Add saffron and herbs. Steam until cooked.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:48, name:"Lamb Curry", category:"Lamb", country:"Pakistan", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Sauté lamb with onions and spices. Add tomatoes and simmer until tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:49, name:"Lamb Kebab", category:"Lamb", country:"Turkey", image:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop", instructions:"Marinate lamb in spices. Skewer and grill. Serve with flatbread.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:50, name:"Lamb Tagine", category:"Lamb", country:"Morocco", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Slow cook lamb with dried fruits and spices in a tagine pot.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:51, name:"Lamb Gyros", category:"Lamb", country:"Greece", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Season and roast lamb. Slice thinly. Serve in pita with tzatziki.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:52, name:"Lamb Rogan Josh", category:"Lamb", country:"India", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Cook lamb with Kashmiri spices and yogurt. Simmer until meat is tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:53, name:"Lamb Kofta", category:"Lamb", country:"Lebanon", image:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop", instructions:"Mix ground lamb with herbs and spices. Form into balls. Grill or bake.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:54, name:"Lamb Shank", category:"Lamb", country:"UK", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Braise lamb shank with vegetables and herbs until fork-tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:55, name:"Lamb Vindaloo", category:"Lamb", country:"India", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Marinate lamb in vinegar and spices. Cook with potatoes until tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:56, name:"Lamb Moussaka", category:"Lamb", country:"Greece", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Layer eggplant, lamb, and béchamel sauce. Bake until golden.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:57, name:"Lamb Kleftiko", category:"Lamb", country:"Greece", image:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop", instructions:"Wrap lamb with herbs in parchment. Slow roast until falling apart.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:58, name:"Lamb Souvlaki", category:"Lamb", country:"Greece", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Marinate lamb cubes. Skewer and grill. Serve with pita and vegetables.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:59, name:"Lamb Korma", category:"Lamb", country:"India", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Cook lamb in creamy sauce with nuts and mild spices.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:60, name:"Lamb Stew", category:"Lamb", country:"Ireland", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Simmer lamb with root vegetables and herbs until meat is tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Pasta Dishes
  {id:61, name:"Spaghetti Carbonara", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Cook pasta. Mix with eggs, cheese, and pancetta. Toss until creamy.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:62, name:"Fettuccine Alfredo", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Cook fettuccine. Toss with butter, cream, and parmesan cheese.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:63, name:"Penne Arrabbiata", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Sauté garlic and chili. Add tomatoes. Toss with penne pasta.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:64, name:"Lasagna", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Layer pasta sheets with meat sauce, ricotta, and mozzarella. Bake until bubbly.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:65, name:"Ravioli", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Fill pasta squares with cheese or meat. Seal edges. Cook in boiling water.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:66, name:"Spaghetti Bolognese", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Simmer ground meat with tomatoes and herbs. Serve over spaghetti.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:67, name:"Pasta Primavera", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Toss pasta with fresh spring vegetables and light cream sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:68, name:"Mac and Cheese", category:"Pasta", country:"USA", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Cook macaroni. Make cheese sauce. Combine and bake until golden.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:69, name:"Pasta Puttanesca", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Sauté garlic, olives, capers, and anchovies. Add tomatoes and toss with pasta.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:70, name:"Tortellini", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Fill pasta circles with meat or cheese. Fold and seal. Cook in broth.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:71, name:"Spaghetti Marinara", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Simmer tomatoes with garlic and herbs. Serve over spaghetti.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:72, name:"Pasta Carbonara", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Mix hot pasta with eggs, cheese, and pancetta. Toss until creamy.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:73, name:"Gnocchi", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Make potato dough. Form into small dumplings. Boil until they float.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:74, name:"Pasta Alla Norma", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Toss pasta with fried eggplant, tomatoes, and ricotta salata.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:75, name:"Pasta Alla Vodka", category:"Pasta", country:"Italy", image:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop", instructions:"Cook pasta with tomato cream sauce flavored with vodka.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Pork Dishes
  {id:76, name:"Pork Ribs", category:"Pork", country:"USA", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Season ribs with dry rub. Slow cook until tender. Glaze with BBQ sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:77, name:"Pork Dumplings", category:"Pork", country:"China", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Fill dumpling wrappers with pork and vegetables. Steam or pan-fry.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:78, name:"Pork Schnitzel", category:"Pork", country:"Germany", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Bread pork cutlets. Fry until golden and crispy.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:79, name:"Pork Adobo", category:"Pork", country:"Philippines", image:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop", instructions:"Marinate pork in soy sauce and vinegar. Simmer until tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:80, name:"Pork Chops", category:"Pork", country:"USA", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Season and grill pork chops. Cook to medium doneness.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:81, name:"Pork Belly", category:"Pork", country:"China", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Slow roast pork belly until crispy. Serve with rice.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:82, name:"Pork Tenderloin", category:"Pork", country:"USA", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Season and roast pork tenderloin. Rest before slicing.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:83, name:"Pork Carnitas", category:"Pork", country:"Mexico", image:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop", instructions:"Slow cook pork shoulder with citrus and spices. Shred and crisp.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:84, name:"Pork Loin", category:"Pork", country:"USA", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Roast pork loin with herbs. Cook to medium doneness.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:85, name:"Pork Shoulder", category:"Pork", country:"USA", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Slow cook pork shoulder until fork-tender. Pull apart for sandwiches.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:86, name:"Pork Sausage", category:"Pork", country:"Germany", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Grill or pan-fry pork sausages. Serve with mustard and sauerkraut.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:87, name:"Pork Roast", category:"Pork", country:"UK", image:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=300&fit=crop", instructions:"Roast pork with crackling. Serve with apple sauce and vegetables.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:88, name:"Pork Cutlet", category:"Pork", country:"Japan", image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", instructions:"Bread and fry pork cutlets. Serve with tonkatsu sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:89, name:"Pork Stir Fry", category:"Pork", country:"China", image:"https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=400&h=300&fit=crop", instructions:"Stir fry pork with vegetables and soy sauce. Serve over rice.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:90, name:"Pork Curry", category:"Pork", country:"India", image:"https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?w=400&h=300&fit=crop", instructions:"Cook pork with curry spices and coconut milk. Simmer until tender.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Seafood Dishes
  {id:91, name:"Grilled Salmon", category:"Seafood", country:"Japan", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Season salmon with herbs. Grill skin-side down until flaky. Serve with lemon.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:92, name:"Shrimp Scampi", category:"Seafood", country:"Italy", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Sauté shrimp with garlic and butter. Toss with pasta and white wine.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:93, name:"Fish and Chips", category:"Seafood", country:"UK", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Batter and fry fish fillets. Serve with crispy chips and tartar sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:94, name:"Lobster Thermidor", category:"Seafood", country:"France", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Cook lobster. Mix meat with cream sauce. Stuff back into shell and broil.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:95, name:"Crab Cakes", category:"Seafood", country:"USA", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Mix crab meat with breadcrumbs and seasonings. Form patties and pan-fry.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:96, name:"Mussels Marinara", category:"Seafood", country:"Italy", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Steam mussels in tomato sauce with garlic and herbs. Serve with bread.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:97, name:"Tuna Steak", category:"Seafood", country:"Japan", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Season tuna steaks. Sear quickly on high heat. Keep center rare.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:98, name:"Oysters Rockefeller", category:"Seafood", country:"USA", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Top oysters with spinach and cheese mixture. Broil until bubbly.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:99, name:"Clam Chowder", category:"Seafood", country:"USA", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Simmer clams with potatoes and cream. Thicken with flour. Serve hot.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:100, name:"Swordfish", category:"Seafood", country:"Greece", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Grill swordfish steaks with olive oil and herbs. Serve with lemon.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:101, name:"Sea Bass", category:"Seafood", country:"Spain", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Pan-sear sea bass fillets. Serve with vegetables and white wine sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:102, name:"Cod Fish", category:"Seafood", country:"Portugal", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Bake cod with herbs and lemon. Serve with potatoes and vegetables.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:103, name:"Mahi Mahi", category:"Seafood", country:"Hawaii", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Grill mahi mahi with tropical salsa. Serve with rice and vegetables.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:104, name:"Red Snapper", category:"Seafood", country:"Mexico", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", instructions:"Grill whole red snapper with lime and chili. Serve with rice and beans.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:105, name:"Halibut", category:"Seafood", country:"Alaska", image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", instructions:"Pan-sear halibut fillets. Serve with seasonal vegetables and sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Vegan Dishes
  {id:106, name:"Vegan Buddha Bowl", category:"Vegan", country:"India", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Arrange quinoa, roasted vegetables, and avocado in a bowl. Drizzle with tahini sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:107, name:"Vegan Pad Thai", category:"Vegan", country:"Thailand", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Stir fry rice noodles with tofu and vegetables. Toss with tamarind sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:108, name:"Vegan Curry", category:"Vegan", country:"India", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Simmer vegetables and chickpeas in coconut curry sauce. Serve with rice.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:109, name:"Vegan Tacos", category:"Vegan", country:"Mexico", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Fill tortillas with seasoned jackfruit or beans. Top with salsa and avocado.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:110, name:"Vegan Burger", category:"Vegan", country:"USA", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Make patties from beans, quinoa, or mushrooms. Grill and serve on buns.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:111, name:"Vegan Stir Fry", category:"Vegan", country:"China", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Stir fry tofu and vegetables with soy sauce. Serve over rice or noodles.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:112, name:"Vegan Pizza", category:"Vegan", country:"Italy", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Top pizza dough with tomato sauce, vegetables, and vegan cheese. Bake until crispy.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:113, name:"Vegan Sushi", category:"Vegan", country:"Japan", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Roll sushi with avocado, cucumber, and other vegetables. Serve with soy sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:114, name:"Vegan Pasta", category:"Vegan", country:"Italy", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Toss pasta with roasted vegetables and olive oil. Add nutritional yeast for cheese flavor.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:115, name:"Vegan Soup", category:"Vegan", country:"France", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Simmer vegetables in vegetable broth. Add herbs and seasonings. Serve hot.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:116, name:"Vegan Salad", category:"Vegan", country:"Greece", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Mix fresh vegetables with olive oil and lemon juice. Add nuts and seeds.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:117, name:"Vegan Stew", category:"Vegan", country:"Ethiopia", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Simmer lentils and vegetables with Ethiopian spices. Serve with injera bread.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:118, name:"Vegan Casserole", category:"Vegan", country:"USA", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Layer vegetables, grains, and vegan cheese. Bake until bubbly and golden.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:119, name:"Vegan Risotto", category:"Vegan", country:"Italy", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Cook arborio rice with vegetable broth and mushrooms. Stir in nutritional yeast.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:120, name:"Vegan Lasagna", category:"Vegan", country:"Italy", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Layer pasta with cashew ricotta and vegetables. Bake until golden and bubbly.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Vegetarian Dishes
  {id:121, name:"Vegetable Stir Fry", category:"Vegetarian", country:"China", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Stir fry mixed vegetables with soy sauce and garlic. Serve over rice.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:122, name:"Vegetable Curry", category:"Vegetarian", country:"India", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Simmer vegetables in spiced coconut milk. Serve with rice and naan.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:123, name:"Vegetable Lasagna", category:"Vegetarian", country:"Italy", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Layer pasta with roasted vegetables and cheese. Bake until golden.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:124, name:"Vegetable Pizza", category:"Vegetarian", country:"Italy", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Top pizza with fresh vegetables and cheese. Bake until crispy.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:125, name:"Vegetable Soup", category:"Vegetarian", country:"France", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Simmer seasonal vegetables in vegetable broth. Add herbs and seasonings.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:126, name:"Vegetable Risotto", category:"Vegetarian", country:"Italy", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Cook arborio rice with vegetable broth and mushrooms. Stir in parmesan.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:127, name:"Vegetable Pasta", category:"Vegetarian", country:"Italy", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Toss pasta with roasted vegetables and olive oil. Add fresh herbs.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:128, name:"Vegetable Burger", category:"Vegetarian", country:"USA", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Make patties from beans, grains, and vegetables. Grill and serve on buns.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:129, name:"Vegetable Tacos", category:"Vegetarian", country:"Mexico", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Fill tortillas with grilled vegetables and beans. Top with salsa and cheese.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:130, name:"Vegetable Casserole", category:"Vegetarian", country:"USA", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Layer vegetables, grains, and cheese. Bake until bubbly and golden.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:131, name:"Vegetable Stew", category:"Vegetarian", country:"Ethiopia", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Simmer vegetables and lentils with Ethiopian spices. Serve with injera.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:132, name:"Vegetable Sushi", category:"Vegetarian", country:"Japan", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Roll sushi with avocado, cucumber, and other vegetables. Serve with soy sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:133, name:"Vegetable Dumplings", category:"Vegetarian", country:"China", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Fill dumpling wrappers with vegetables and tofu. Steam or pan-fry.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:134, name:"Vegetable Kebab", category:"Vegetarian", country:"Turkey", image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", instructions:"Skewer vegetables and grill. Serve with flatbread and yogurt sauce.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},
  {id:135, name:"Vegetable Biryani", category:"Vegetarian", country:"India", image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", instructions:"Layer spiced vegetables with basmati rice. Add saffron and herbs. Steam.", youtube:"https://www.youtube.com/embed/1QnL1MSb3_s"},

  // Breakfast Dishes
  {id:136, name:"Blueberry Pancakes", category:"Breakfast", country:"USA"},
  {id:137, name:"Eggs Benedict", category:"Breakfast", country:"UK"},
  {id:138, name:"French Toast", category:"Breakfast", country:"France"},
  {id:139, name:"Omelette", category:"Breakfast", country:"France"},
  {id:140, name:"Waffles", category:"Breakfast", country:"Belgium"},
  {id:141, name:"Scrambled Eggs", category:"Breakfast", country:"USA"},
  {id:142, name:"Breakfast Burrito", category:"Breakfast", country:"Mexico"},
  {id:143, name:"Full English Breakfast", category:"Breakfast", country:"UK"},
  {id:144, name:"Croissant", category:"Breakfast", country:"France"},
  {id:145, name:"Bagel", category:"Breakfast", country:"USA"},
  {id:146, name:"Oatmeal", category:"Breakfast", country:"Scotland"},
  {id:147, name:"Granola", category:"Breakfast", country:"USA"},
  {id:148, name:"Smoothie Bowl", category:"Breakfast", country:"Hawaii"},
  {id:149, name:"Breakfast Sandwich", category:"Breakfast", country:"USA"},
  {id:150, name:"Breakfast Tacos", category:"Breakfast", country:"Mexico"},

  // Goat Dishes
  {id:151, name:"Goat Curry", category:"Goat", country:"Jamaica"},
  {id:152, name:"Goat Biryani", category:"Goat", country:"India"},
  {id:153, name:"Goat Stew", category:"Goat", country:"Morocco"},
  {id:154, name:"Goat Kebab", category:"Goat", country:"Turkey"},
  {id:155, name:"Goat Tagine", category:"Goat", country:"Morocco"},
  {id:156, name:"Goat Curry", category:"Goat", country:"India"},
  {id:157, name:"Goat Roast", category:"Goat", country:"Greece"},
  {id:158, name:"Goat Chops", category:"Goat", country:"Australia"},
  {id:159, name:"Goat Stir Fry", category:"Goat", country:"China"},
  {id:160, name:"Goat Soup", category:"Goat", country:"Ethiopia"},
  {id:161, name:"Goat Casserole", category:"Goat", country:"France"},
  {id:162, name:"Goat Pasta", category:"Goat", country:"Italy"},
  {id:163, name:"Goat Pizza", category:"Goat", country:"Italy"},
  {id:164, name:"Goat Burger", category:"Goat", country:"USA"},
  {id:165, name:"Goat Tacos", category:"Goat", country:"Mexico"},

  // Soup Dishes
  {id:166, name:"Tomato Basil Soup", category:"Soup", country:"Italy"},
  {id:167, name:"French Onion Soup", category:"Soup", country:"France"},
  {id:168, name:"Mushroom Soup", category:"Soup", country:"France"},
  {id:169, name:"Lentil Soup", category:"Soup", country:"India"},
  {id:170, name:"Minestrone Soup", category:"Soup", country:"Italy"},
  {id:171, name:"Chicken Noodle Soup", category:"Soup", country:"USA"},
  {id:172, name:"Beef Noodle Soup", category:"Soup", country:"China"},
  {id:173, name:"Vegetable Soup", category:"Soup", country:"France"},
  {id:174, name:"Seafood Soup", category:"Soup", country:"Spain"},
  {id:175, name:"Pumpkin Soup", category:"Soup", country:"USA"},
  {id:176, name:"Broccoli Soup", category:"Soup", country:"USA"},
  {id:177, name:"Carrot Soup", category:"Soup", country:"France"},
  {id:178, name:"Potato Soup", category:"Soup", country:"Ireland"},
  {id:179, name:"Corn Chowder", category:"Soup", country:"USA"},
  {id:180, name:"Gazpacho", category:"Soup", country:"Spain"},

  // Salad Dishes
  {id:181, name:"Caesar Salad", category:"Salad", country:"Mexico"},
  {id:182, name:"Greek Salad", category:"Salad", country:"Greece"},
  {id:183, name:"Cobb Salad", category:"Salad", country:"USA"},
  {id:184, name:"Nicoise Salad", category:"Salad", country:"France"},
  {id:185, name:"Waldorf Salad", category:"Salad", country:"USA"},
  {id:186, name:"Caprese Salad", category:"Salad", country:"Italy"},
  {id:187, name:"Garden Salad", category:"Salad", country:"USA"},
  {id:188, name:"Spinach Salad", category:"Salad", country:"USA"},
  {id:189, name:"Arugula Salad", category:"Salad", country:"Italy"},
  {id:190, name:"Kale Salad", category:"Salad", country:"USA"},
  {id:191, name:"Quinoa Salad", category:"Salad", country:"Peru"},
  {id:192, name:"Tabbouleh", category:"Salad", country:"Lebanon"},
  {id:193, name:"Coleslaw", category:"Salad", country:"USA"},
  {id:194, name:"Potato Salad", category:"Salad", country:"Germany"},
  {id:195, name:"Fruit Salad", category:"Salad", country:"USA"},

  // Bread Dishes
  {id:196, name:"Sourdough Bread", category:"Bread", country:"France"},
  {id:197, name:"Whole Wheat Bread", category:"Bread", country:"Germany"},
  {id:198, name:"Rye Bread", category:"Bread", country:"Russia"},
  {id:199, name:"Baguette", category:"Bread", country:"France"},
  {id:200, name:"Challah Bread", category:"Bread", country:"Israel"},
  {id:201, name:"Focaccia", category:"Bread", country:"Italy"},
  {id:202, name:"Ciabatta", category:"Bread", country:"Italy"},
  {id:203, name:"Pita Bread", category:"Bread", country:"Greece"},
  {id:204, name:"Naan Bread", category:"Bread", country:"India"},
  {id:205, name:"Croissant", category:"Bread", country:"France"},
  {id:206, name:"Brioche", category:"Bread", country:"France"},
  {id:207, name:"Pretzel", category:"Bread", country:"Germany"},
  {id:208, name:"Bagel", category:"Bread", country:"USA"},
  {id:209, name:"English Muffin", category:"Bread", country:"UK"},
  {id:210, name:"Cornbread", category:"Bread", country:"USA"},

  // Pizza Dishes
  {id:211, name:"Margherita Pizza", category:"Pizza", country:"Italy"},
  {id:212, name:"Pepperoni Pizza", category:"Pizza", country:"USA"},
  {id:213, name:"Hawaiian Pizza", category:"Pizza", country:"Canada"},
  {id:214, name:"BBQ Chicken Pizza", category:"Pizza", country:"USA"},
  {id:215, name:"Supreme Pizza", category:"Pizza", country:"USA"},
  {id:216, name:"Vegetarian Pizza", category:"Pizza", country:"Italy"},
  {id:217, name:"Seafood Pizza", category:"Pizza", country:"Italy"},
  {id:218, name:"Buffalo Chicken Pizza", category:"Pizza", country:"USA"},
  {id:219, name:"Meat Lovers Pizza", category:"Pizza", country:"USA"},
  {id:220, name:"Four Cheese Pizza", category:"Pizza", country:"Italy"},
  {id:221, name:"Pesto Pizza", category:"Pizza", country:"Italy"},
  {id:222, name:"White Pizza", category:"Pizza", country:"Italy"},
  {id:223, name:"Deep Dish Pizza", category:"Pizza", country:"USA"},
  {id:224, name:"Thin Crust Pizza", category:"Pizza", country:"Italy"},
  {id:225, name:"Stuffed Crust Pizza", category:"Pizza", country:"USA"},

  // Burger Dishes
  {id:226, name:"Classic Burger", category:"Burger", country:"USA"},
  {id:227, name:"Veggie Burger", category:"Burger", country:"UK"},
  {id:228, name:"Turkey Burger", category:"Burger", country:"USA"},
  {id:229, name:"Salmon Burger", category:"Burger", country:"Norway"},
  {id:230, name:"Chicken Burger", category:"Burger", country:"USA"},
  {id:231, name:"Bacon Burger", category:"Burger", country:"USA"},
  {id:232, name:"Cheese Burger", category:"Burger", country:"USA"},
  {id:233, name:"Mushroom Burger", category:"Burger", country:"USA"},
  {id:234, name:"BBQ Burger", category:"Burger", country:"USA"},
  {id:235, name:"Jalapeño Burger", category:"Burger", country:"USA"},
  {id:236, name:"Avocado Burger", category:"Burger", country:"USA"},
  {id:237, name:"Blue Cheese Burger", category:"Burger", country:"USA"},
  {id:238, name:"Onion Ring Burger", category:"Burger", country:"USA"},
  {id:239, name:"Double Burger", category:"Burger", country:"USA"},
  {id:240, name:"Slider Burgers", category:"Burger", country:"USA"},

  // Sushi Dishes
  {id:241, name:"California Roll", category:"Sushi", country:"Japan"},
  {id:242, name:"Dragon Roll", category:"Sushi", country:"Japan"},
  {id:243, name:"Spicy Tuna Roll", category:"Sushi", country:"Japan"},
  {id:244, name:"Rainbow Roll", category:"Sushi", country:"Japan"},
  {id:245, name:"Philadelphia Roll", category:"Sushi", country:"Japan"},
  {id:246, name:"Salmon Nigiri", category:"Sushi", country:"Japan"},
  {id:247, name:"Tuna Nigiri", category:"Sushi", country:"Japan"},
  {id:248, name:"Eel Nigiri", category:"Sushi", country:"Japan"},
  {id:249, name:"Shrimp Nigiri", category:"Sushi", country:"Japan"},
  {id:250, name:"Cucumber Roll", category:"Sushi", country:"Japan"},
  {id:251, name:"Avocado Roll", category:"Sushi", country:"Japan"},
  {id:252, name:"Spider Roll", category:"Sushi", country:"Japan"},
  {id:253, name:"Tiger Roll", category:"Sushi", country:"Japan"},
  {id:254, name:"Volcano Roll", category:"Sushi", country:"Japan"},
  {id:255, name:"Tempura Roll", category:"Sushi", country:"Japan"},

  // Curry Dishes
  {id:256, name:"Chicken Curry", category:"Curry", country:"India"},
  {id:257, name:"Lamb Curry", category:"Curry", country:"Pakistan"},
  {id:258, name:"Fish Curry", category:"Curry", country:"Sri Lanka"},
  {id:259, name:"Paneer Curry", category:"Curry", country:"India"},
  {id:260, name:"Beef Curry", category:"Curry", country:"India"},
  {id:261, name:"Goat Curry", category:"Curry", country:"Jamaica"},
  {id:262, name:"Pork Curry", category:"Curry", country:"India"},
  {id:263, name:"Seafood Curry", category:"Curry", country:"Thailand"},
  {id:264, name:"Vegetable Curry", category:"Curry", country:"India"},
  {id:265, name:"Mushroom Curry", category:"Curry", country:"India"},
  {id:266, name:"Potato Curry", category:"Curry", country:"India"},
  {id:267, name:"Lentil Curry", category:"Curry", country:"India"},
  {id:268, name:"Chickpea Curry", category:"Curry", country:"India"},
  {id:269, name:"Spinach Curry", category:"Curry", country:"India"},
  {id:270, name:"Eggplant Curry", category:"Curry", country:"India"},

  // Stew Dishes
  {id:271, name:"Beef Stew", category:"Stew", country:"Ireland"},
  {id:272, name:"Chicken Stew", category:"Stew", country:"Morocco"},
  {id:273, name:"Vegetable Stew", category:"Stew", country:"Ethiopia"},
  {id:274, name:"Seafood Stew", category:"Stew", country:"Spain"},
  {id:275, name:"Lamb Stew", category:"Stew", country:"Ireland"},
  {id:276, name:"Goat Stew", category:"Stew", country:"Morocco"},
  {id:277, name:"Pork Stew", category:"Stew", country:"Germany"},
  {id:278, name:"Mushroom Stew", category:"Stew", country:"France"},
  {id:279, name:"Potato Stew", category:"Stew", country:"Ireland"},
  {id:280, name:"Lentil Stew", category:"Stew", country:"India"},
  {id:281, name:"Bean Stew", category:"Stew", country:"Brazil"},
  {id:282, name:"Tomato Stew", category:"Stew", country:"Italy"},
  {id:283, name:"Onion Stew", category:"Stew", country:"France"},
  {id:284, name:"Carrot Stew", category:"Stew", country:"France"},
  {id:285, name:"Pea Stew", category:"Stew", country:"UK"},

  // Casserole Dishes
  {id:286, name:"Tuna Casserole", category:"Casserole", country:"USA"},
  {id:287, name:"Mac and Cheese", category:"Casserole", country:"USA"},
  {id:288, name:"Shepherd's Pie", category:"Casserole", country:"UK"},
  {id:289, name:"Tuna Noodle Casserole", category:"Casserole", country:"USA"},
  {id:290, name:"Chicken Casserole", category:"Casserole", country:"USA"},
  {id:291, name:"Beef Casserole", category:"Casserole", country:"USA"},
  {id:292, name:"Vegetable Casserole", category:"Casserole", country:"USA"},
  {id:293, name:"Potato Casserole", category:"Casserole", country:"USA"},
  {id:294, name:"Rice Casserole", category:"Casserole", country:"USA"},
  {id:295, name:"Pasta Casserole", category:"Casserole", country:"USA"},
  {id:296, name:"Mushroom Casserole", category:"Casserole", country:"USA"},
  {id:297, name:"Spinach Casserole", category:"Casserole", country:"USA"},
  {id:298, name:"Broccoli Casserole", category:"Casserole", country:"USA"},
  {id:299, name:"Corn Casserole", category:"Casserole", country:"USA"},
  {id:300, name:"Green Bean Casserole", category:"Casserole", country:"USA"},

  // Side Dishes
  {id:301, name:"Mashed Potatoes", category:"Side", country:"USA"},
  {id:302, name:"French Fries", category:"Side", country:"Belgium"},
  {id:303, name:"Onion Rings", category:"Side", country:"USA"},
  {id:304, name:"Coleslaw", category:"Side", country:"USA"},
  {id:305, name:"Potato Salad", category:"Side", country:"Germany"},
  {id:306, name:"Rice Pilaf", category:"Side", country:"Turkey"},
  {id:307, name:"Quinoa", category:"Side", country:"Peru"},
  {id:308, name:"Roasted Vegetables", category:"Side", country:"France"},
  {id:309, name:"Steamed Broccoli", category:"Side", country:"USA"},
  {id:310, name:"Grilled Asparagus", category:"Side", country:"France"},
  {id:311, name:"Baked Beans", category:"Side", country:"USA"},
  {id:312, name:"Corn on the Cob", category:"Side", country:"USA"},
  {id:313, name:"Dinner Rolls", category:"Side", country:"USA"},
  {id:314, name:"Garlic Bread", category:"Side", country:"Italy"},
  {id:315, name:"Stuffing", category:"Side", country:"USA"},

  // Starter Dishes
  {id:316, name:"Bruschetta", category:"Starter", country:"Italy"},
  {id:317, name:"Spring Rolls", category:"Starter", country:"China"},
  {id:318, name:"Dumplings", category:"Starter", country:"China"},
  {id:319, name:"Nachos", category:"Starter", country:"Mexico"},
  {id:320, name:"Wings", category:"Starter", country:"USA"},
  {id:321, name:"Mozzarella Sticks", category:"Starter", country:"USA"},
  {id:322, name:"Onion Bhaji", category:"Starter", country:"India"},
  {id:323, name:"Samosa", category:"Starter", country:"India"},
  {id:324, name:"Pakora", category:"Starter", country:"India"},
  {id:325, name:"Falafel", category:"Starter", country:"Lebanon"},
  {id:326, name:"Hummus", category:"Starter", country:"Lebanon"},
  {id:327, name:"Baba Ganoush", category:"Starter", country:"Lebanon"},
  {id:328, name:"Tzatziki", category:"Starter", country:"Greece"},
  {id:329, name:"Guacamole", category:"Starter", country:"Mexico"},
  {id:330, name:"Salsa", category:"Starter", country:"Mexico"},

  // Miscellaneous Dishes
  {id:331, name:"Fried Rice", category:"Miscellaneous", country:"China"},
  {id:332, name:"Risotto", category:"Miscellaneous", country:"Italy"},
  {id:333, name:"Paella", category:"Miscellaneous", country:"Spain"},
  {id:334, name:"Jambalaya", category:"Miscellaneous", country:"USA"},
  {id:335, name:"Gumbo", category:"Miscellaneous", country:"USA"},
  {id:336, name:"Ratatouille", category:"Miscellaneous", country:"France"},
  {id:337, name:"Moussaka", category:"Miscellaneous", country:"Greece"},
  {id:338, name:"Kebab", category:"Miscellaneous", country:"Turkey"},
  {id:339, name:"Tagine", category:"Miscellaneous", country:"Morocco"},
  {id:340, name:"Biryani", category:"Miscellaneous", country:"India"},
  {id:341, name:"Pilaf", category:"Miscellaneous", country:"Turkey"},
  {id:342, name:"Couscous", category:"Miscellaneous", country:"Morocco"},
  {id:343, name:"Polenta", category:"Miscellaneous", country:"Italy"},
  {id:344, name:"Grits", category:"Miscellaneous", country:"USA"},
  {id:345, name:"Haggis", category:"Miscellaneous", country:"Scotland"},
];

const RecipesContext = createContext();
export function RecipesProvider({ children }){
  const [recipes] = useState(sample);
  const [query,setQuery]=useState("");
  const filtered = recipes.filter(r=>r.name.toLowerCase().includes(query.toLowerCase()));
  const categories=[...new Set(recipes.map(r=>r.category))];
  const countries=[...new Set(recipes.map(r=>r.country))];

  return(
    <RecipesContext.Provider value={{recipes:filtered,allRecipes:recipes,categories,countries,setQuery}}>
      {children}
    </RecipesContext.Provider>
  );
}
export const useRecipes = () => useContext(RecipesContext);
