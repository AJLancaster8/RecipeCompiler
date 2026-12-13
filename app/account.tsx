import { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "../components/avatar";
import { Alert } from "../lib/alert";
import { useAuth } from "../lib/auth";
import { pickImage } from "../lib/pick-image";
import { describeRecipeError, useRecipes } from "./recipe-store";
import { Tap } from "../components/button";
import { colors } from "../lib/theme";

const AVATAR_SIZE = 512; // pixels; plenty for a profile picture, small to upload

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

export default function AccountScreen() {
  const { user, signOut, setAvatar } = useAuth();
  const { recipes, savedRecipes } = useRecipes();
  const [busy, setBusy] = useState<null | "photo" | "signout">(null);

  if (!user) return null; // signing out — the layout is about to swap screens

  const publishedCount = recipes.filter((r) => r.isPublic).length;

  const changePhoto = async (source: "library" | "camera") => {
    try {
      const picked = await pickImage({ source, aspect: [1, 1], maxWidth: AVATAR_SIZE });
      if (!picked) return;
      setBusy("photo");
      await setAvatar(picked.base64);
    } catch (err) {
      Alert.alert("Couldn't update your picture", describeRecipeError(err));
    } finally {
      setBusy(null);
    }
  };

  const removePhoto = () =>
    Alert.alert("Remove profile picture?", undefined, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          setBusy("photo");
          try {
            await setAvatar(null);
          } catch (err) {
            Alert.alert("Couldn't remove your picture", describeRecipeError(err));
          } finally {
            setBusy(null);
          }
        },
      },
    ]);

  const confirmSignOut = () =>
    Alert.alert("Sign out?", `You're signed in as ${user.username}.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => {
          setBusy("signout");
          signOut();
        },
      },
    ]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right", "bottom"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profile}>
          <View>
            <Avatar username={user.username} avatarUrl={user.avatarUrl} size={120} />
            {busy === "photo" && (
              <View style={styles.avatarBusy}>
                <ActivityIndicator color={colors.onAccent} />
              </View>
            )}
          </View>
          <Text style={styles.username}>{user.username}</Text>
          {user.role === "admin" && <Text style={styles.roleBadge}>Admin</Text>}

          <View style={styles.photoButtons}>
            <Tap
              style={styles.photoButton}
              onPress={() => changePhoto("library")}
              disabled={busy !== null}
            >
              <Text style={styles.photoButtonText}>
                {user.avatarUrl ? "Change Photo" : "Add Photo"}
              </Text>
            </Tap>
            {Platform.OS !== "web" && (
              <Tap
                style={styles.photoButton}
                onPress={() => changePhoto("camera")}
                disabled={busy !== null}
              >
                <Text style={styles.photoButtonText}>Take Photo</Text>
              </Tap>
            )}
          </View>
          {user.avatarUrl && (
            <Tap onPress={removePhoto} disabled={busy !== null} hitSlop={8}>
              <Text style={styles.removeText}>Remove photo</Text>
            </Tap>
          )}
        </View>

        <Text style={styles.sectionHeading}>Account</Text>
        <View style={styles.card}>
          <InfoRow label="Username" value={user.username} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Account type" value={user.role === "admin" ? "Admin" : "User"} />
          <InfoRow label="Member since" value={formatDate(user.createdAt)} />
          <InfoRow label="User ID" value={`#${user.id}`} last />
        </View>

        <Text style={styles.sectionHeading}>Activity</Text>
        <View style={styles.stats}>
          <Stat value={recipes.length} label="My recipes" />
          <Stat value={publishedCount} label="Published" />
          <Stat value={savedRecipes.length} label="Saved" />
        </View>

        <Tap
          style={styles.signOutButton}
          onPress={confirmSignOut}
          disabled={busy !== null}
          accessibilityRole="button"
        >
          <Text style={styles.signOutText}>{busy === "signout" ? "Signing out..." : "Sign Out"}</Text>
        </Tap>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[styles.infoRow, !last && styles.infoRowBorder]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} selectable numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
  },
  profile: {
    alignItems: "center",
    marginBottom: 14,
  },
  avatarBusy: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 60,
    backgroundColor: colors.overlay,
    alignItems: "center",
    justifyContent: "center",
  },
  username: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.onBg,
    marginTop: 12,
  },
  roleBadge: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "700",
    color: colors.text,
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: "hidden",
  },
  photoButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
  photoButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 16,
  },
  photoButtonText: {
    color: colors.accent,
    fontWeight: "700",
    fontSize: 15,
  },
  removeText: {
    color: colors.onBgMuted,
    fontSize: 14,
    marginTop: 12,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.onBgMuted,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    gap: 16,
  },
  infoRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
  },
  infoLabel: {
    fontSize: 15,
    color: colors.muted,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.ink,
    flexShrink: 1,
    textAlign: "right",
  },
  stats: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.ink,
  },
  statLabel: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  signOutButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  signOutText: {
    color: colors.danger,
    fontWeight: "700",
    fontSize: 16,
  },
});
