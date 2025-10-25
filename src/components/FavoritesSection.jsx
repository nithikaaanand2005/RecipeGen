import { useFavs } from "../context/FavoritesContext";
import { useRecipes } from "../context/RecipesContext";

export default function FavoritesSection({ title, filter }){
  const { favs } = useFavs();
  const { allRecipes } = useRecipes();
  const list=allRecipes.filter(r=>favs.includes(r.id)).filter(filter);

  return (
    <section style={{marginTop:"2rem"}}>
      <h2>{title}</h2>
      {list.length
        ? <ul>{list.map(r=><li key={r.id}>{r.name}</li>)}</ul>
        : <p>No favourites yet.</p>}
    </section>
  );
}
