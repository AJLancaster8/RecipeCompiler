import { useRouter } from "expo-router";
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/button";
import { CardGrid } from "../components/card-grid";
import { RecipeCard } from "../components/recipe-card";
import { SaveButton } from "../components/save-button";
import { Alert } from "../lib/alert";
import { colors, MAX_CONTENT_WIDTH } from "../lib/theme";
import { usePlans } from "./plan-store";
import { describeRecipeError, Recipe, useRecipes } from "./recipe-store";

export default function HomeScreen() {
  const router = useRouter();
  const {
    recipes,
    planRecipes,
    deleteRecipe,
    markSaved,
    loading,
    refresh,
    refreshing,
    error,
  } = useRecipes();
  const { plans } = usePlans();

  const confirmDelete = (id: number, name: string) => {
    Alert.alert(
      "Delete recipe?",
      `This will permanently delete "${name}" (and remove it from Discover if it's published).`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            deleteRecipe(id).catch((err) =>
              Alert.alert("Delete failed", describeRecipeError(err)),
            ),
        },
      ],
    );
  };

  // Tapping a card opens the recipe on its own page.
  const renderCard = (r: Recipe) => (
    <RecipeCard
      recipe={r}
      actions={
        <>
          <SaveButton
            recipeId={r.id}
            saved={r.isSaved}
            onChange={(saved) => markSaved(r.id, saved)}
          />
          {r.canEdit && (
            <>
              <Button
                size="sm"
                variant="ghost"
                onPress={() => router.push(`/new-recipe?id=${r.id}`)}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                textStyle={{ color: colors.danger }}
                onPress={() => confirmDelete(r.id, r.name)}
              >
                Delete
              </Button>
            </>
          )}
        </>
      }
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.page}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.homeHeader}>Recipes</Text>
            {!loading && recipes.length > 0 && (
              <Text style={styles.subHeader}>
                {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"}
                {plans.length > 0 ? `  ·  ${plans.length} saved ${plans.length === 1 ? "plan" : "plans"}` : ""}
              </Text>
            )}
          </View>
        </View>

        {/* The three main actions, side by side. Saved recipes count too —
            a plan can mix them with your own. */}
        <View style={styles.actionRow}>
          <Button style={styles.actionButton} onPress={() => router.push("/new-recipe")}>
            + Add Recipe
          </Button>
          {planRecipes.length >= 2 && (
            <Button
              variant="secondary"
              style={styles.actionButton}
              onPress={() => router.push("/compile")}
            >
              Compile
            </Button>
          )}
          {plans.length > 0 && (
            <Button
              variant="outline"
              tone="page"
              style={styles.actionButton}
              onPress={() => router.push("/plans")}
            >
              Saved Plans
            </Button>
          )}
        </View>

        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>
              {error}
              {recipes.length > 0 ? " Showing your last saved copy." : ""}
            </Text>
          </View>
        )}

        {loading ? (
          <ActivityIndicator style={{ marginTop: 40 }} color={colors.onBg} />
        ) : recipes.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>
              No recipes yet. Tap “Add Recipe” to add your first one.
            </Text>
            {error && (
              <Button variant="ghost" onPress={refresh} disabled={refreshing} style={{ marginTop: 8 }}>
                {refreshing ? "Retrying..." : "Retry"}
              </Button>
            )}
          </View>
        ) : (
          <ScrollView
            style={{ width: "100%" }}
            contentContainerStyle={{ paddingBottom: 20 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={refresh}
                tintColor={colors.onBg}
              />
            }
          >
            <CardGrid
              items={recipes}
              keyOf={(r) => r.id}
              hasImage={(r) => !!r.imageUrl}
              renderItem={renderCard}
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
  page: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  homeHeader: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.onBg,
  },
  subHeader: {
    fontSize: 12,
    color: colors.onBgMuted,
    marginTop: 2,
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  actionButton: {
    flexGrow: 1,
    flexBasis: 140,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
  },
  errorBanner: {
    backgroundColor: colors.dangerSurface,
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    width: "100%",
  },
  errorText: {
    fontSize: 13,
    color: colors.danger,
  },
  emptyText: {
    fontSize: 15,
    color: colors.onBgMuted,
    textAlign: "center",
    marginTop: 40,
  },
});
