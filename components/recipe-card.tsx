import { useRouter } from "expo-router";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { Recipe } from "../app/recipe-store";
import { ingredientPreview, recipeSummary } from "../lib/recipe-stats";
import { colors, radius } from "../lib/theme";
import { Tap } from "./button";
import { RecipeImage } from "./recipe-image";

// A compact recipe card: picture, title, a one-line summary, a peek at the
// ingredients, and a chip or two. Tapping it opens the full recipe page.
// `byline` shows under the title (e.g. who made it); `actions` sit at the
// bottom right (Save, Edit, Delete…).
export function RecipeCard({
  recipe,
  byline,
  actions,
  tint,
}: {
  recipe: Recipe;
  byline?: string;
  actions?: ReactNode;
  // Background colour for this card (defaults to the plain card colour).
  tint?: string;
}) {
  const router = useRouter();
  const preview = ingredientPreview(recipe);
  return (
    <Tap
      style={[styles.card, tint ? { backgroundColor: tint } : null]}
      onPress={() => router.push(`/recipe?id=${recipe.id}`)}
      // No "button" role: on the web that makes a <button>, and the buttons
      // in `actions` can't be nested inside one.
      accessibilityHint="Opens the full recipe"
    >
      {recipe.imageUrl ? <RecipeImage imageUrl={recipe.imageUrl} style={styles.photo} /> : null}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.name}
        </Text>
        {byline ? (
          <Text style={styles.byline} numberOfLines={1}>
            {byline}
          </Text>
        ) : null}
        <Text style={styles.summary} numberOfLines={1}>
          {recipeSummary(recipe)}
        </Text>
        {preview ? (
          <Text style={styles.preview} numberOfLines={recipe.imageUrl ? 2 : 4}>
            {preview}
          </Text>
        ) : null}
      </View>
      <View style={styles.bottom}>
        <Text style={[styles.chip, recipe.isPublic ? styles.chipPublic : styles.chipPrivate]}>
          {recipe.isPublic ? "Published" : "Private"}
        </Text>
        <View style={styles.actions}>{actions}</View>
      </View>
    </Tap>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 12,
    gap: 10,
  },
  photo: {
    borderRadius: radius.md,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
  },
  byline: {
    fontSize: 12,
    color: colors.muted,
  },
  summary: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.accent,
    marginTop: 2,
  },
  preview: {
    fontSize: 13,
    color: colors.text,
    marginTop: 2,
  },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
    paddingTop: 8,
  },
  chip: {
    fontSize: 11,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
    overflow: "hidden",
  },
  chipPublic: {
    backgroundColor: colors.secondary,
    color: colors.onSecondary,
  },
  chipPrivate: {
    backgroundColor: colors.surfaceAlt,
    color: colors.muted,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
});
