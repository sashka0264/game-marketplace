"use client";

import { useState } from "react";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";

export default function CategoryTags() {
  const [selected, setSelected] = useState<string | undefined>(
    () => categories.find((c) => c.active)?.name ?? categories[0]?.name
  );

  return (
    <div className="relative z-10 mt-6 flex w-[680px] flex-wrap gap-2">
      {categories.map((cat) => {
        const active = cat.name === selected;
        return (
          <button
            key={cat.name}
            type="button"
            aria-pressed={active}
            onClick={() => setSelected(cat.name)}
            style={{ width: cat.width }}
            className={cn(
              "inline-flex h-8 items-center justify-center gap-1.5 rounded-md text-sm font-medium leading-5 transition-colors",
              active
                ? "bg-brand text-white"
                : "bg-brand/[0.08] text-brand hover:bg-brand/[0.14]"
            )}
          >
            <span>{cat.name}</span>
            {cat.count !== undefined && (
              <span
                className={cn(
                  "text-[10px] font-semibold leading-5 tracking-[0.8px]",
                  active ? "text-white" : "text-brand"
                )}
              >
                {cat.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}