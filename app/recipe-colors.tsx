import { recipePalette } from "../lib/theme";

// A palette of visually distinct colors. Recipes are assigned colors in the
// order their ids appear in a given recipeIds list (the order recipes
// were selected when compiling), so the same recipe keeps the same color
// between the Compiled preview and the saved Plan screen — both pass the
// same recipeIds order.
// The colours themselves live in lib/theme.ts.
export const RECIPE_COLOR_PALETTE = recipePalette;

export function getRecipeColor(recipeId: number, recipeIds: number[]): string {
  const index = recipeIds.indexOf(recipeId);
  const safeIndex = index === -1 ? 0 : index;
  return RECIPE_COLOR_PALETTE[safeIndex % RECIPE_COLOR_PALETTE.length];
}
