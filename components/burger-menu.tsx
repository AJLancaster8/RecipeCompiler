import { Href, useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Tap } from "./button";
import { colors } from "../lib/theme";

type MenuItem = { label: string; description: string; href: Href };

const MENU_ITEMS: MenuItem[] = [
  {
    label: "My Account",
    description: "Your profile picture, details and sign out",
    href: "/account",
  },
  {
    label: "Discover Recipes",
    description: "Browse recipes everyone has published",
    href: "/discover",
  },
  {
    label: "Saved Recipes",
    description: "Recipes you've saved from Discover or your own",
    href: "/saved",
  },
  {
    label: "Saved Plans",
    description: "Your compiled cooking plans",
    href: "/plans",
  },
];

// The ☰ button in the top-left of the home screen, and the slide-out menu
// it opens.
export function BurgerMenuButton() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const go = (href: Href) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Tap
        onPress={() => setOpen(true)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        style={styles.burger}
      >
        <View style={styles.bar} />
        <View style={styles.bar} />
        <View style={styles.bar} />
      </Tap>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        {/* Tapping the dimmed area closes the menu */}
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable
            style={[styles.panel, { paddingTop: insets.top + 20 }]}
            // Taps inside the panel shouldn't close it
            onPress={() => {}}
          >
            <Text style={styles.menuTitle}>Menu</Text>
            {MENU_ITEMS.map((item) => (
              <Tap
                key={item.label}
                style={styles.menuItem}
                onPress={() => go(item.href)}
                accessibilityRole="button"
              >
                <Text style={styles.menuItemLabel}>{item.label}</Text>
                <Text style={styles.menuItemDescription}>{item.description}</Text>
              </Tap>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  burger: {
    width: 26,
    height: 20,
    justifyContent: "space-between",
    paddingVertical: 1,
    // Same footprint as the ← back button on the other screens, so the
    // "My Recipes" title starts where their titles do. (iOS centres titles,
    // so it needs nothing.)
    ...Platform.select({
      android: { marginRight: 30 }, // back arrow area ends 72dp in; burger starts at 16dp
      web: { marginHorizontal: 11 }, // back button: 11 + 24px icon + 3 + 11
      default: {},
    }),
  },
  bar: {
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.onBg,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  panel: {
    width: "78%",
    maxWidth: 320,
    height: "100%",
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
    shadowColor: colors.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 2, height: 0 },
    elevation: 8,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.onBgMuted,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  menuItem: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  menuItemLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.ink,
  },
  menuItemDescription: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
});
