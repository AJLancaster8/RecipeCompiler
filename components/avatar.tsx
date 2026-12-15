import * as AvatarPrimitive from "@rn-primitives/avatar";
import { StyleSheet, Text } from "react-native";
import { apiUrl } from "../lib/recipe-api";
import { avatarPalette, colors } from "../lib/theme";

// Background colours for accounts without a picture, picked by username so
// each person keeps the same one.
const COLORS = avatarPalette;

function colorFor(name: string) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return COLORS[Math.abs(hash) % COLORS.length];
}

// A round profile picture, or the username's first letter if there isn't
// one (or it fails to load). Built on the headless Avatar primitive, which
// handles the loading / failed states.
export function Avatar({
  username,
  avatarUrl,
  size = 40,
}: {
  username: string;
  avatarUrl: string | null | undefined;
  size?: number;
}) {
  const round = { width: size, height: size, borderRadius: size / 2 };
  return (
    <AvatarPrimitive.Root alt={`${username}'s profile picture`} style={StyleSheet.flatten([styles.root, round])}>
      {avatarUrl ? (
        <AvatarPrimitive.Image source={{ uri: apiUrl(avatarUrl) }} style={StyleSheet.flatten([styles.image, round])} />
      ) : null}
      <AvatarPrimitive.Fallback style={StyleSheet.flatten([styles.fallback, round, { backgroundColor: colorFor(username) }])}>
        <Text style={[styles.initial, { fontSize: size * 0.45 }]}>
          {username.slice(0, 1).toUpperCase()}
        </Text>
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: "hidden",
    backgroundColor: colors.border,
  },
  image: {
    backgroundColor: colors.border,
  },
  fallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  initial: {
    color: colors.onAccent,
    fontWeight: "700",
  },
});
