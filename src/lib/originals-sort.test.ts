import { describe, expect, it } from "vitest";
import { availableSortKeys, sortItems } from "./originals-sort";

const item = (
  id: string,
  createdAt: string,
  amount: number | null,
  availability: "AVAILABLE" | "SOLD" = "AVAILABLE",
) => ({ id, createdAt, view: { price: amount === null ? null : { amount }, availability } });

const items = [
  item("a", "2026-03-01", 300),
  item("b", "2026-01-01", null),
  item("c", "2026-02-01", 100, "SOLD"),
  item("d", "2026-04-01", 200),
];
const ids = (list: { id: string }[]) => list.map((i) => i.id).join("");

describe("sortItems", () => {
  it("keeps the artist's order by default and does not mutate", () => {
    expect(ids(sortItems(items, "default"))).toBe("abcd");
    expect(ids(items)).toBe("abcd");
  });
  it("sorts by price with unpriced pieces last both ways", () => {
    expect(ids(sortItems(items, "priceAsc"))).toBe("cdab");
    expect(ids(sortItems(items, "priceDesc"))).toBe("adcb");
  });
  it("sorts by date", () => {
    expect(ids(sortItems(items, "newest"))).toBe("dacb");
    expect(ids(sortItems(items, "oldest"))).toBe("bcad");
  });
  it("puts sold pieces last, keeping the artist's order", () => {
    expect(ids(sortItems(items, "availability"))).toBe("abdc");
  });
});

describe("availableSortKeys", () => {
  it("drops price sorting when no price is shown", () => {
    const hidden = items.map((i) => ({ ...i, view: { ...i.view, price: null } }));
    expect(availableSortKeys(hidden)).toEqual(["default", "newest", "oldest", "availability"]);
    expect(availableSortKeys(items)).toContain("priceAsc");
  });
});
