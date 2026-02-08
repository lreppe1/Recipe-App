export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search recipes (e.g., chicken, vegan, garlic)…"
        style={{
          flex: "1 1 100%",
          minWidth: 0,
          padding: "10px 12px",
          borderRadius: 10,
          border: "1px solid #ddd",
          outline: "none",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}
