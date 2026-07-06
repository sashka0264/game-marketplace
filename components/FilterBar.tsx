"use client";

import { useState } from "react";
import { filterTabs, deliveryOptions } from "@/data/categories";
import Dropdown from "@/components/ui/Dropdown";
import Toggle from "@/components/ui/Toggle";
import { SearchIcon, InstantIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

interface FilterBarProps {
  onSellClick: () => void;
}

export default function FilterBar({ onSellClick }: FilterBarProps) {
  const [activeTab, setActiveTab] = useState<string>(filterTabs[0].name);

  return (
    <div className="mt-4 pb-[7px]">
      <div className="flex items-center gap-1">
        <div role="tablist" aria-label="Тип предложения" className="flex items-center gap-1">
          {filterTabs.map((tab) => {
            const active = tab.name === activeTab;
            return (
              <button
                key={tab.name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.name)}
                style={{ width: tab.width }}
                className={cn(
                  "flex h-9 items-center justify-center rounded-md text-sm font-medium leading-5 transition-colors",
                  active
                    ? "bg-brand text-white"
                    : "bg-brand/[0.08] text-brand hover:bg-brand/[0.14]"
                )}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        <Dropdown
          placeholder="Способ доставки"
          options={deliveryOptions}
          triggerClassName="min-w-[168px]"
        />

        <button
          type="button"
          onClick={onSellClick}
          className="ml-auto flex h-9 w-[166px] items-center justify-center rounded-lg bg-brand-cta text-sm font-medium leading-5 text-white shadow-cta"
        >
          Продать Blox Fruits
        </button>
      </div>

      <div className="mt-2 flex items-center gap-1">
        <div className="flex h-9 w-[234px] items-center rounded-lg border border-line bg-white px-3 shadow-field">
          <Toggle className="w-full justify-between" label="Только продавцы онлайн" />
        </div>
        <div className="flex h-9 w-[249px] items-center rounded-lg border border-line bg-white px-3 shadow-field">
          <Toggle
            className="w-full justify-between"
            label={
              <span className="flex items-center gap-2">
                <InstantIcon className="h-3 w-3 shrink-0 text-brand-cta" />
                Моментальная доставка
              </span>
            }
          />
        </div>

        <label className="flex h-9 w-[317px] items-center gap-2 rounded-lg border border-line bg-white px-3 shadow-field">
          <input
            type="search"
            aria-label="Поиск по описанию лота"
            placeholder="Поиск по описанию лота..."
            className="h-full w-full bg-transparent text-sm leading-5 text-ink placeholder:text-ink-400 focus:outline-none"
          />
          <SearchIcon className="h-4 w-4 shrink-0 text-[#9A9BA3]" />
        </label>
      </div>
    </div>
  );
}