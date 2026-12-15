import * as ToggleGroupPrimitive from "@rn-primitives/toggle-group";
import { createContext, useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius } from "../../lib/theme";

type Variant = "segmented" | "chip";
const VariantContext = createContext<Variant>("chip");

// Segmented control: exactly one option is picked (AM / PM).
export function SegmentedControl({
  value,
  onValueChange,
  options,
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <VariantContext.Provider value="segmented">
      <ToggleGroupPrimitive.Root
        type="single"
        value={value}
        // Clicking the active option would clear it; keep one always picked.
        onValueChange={(v) => v && onValueChange(v)}
        style={styles.segmentedRow}
      >
        {options.map((o) => (
          <Option key={o.value} value={o.value} label={o.label} active={o.value === value} />
        ))}
      </ToggleGroupPrimitive.Root>
    </VariantContext.Provider>
  );
}

// Chips: any number can be on (the ingredients a recipe step uses).
export function ChipGroup({
  values,
  onToggle,
  options,
}: {
  values: string[];
  onToggle: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <VariantContext.Provider value="chip">
      <ToggleGroupPrimitive.Root
        type="multiple"
        value={values}
        // The primitive reports the whole new list; work out which one changed.
        onValueChange={(next) => {
          const changed = [...next.filter((v) => !values.includes(v)), ...values.filter((v) => !next.includes(v))];
          for (const v of changed) onToggle(v);
        }}
        style={styles.chipWrap}
      >
        {options.map((o) => (
          <Option key={o.value} value={o.value} label={o.label} active={values.includes(o.value)} />
        ))}
      </ToggleGroupPrimitive.Root>
    </VariantContext.Provider>
  );
}

function Option({ value, label, active }: { value: string; label: string; active: boolean }) {
  const variant = useContext(VariantContext);
  const segmented = variant === "segmented";
  return (
    <ToggleGroupPrimitive.Item
      value={value}
      style={StyleSheet.flatten([segmented ? styles.segment : styles.chip, active && styles.active])}
    >
      <View>
        <Text style={[segmented ? styles.segmentText : styles.chipText, active && styles.activeText]}>
          {label}
        </Text>
      </View>
    </ToggleGroupPrimitive.Item>
  );
}

const styles = StyleSheet.create({
  segmentedRow: { flexDirection: "row", marginTop: 10, marginBottom: 14 },
  segment: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    backgroundColor: colors.surface,
  },
  segmentText: { fontSize: 15, fontWeight: "700", color: colors.muted },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", marginLeft: 34, marginBottom: 10 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: { fontSize: 13, color: colors.text, fontWeight: "500" },
  active: { backgroundColor: colors.blossom, borderColor: colors.blossom },
  activeText: { color: colors.ink },
});
