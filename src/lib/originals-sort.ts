// How visitors can reorder the Originals grid. Pure, so it can be tested and
// run in the browser. It only reads what the grid already shows: a price is
// present only where the price rules let it be shown (see lib/pricing.ts).

export type SortKey =
  | "default"
  | "priceAsc"
  | "priceDesc"
  | "newest"
  | "oldest"
  | "availability";

export const SORT_KEYS: readonly SortKey[] = [
  "default",
  "priceAsc",
  "priceDesc",
  "newest",
  "oldest",
  "availability",
];

type Sortable = {
  createdAt: string;
  view: { price: { amount: number } | null; availability: "AVAILABLE" | "SOLD" };
};

/** Price sorting is offered only when at least one piece shows a price. */
export function availableSortKeys(items: Sortable[]): SortKey[] {
  const anyPrice = items.some((item) => item.view.price !== null);
  return SORT_KEYS.filter((key) => anyPrice || (key !== "priceAsc" && key !== "priceDesc"));
}

/**
 * Returns a sorted copy. `items` arrive in the artist's order, and every sort
 * is stable, so ties keep that order. Pieces without a visible price go last
 * in both price sorts.
 */
export function sortItems<T extends Sortable>(items: T[], key: SortKey): T[] {
  const copy = [...items];
  switch (key) {
    case "default":
      return copy;
    case "priceAsc":
    case "priceDesc": {
      const direction = key === "priceAsc" ? 1 : -1;
      return copy.sort((a, b) => {
        const pa = a.view.price?.amount ?? null;
        const pb = b.view.price?.amount ?? null;
        if (pa === null || pb === null) return (pa === null ? 1 : 0) - (pb === null ? 1 : 0);
        return (pa - pb) * direction;
      });
    }
    case "newest":
      return copy.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    case "oldest":
      return copy.sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
    case "availability":
      return copy.sort(
        (a, b) =>
          Number(a.view.availability === "SOLD") - Number(b.view.availability === "SOLD"),
      );
    default: {
      const unhandled: never = key;
      return unhandled;
    }
  }
}
