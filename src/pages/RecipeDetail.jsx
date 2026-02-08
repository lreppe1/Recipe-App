import { Link, useParams } from "react-router-dom";
import { recipes } from "../data/recipes";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
        <p>Recipe not found.</p>
        <Link to="/recipes">← Back to recipes</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <Link to="/recipes" style={{ display: "inline-block", marginBottom: 12 }}>
        ← Back
      </Link>

      <h1 style={{ marginTop: 0, wordWrap: "break-word", overflowWrap: "break-word" }}>{recipe.title}</h1>

      <div style={{ opacity: 0.8, marginBottom: 14, wordWrap: "break-word", overflowWrap: "break-word" }}>
        {recipe.timeMinutes} min • Serves {recipe.servings}
      </div>

      <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ width: "100%", height: 360, objectFit: "cover" }}
        />
      </div>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((i) => (
          <li key={i} style={{ wordWrap: "break-word", overflowWrap: "break-word" }}>{i}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol>
        {recipe.steps.map((s, idx) => (
          <li key={idx} style={{ marginBottom: 8, wordWrap: "break-word", overflowWrap: "break-word" }}>
            {s}
          </li>
        ))}
      </ol>

      <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {recipe.tags?.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 12,
              padding: "4px 10px",
              borderRadius: 999,
              background: "#f4f4f4",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

