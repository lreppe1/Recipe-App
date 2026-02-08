import { useMemo, useState } from "react";
import { recipes } from "../data/recipes.js";
import { matchesRecipe } from "../utils/search.js";
import SearchBar from "../components/SearchBar.jsx";
import RecipeCard from "../components/RecipeCard.jsx";

export default function RecipesList() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => recipes.filter((r) => matchesRecipe(r, query)),
    [query]
  );

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginTop: 0 }}>Leah's Recipes</h1>
      <SearchBar value={query} onChange={setQuery} />

      <div style={{ opacity: 0.7, marginBottom: 12, fontSize: 14 }}>
        Showing {filtered.length} of {recipes.length}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 14,
        }}
      >
        {filtered.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </div>
  );
}
