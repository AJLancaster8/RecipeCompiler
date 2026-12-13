import { useWindowDimensions } from "react-native";
import { MAX_CONTENT_WIDTH, space } from "./theme";

// How wide the page content is and how many card columns fit, so wide
// screens (web, tablets) show several recipes side by side instead of one
// long stretched column.
export function useLayout(minColumnWidth = 340) {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH);
  const usable = contentWidth - space.lg * 2;
  const columns = Math.max(1, Math.floor((usable + space.md) / (minColumnWidth + space.md)));
  return { width, contentWidth, columns, gap: space.md };
}
