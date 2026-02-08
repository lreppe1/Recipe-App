import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <Link
      to={`/recipes/${recipe.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
        border: "1px solid #eee",
        borderRadius: 14,
        overflow: "hidden",
        display: "block",
        background: "white",
      }}
    >
      <div style={{ height: 180, overflow: "hidden" }}>
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          loading="lazy"
        />
      </div>

      <div style={{ padding: 12 }}>
        <div style={{ fontWeight: 800, marginBottom: 6, wordWrap: "break-word", overflowWrap: "break-word" }}>
          {recipe.title}
        </div>

        <div style={{ opacity: 0.75, fontSize: 13, wordWrap: "break-word", overflowWrap: "break-word" }}>
          {recipe.timeMinutes} min • Serves {recipe.servings}
        </div>

        <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {recipe.tags?.slice(0, 3).map((t) => (
            <span
              key={t}
              style={{
                fontSize: 12,
                padding: "4px 8px",
                borderRadius: 999,
                background: "#f4f4f4",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
