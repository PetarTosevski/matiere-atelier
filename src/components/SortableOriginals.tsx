"use client";

import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { OriginalsGrid, type GridItem } from "@/components/OriginalsGrid";
import { availableSortKeys, sortItems, type SortKey } from "@/lib/originals-sort";

/** The storefront Originals grid with a "Sort by" menu. The server sends the artist's order. */
export function SortableOriginals({
  items,
  label,
  preloadCount,
}: {
  items: (GridItem & { createdAt: string })[];
  label: string;
  preloadCount: number;
}) {
  const t = useTranslations("Originals");
  const id = useId();
  const [key, setKey] = useState<SortKey>("default");
  const keys = availableSortKeys(items);
  const sorted = sortItems(items, keys.includes(key) ? key : "default");

  return (
    <>
      {items.length > 1 && (
        <div className="label-caps mb-4 flex items-center justify-end gap-2 md:mb-6">
          <label htmlFor={id} className="text-muted">
            {t("sortLabel")}
          </label>
          <select
            id={id}
            value={key}
            onChange={(event) => setKey(event.target.value as SortKey)}
            className="field-sizing-content min-h-11 cursor-pointer bg-transparent pr-1 tracking-[inherit] text-inherit uppercase [&>option]:bg-panel [&>option]:text-ink [&>option]:normal-case"
          >
            {keys.map((option) => (
              <option key={option} value={option}>
                {t(`sort.${option}`)}
              </option>
            ))}
          </select>
        </div>
      )}
      <OriginalsGrid label={label} preloadCount={preloadCount} items={sorted} />
    </>
  );
}
