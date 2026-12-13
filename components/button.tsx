import { ReactNode, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from "react-native";
import { colors, radius } from "../lib/theme";

// ---------- colour shifting ----------

type RGBA = [number, number, number, number];

function parseColor(input: unknown): RGBA | null {
  if (typeof input !== "string") return null;
  const hex = input.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  const rgb = input.match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const p = rgb[1].split(",").map((s) => parseFloat(s));
    if (p.length >= 3 && p.every((x) => !Number.isNaN(x))) return [p[0], p[1], p[2], p[3] ?? 1];
  }
  return null;
}

function mix(from: RGBA, to: [number, number, number], amount: number): string {
  const c = (i: number) => Math.round(from[i] + (to[i] - from[i]) * amount);
  return from[3] < 1 ? `rgba(${c(0)}, ${c(1)}, ${c(2)}, ${from[3]})` : `rgb(${c(0)}, ${c(1)}, ${c(2)})`;
}

// The colours things are shaded toward all come from the theme.
const rgbOf = (c: string): [number, number, number] => {
  const p = parseColor(c) ?? [0, 0, 0, 1];
  return [p[0], p[1], p[2]];
};
const TINT = rgbOf(colors.shadeDark);
const LIGHT = rgbOf(colors.shadeLight);
const BLACK = rgbOf(colors.shadow);

// A slightly different colour for a hovered or pressed element. Dark colours
// get a little lighter on hover and darker when pressed; light colours get a
// little deeper. A see-through background gets a faint tint.
export function shade(color: unknown, hovered: boolean, pressed: boolean): string | undefined {
  if (!hovered && !pressed) return undefined;
  const rgba = parseColor(color);
  if (!rgba || rgba[3] < 0.05) return pressed ? colors.pressedOverlay : colors.hoverOverlay;
  const luminance = (0.299 * rgba[0] + 0.587 * rgba[1] + 0.114 * rgba[2]) / 255;
  if (luminance < 0.35) {
    return pressed ? mix(rgba, BLACK, 0.25) : mix(rgba, LIGHT, 0.12);
  }
  return mix(rgba, TINT, pressed ? 0.13 : 0.06);
}

// ---------- Tap: a drop-in replacement for TouchableOpacity ----------

type TapProps = Omit<PressableProps, "style" | "children"> & {
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
  // Override the automatic shade with exact colours.
  hoverColor?: string;
  pressedColor?: string;
};

const WEB_ONLY: any =
  Platform.OS === "web"
    ? {
        cursor: "pointer",
        transitionProperty: "background-color, border-color, opacity",
        transitionDuration: "120ms",
      }
    : null;

// A pressable whose background shifts slightly when the mouse is over it
// (web) and when it is pressed (everywhere).
export function Tap({ style, children, hoverColor, pressedColor, disabled, onHoverIn, onHoverOut, ...rest }: TapProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      {...rest}
      disabled={disabled}
      onHoverIn={(e) => {
        setHovered(true);
        onHoverIn?.(e);
      }}
      onHoverOut={(e) => {
        setHovered(false);
        onHoverOut?.(e);
      }}
      style={({ pressed }) => {
        const flat = (StyleSheet.flatten(style) ?? {}) as ViewStyle;
        const active = !disabled;
        const bg = active
          ? pressed
            ? (pressedColor ?? shade(flat.backgroundColor, true, true))
            : hovered
              ? (hoverColor ?? shade(flat.backgroundColor, true, false))
              : undefined
          : undefined;
        return [
          flat,
          WEB_ONLY,
          bg ? { backgroundColor: bg } : null,
          disabled ? { opacity: 0.5 } : null,
          WEB_ONLY && disabled ? { cursor: "default" } : null,
        ];
      }}
    >
      {children}
    </Pressable>
  );
}

// ---------- Button ----------

// primary: the main button (Powder Petal). accent: a strong rose button for use
// on cards. secondary: Alabaster Grey. outline / ghost: see-through.
type Variant = "primary" | "accent" | "secondary" | "outline" | "danger" | "ghost";
// Where the button sits: on a card ("surface") or straight on the rose page
// ("page"). Only matters for the see-through variants, which need dark text
// on cards and light text on the page.
type Tone = "surface" | "page";
type Size = "md" | "sm";

const VARIANTS: Record<
  Variant,
  { bg: string; hover: string; pressed: string; text: string; border?: string }
> = {
  primary: {
    bg: colors.primary,
    hover: colors.primaryHover,
    pressed: colors.primaryPressed,
    text: colors.onPrimary,
  },
  secondary: {
    bg: colors.secondary,
    hover: colors.secondaryHover,
    pressed: colors.secondaryPressed,
    text: colors.onSecondary,
  },
  danger: {
    bg: colors.danger,
    hover: colors.dangerHover,
    pressed: colors.dangerPressed,
    text: colors.onPrimary,
  },
  accent: {
    bg: colors.accent,
    hover: colors.accentHover,
    pressed: colors.accentPressed,
    text: colors.onAccent,
  },
  outline: {
    bg: colors.transparent,
    hover: colors.hoverOverlay,
    pressed: colors.pressedOverlay,
    text: colors.accent,
    border: colors.accent,
  },
  ghost: {
    bg: colors.transparent,
    hover: colors.hoverOverlay,
    pressed: colors.pressedOverlay,
    text: colors.accent,
  },
};

// The see-through variants, recoloured for sitting directly on the page.
const ON_PAGE: Partial<Record<Variant, Partial<(typeof VARIANTS)[Variant]>>> = {
  outline: {
    hover: colors.onBgHoverOverlay,
    pressed: colors.onBgPressedOverlay,
    text: colors.onBg,
    border: colors.onBg,
  },
  ghost: {
    hover: colors.onBgHoverOverlay,
    pressed: colors.onBgPressedOverlay,
    text: colors.onBg,
  },
};

export function Button({
  children,
  variant = "primary",
  tone = "surface",
  size = "md",
  fullWidth,
  loading,
  disabled,
  style,
  textStyle,
  ...rest
}: Omit<TapProps, "hoverColor" | "pressedColor"> & {
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  textStyle?: StyleProp<TextStyle>;
}) {
  const v = { ...VARIANTS[variant], ...(tone === "page" ? ON_PAGE[variant] : null) };
  const small = size === "sm";
  return (
    <Tap
      accessibilityRole="button"
      {...rest}
      disabled={disabled || loading}
      hoverColor={v.hover}
      pressedColor={v.pressed}
      style={[
        styles.base,
        small ? styles.small : styles.medium,
        { backgroundColor: v.bg },
        v.border ? { borderWidth: 1.5, borderColor: v.border } : null,
        fullWidth ? { alignSelf: "stretch" } : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : typeof children === "string" || typeof children === "number" ? (
        <Text style={[styles.text, small && styles.textSmall, { color: v.text }, textStyle]}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Tap>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    borderRadius: radius.md,
  },
  medium: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    minHeight: 42,
  },
  small: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    minHeight: 32,
    borderRadius: 8,
  },
  text: {
    fontSize: 15,
    fontWeight: "700",
  },
  textSmall: {
    fontSize: 13,
  },
});

