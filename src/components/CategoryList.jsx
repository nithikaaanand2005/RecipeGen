import { useEffect, useState } from 'react';
import CategoryCard from './CategoryCard';
import './CategoryList.css';
import Navbar from './Navbar';
import SearchBar from './SearchBar';

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchCategories() {
      setLoading(true);
      try {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
        const data = await res.json();
        setCategories(data.categories || []);
      } catch (e) {
        setCategories([]);
      }
      setLoading(false);
    }
    fetchCategories();
  }, []);

  const filteredCategories = query.trim()
    ? categories.filter(cat => cat.strCategory.toLowerCase().includes(query.trim().toLowerCase()))
    : categories;

  if (loading) return <div className="category-list-loading">Loading...</div>;

  return (
    <>
      <Navbar />
      <SearchBar onChange={setQuery} />
      <main className="category-list-gradient-bg">
        <div className="category-list-container">
          <h1 className="category-list-title">categories</h1>
          <ul className="category-list-grid">
            {filteredCategories.map((cat) => (
              <CategoryCard
                key={cat.idCategory}
                strCategory={cat.strCategory}
                strCategoryThumb={cat.strCategoryThumb}
              />
            ))}
          </ul>
        </div>
      </main>
    </>
  );
} 