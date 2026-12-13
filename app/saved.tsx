import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SharedRecipeCard } from "../components/shared-recipe-card";
import { savedApi } from "../lib/recipe-api";
import { describeRecipeError, Recipe, useRecipes } from "./recipe-store";
import { Tap } from "../components/button";
import { colors, MAX_CONTENT_WIDTH } from "../lib/theme";
import { CardGrid } from "../components/card-grid";

// Every recipe the signed-in user has saved (theirs or other people's
// published ones), most recently saved first.
export default function SavedRecipesScreen() {
  const { markSaved } = useRecipes();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Resolves to an update to apply, so the caller can skip it if the
  // screen has closed in the meantime.
  const fetchSaved = useCallback(async () => {
    try {
      const saved = await savedApi.list<Recipe>();
      return () => {
        setRecipes(saved);
        setError(null);
      };
    } catch (err) {
      return () => setError(describeRecipeError(err));
    }
  }, []);

  // Reload whenever the screen comes into view, so recipes saved from
  // Discover or My Recipes show up straight away.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      fetchSaved().then((apply) => {
        if (!active) return;
        apply();
        setLoading(false);
      });
      return () => {
        active = false;
      };
    }, [fetchSaved]),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    (await fetchSaved())();
    setRefreshing(false);
  };

  const onSavedChange = (recipe: Recipe, saved: boolean) => {
    if (!saved) {
      // Unsaved: it no longer belongs in this list.
      setRecipes((prev) => prev.filter((r) => r.id !== recipe.id));
    } else {
      setRecipes((prev) => prev.map((r) => (r.id === recipe.id ? { ...r, isSaved: true } : r)));
    }
    // Keeps My Recipes and the recipes available to plans in sync.
    markSaved(recipe.id, saved);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
      <View style={styles.container}>
        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {loading ? (
          <ActivityIndicator style={{ marginTop: 40 }} color={colors.onBg} />
        ) : recipes.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>
              {error
                ? "Couldn't load your saved recipes."
                : "You haven't saved any recipes yet. Tap “☆ Save” on a recipe in Discover or My Recipes to keep it here."}
            </Text>
            <Tap onPress={onRefresh} disabled={refreshing}>
              <Text style={styles.retryText}>{refreshing ? "Refreshing..." : "Refresh"}</Text>
            </Tap>
          </View>
        ) : (
          <ScrollView
            style={{ width: "100%" }}
            contentContainerStyle={{ paddingBottom: 20 }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.onBg} />
            }
          >
            <Text style={styles.intro}>
              {recipes.length} saved {recipes.length === 1 ? "recipe" : "recipes"}
            </Text>
            <CardGrid
              items={recipes}
              keyOf={(r) => r.id}
              hasImage={(r) => !!r.imageUrl}
              renderItem={(r) => (
                <SharedRecipeCard
                  recipe={r}
                  tinted={false}
                  onSavedChange={(saved) => onSavedChange(r, saved)}
                />
              )}
            />
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
  },
  intro: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.onBgMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  errorBanner: {
    backgroundColor: colors.dangerSurface,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  errorText: {
    fontSize: 13,
    color: colors.danger,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    color: colors.onBgMuted,
    textAlign: "center",
    marginTop: 40,
  },
  retryText: {
    fontSize: 15,
    color: colors.onBg,
    fontWeight: "700",
    marginTop: 16,
  },
});
