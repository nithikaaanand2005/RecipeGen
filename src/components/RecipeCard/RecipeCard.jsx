import { Link } from 'react-router-dom';
import './RecipeCard.css';

export default function RecipeCard (props) {
  // Use new fields if available, fallback to old, and fallback to placeholder
  const title = props.name || props.strMeal;
  const img = props.image || props.strMealThumb || "https://via.placeholder.com/250x200?text=No+Image";
  const id = props.id || props.idMeal;
  return (
    <li className='recipe-card'>
      <Link to={`/recipe/${id}`}>
        <h1>{title}</h1>
        <img src={img} alt={title} />
      </Link>
    </li>
  );
}
