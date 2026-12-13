import type { Recipe } from "../app/recipe-store";
import { cardTints } from "../lib/theme";
import { RecipeCard } from "./recipe-card";
import { SaveButton } from "./save-button";

// A recipe card showing who made it, with a Save toggle. Used by Discover
// and Saved Recipes (your own recipes are edited from the home screen).
// Tapping it opens the recipe on its own page.
export function SharedRecipeCard({
  recipe,
  onSavedChange,
  tinted = false,
}: {
  recipe: Recipe;
  onSavedChange: (saved: boolean) => void;
  // Give the card its own soft colour (picked from the recipe's id).
  tinted?: boolean;
}) {
  return (
    <RecipeCard
      recipe={recipe}
      tint={tinted ? cardTints[recipe.id % cardTints.length] : undefined}
      byline={`by ${recipe.isMine ? "you" : (recipe.authorName ?? "unknown cook")}`}
      actions={<SaveButton recipeId={recipe.id} saved={recipe.isSaved} onChange={onSavedChange} />}
    />
  );
}
