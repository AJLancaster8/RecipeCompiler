import { ReactNode, useMemo } from "react";
import { View } from "react-native";
import { useLayout } from "../lib/layout";

// Rough heights, only used to decide which column gets the next card.
const HEIGHT_WITH_IMAGE = 330;
const HEIGHT_WITHOUT_IMAGE = 150;

// Puts cards in a masonry ("waterfall") grid: up to three columns, each card
// only as tall as it needs to be. Cards with a picture and cards without one
// are alternated, and each goes into the currently shortest column, so the
// columns end up staggered instead of lining up in rows. On a phone there's
// room for just one column.
export function CardGrid<T>({
  items,
  keyOf,
  hasImage,
  renderItem,
  maxColumns = 3,
  minColumnWidth = 260,
}: {
  items: T[];
  keyOf: (item: T) => string | number;
  hasImage: (item: T) => boolean;
  renderItem: (item: T) => ReactNode;
  maxColumns?: number;
  minColumnWidth?: number;
}) {
  const { columns: fit, gap } = useLayout(minColumnWidth);
  const columns = Math.min(fit, maxColumns);

  const lists = useMemo(() => {
    const withImage = items.filter(hasImage);
    const without = items.filter((i) => !hasImage(i));
    // Alternate between the two kinds (each keeps its own order), starting
    // with whichever kind the first item is.
    const firstIsImage = items.length > 0 && hasImage(items[0]);
    let a = firstIsImage ? withImage : without;
    let b = firstIsImage ? without : withImage;
    const mixed: T[] = [];
    let i = 0;
    let j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length) mixed.push(a[i++]);
      if (j < b.length) mixed.push(b[j++]);
    }
    const cols: T[][] = Array.from({ length: columns }, () => []);
    const heights = new Array(columns).fill(0);
    for (const item of mixed) {
      let target = 0;
      for (let c = 1; c < columns; c++) if (heights[c] < heights[target]) target = c;
      cols[target].push(item);
      heights[target] += hasImage(item) ? HEIGHT_WITH_IMAGE : HEIGHT_WITHOUT_IMAGE;
    }
    return cols;
  }, [items, columns, hasImage]);

  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", gap }}>
      {lists.map((col, c) => (
        <View key={c} style={{ flex: 1, gap }}>
          {col.map((item) => (
            <View key={keyOf(item)}>{renderItem(item)}</View>
          ))}
        </View>
      ))}
    </View>
  );
}
