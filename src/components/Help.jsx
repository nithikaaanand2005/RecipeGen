import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';

const faqs = [
  {
    question: 'What is RecipeRadar?',
    answer: 'RecipeRadar is a web app that helps you discover, search, and save delicious recipes from around the world. You can explore by category, area, or search for your favorite dishes.'
  },
  {
    question: 'How do I search for recipes?',
    answer: 'Use the search bar on the home page to find recipes by name or ingredient. The search works in real-time as you type.'
  },
  {
    question: 'How do I save my favorite recipes?',
    answer: 'Click the heart icon on any recipe card to add it to your favorites. Your favorites are saved locally and will appear in the Favorites section.'
  },
  {
    question: 'How do I browse recipes by category?',
    answer: 'Use the Categories section on the home page to explore recipes by type such as Beef, Chicken, Dessert, Pasta, Seafood, and more.'
  },
  {
    question: 'How do I browse recipes by country/area?',
    answer: 'Use the Countries section on the home page to explore recipes from different regions like Italian, Mexican, Indian, Chinese, and many more.'
  },
  {
    question: 'How do I get new popular recipes?',
    answer: 'Click the animated chef mascot in the Popular Recipes section to fetch a new set of trending dishes from different categories.'
  },
  {
    question: 'How do I view recipe details?',
    answer: 'Click on any recipe card to view detailed information including ingredients, cooking instructions, and cooking videos.'
  },
  {
    question: 'How do I remove a recipe from my favorites?',
    answer: 'Click the heart icon again on any favorited recipe to remove it from your favorites list.'
  },
  {
    question: 'How do I create an account?',
    answer: 'Click "Register" to create an account using your email and password, or use the "Continue with Google" option for quick signup.'
  },
  {
    question: 'How do I log in to my account?',
    answer: 'Use the login page to sign in with your email and password, or click "Continue with Google" if you registered with Google.'
  },
  {
    question: 'Can I use RecipeRadar without an account?',
    answer: 'Yes! You can browse and search recipes without creating an account. However, you need an account to save favorites.'
  },
  {
    question: 'How do I navigate the website?',
    answer: 'Use the navigation bar at the top to access different sections: Home, Categories, Areas, Favorites, and Help.'
  },
  {
    question: 'Are there cooking videos available?',
    answer: 'Yes! Many recipes include YouTube cooking videos that show you how to prepare the dish step by step.'
  },
  {
    question: 'How do I find recipes with videos?',
    answer: 'When you click on a recipe, if a video is available, it will be displayed in the recipe details page.'
  },
  {
    question: 'Can I use RecipeRadar on my phone?',
    answer: 'Yes, RecipeRadar is fully responsive and works great on mobile devices, tablets, and desktop computers.'
  },
  {
    question: 'What if I can\'t find a specific recipe?',
    answer: 'Try different keywords in the search bar or browse through categories and areas. You can also try searching for ingredients instead of dish names.'
  },
  {
    question: 'How do I access the Help section?',
    answer: 'Click on "Help" in the navigation bar to access this FAQ section and get answers to common questions.'
  },
  {
    question: 'Is RecipeRadar free to use?',
    answer: 'Absolutely! RecipeRadar is completely free for all users with no hidden costs or premium features.'
  }
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className={`faq-item${isOpen ? ' open' : ''}`}>
      <motion.button
        onClick={onClick}
        className="faq-question"
        whileHover={{ backgroundColor: '#fff3e0' }}
        whileTap={{ scale: 0.98 }}
        animate={{ color: isOpen ? '#e64a19' : '#ff7043' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {question}
        <motion.span
          className="faq-arrow"
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          ▶
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="faq-answer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Help() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <Navbar />
      <div className="help-page">
        <motion.h2 style={{ textAlign: 'center', marginBottom: 32, fontWeight: 800, fontSize: '2.3rem', color: '#ff7043', letterSpacing: 1 }}>
          <motion.span animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 2, repeatType: 'loop' }}>
            Frequently Asked Questions
          </motion.span>
        </motion.h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </>
  );
} 