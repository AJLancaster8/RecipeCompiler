import { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { Alert } from "../lib/alert";
import { savedApi } from "../lib/recipe-api";
import { describeRecipeError } from "../app/recipe-store";
import { Tap } from "./button";
import { colors } from "../lib/theme";

// "☆ Save" / "★ Saved" toggle shown on recipe cards. Saves to the server,
// then tells the screen the new state via onChange so it can update its list.
export function SaveButton({
  recipeId,
  saved,
  onChange,
  onPage,
}: {
  recipeId: number;
  saved: boolean;
  onChange: (saved: boolean) => void;
  // true when the button sits straight on the rose page rather than on a card
  onPage?: boolean;
}) {
  const [busy, setBusy] = useState(false);

  const toggle = async () => {
    if (busy) return;
    const next = !saved;
    setBusy(true);
    try {
      await savedApi.set(recipeId, next);
      onChange(next);
    } catch (err) {
      Alert.alert(next ? "Couldn't save recipe" : "Couldn't unsave recipe", describeRecipeError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Tap
      onPress={toggle}
      disabled={busy}
      hitSlop={6}
      style={[styles.pill, onPage && styles.pillOnPage, saved && styles.pillSaved]}
      accessibilityRole="button"
      accessibilityLabel={saved ? "Remove from saved recipes" : "Save recipe"}
      accessibilityState={{ selected: saved, busy }}
    >
      <Text style={[styles.text, onPage && styles.textOnPage, saved && styles.savedText]}>{saved ? "★ Saved" : "☆ Save"}</Text>
    </Tap>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.transparent,
  },
  pillOnPage: {
    borderColor: colors.onBg,
  },
  textOnPage: {
    color: colors.onBg,
  },
  pillSaved: {
    backgroundColor: colors.blossom,
    borderColor: colors.blossom,
  },
  text: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.accent,
  },
  savedText: {
    color: colors.ink,
  },
});
