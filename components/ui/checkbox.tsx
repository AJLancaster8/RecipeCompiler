import * as CheckboxPrimitive from "@rn-primitives/checkbox";
import { StyleSheet, Text } from "react-native";
import { colors } from "../../lib/theme";

// A checkbox built on the headless Checkbox primitive (it handles state,
// focus and accessibility; this file only adds the look).
export function Checkbox({
  checked,
  onCheckedChange,
  label,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
}) {
  return (
    <CheckboxPrimitive.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      aria-label={label}
      style={StyleSheet.flatten([styles.box, checked && styles.boxChecked])}
    >
      <CheckboxPrimitive.Indicator>
        <Text style={styles.mark}>✓</Text>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  boxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  mark: {
    color: colors.onPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
});
