import { useEffect, useState } from 'react';
import AreaCard from './AreaCard/AreaCard';
import './CategoryList.css';
import Navbar from './Navbar';
import SearchBar from './SearchBar';

export default function AreaList() {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
      .then(res => res.json())
      .then(data => setAreas(data.meals || []))
      .finally(() => setLoading(false));
  }, []);

  const filteredAreas = query.trim()
    ? areas.filter(area => area.strArea.toLowerCase().includes(query.trim().toLowerCase()))
    : areas;

  if (loading) return <div className="category-list-loading">Loading...</div>;

  return (
    <>
      <Navbar />
      <SearchBar onChange={setQuery} />
      <main className="category-list-gradient-bg">
        <div className="category-list-container">
          <h1 className="category-list-title">Countries</h1>
          <ul className="category-list-grid">
            {filteredAreas.map((area) => (
              <AreaCard key={area.strArea} strArea={area.strArea} />
            ))}
          </ul>
        </div>
      </main>
    </>
  );
} 