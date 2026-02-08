export function matchesRecipe(recipe, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const haystack = [
    recipe.title,
    ...(recipe.tags || []),
    ...(recipe.ingredients || []),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}
