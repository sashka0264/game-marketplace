"use client";

import { Fragment, useMemo, useState } from "react";
import { offers as rawOffers, type Offer } from "@/data/offers";
import { formatAmount, formatPrice } from "@/lib/format";
import Avatar from "@/components/ui/Avatar";
import RatingBadge from "@/components/ui/RatingBadge";
import { SortArrows, InstantIcon, PinIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

type SortField = "amount" | "price";
type SortDir = "asc" | "desc";

interface SortState {
  field: SortField;
  dir: SortDir;
}

const GRID = "grid grid-cols-[616px_232px_104px_104px] gap-6";

function sortValue(offer: Offer, field: SortField): number {
  if (field === "price") return offer.price;
  return offer.amount ?? Number.POSITIVE_INFINITY;
}

export default function OffersTable() {
  const [sort, setSort] = useState<SortState | null>(null);

  function toggleSort(field: SortField) {
    setSort((prev) =>
      prev?.field === field
        ? { field, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { field, dir: "asc" }
    );
  }

  const sorted = useMemo(() => {
    if (!sort) return rawOffers;
    const sign = sort.dir === "asc" ? 1 : -1;
    return [...rawOffers].sort(
      (a, b) => sign * (sortValue(a, sort.field) - sortValue(b, sort.field))
    );
  }, [sort]);

  return (
    <div role="table" aria-label="Предложения продавцов" className="mt-6">
      <div role="rowgroup">
        <div role="row" className={cn(GRID, "text-sm leading-5 text-ink-500")}>
          <div role="columnheader">Описание</div>
          <div role="columnheader">Продавец</div>
          <SortableHeader
            label="Наличие"
            field="amount"
            sort={sort}
            onToggle={toggleSort}
          />
          <SortableHeader
            label="Цена"
            field="price"
            sort={sort}
            onToggle={toggleSort}
          />
        </div>
      </div>

      <div role="rowgroup" className="mt-3">
        {sorted.map((offer, index) => (
          <Fragment key={offer.id}>
            {index > 0 && <div className="my-2 h-px w-full bg-line" />}
            <Row offer={offer} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function SortableHeader({
  label,
  field,
  sort,
  onToggle,
}: {
  label: string;
  field: SortField;
  sort: SortState | null;
  onToggle: (field: SortField) => void;
}) {
  const active = sort?.field === field;
  const dir = active ? sort.dir : null;

  return (
    <div
      role="columnheader"
      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
    >
      <button
        type="button"
        onClick={() => onToggle(field)}
        className={cn(
          "flex w-full items-center justify-end gap-1 transition-colors hover:text-ink",
          active && "text-ink"
        )}
      >
        {label}
        <SortArrows sortDirection={dir} className="h-3 w-3 shrink-0" />
      </button>
    </div>
  );
}

function Row({ offer }: { offer: Offer }) {
  return (
    <a
      href="#"
      role="row"
      aria-label={`Лот: ${offer.description}`}
      className={cn(GRID, "items-start py-2 transition-colors hover:bg-surface-muted/70")}
    >
      <div role="cell" className="line-clamp-2 text-base leading-6 text-ink">
        {offer.description}
      </div>

      <div role="cell" className="flex items-start gap-2">
        <Avatar src={offer.seller.avatar} online={offer.seller.online} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <span className="truncate text-base font-medium leading-6 text-ink">
              {offer.seller.name}
            </span>
            <RatingBadge rating={offer.seller.rating} />
          </div>
          <div className="mt-px truncate text-xs leading-[18px] text-ink-500">
            {offer.seller.tenure}
          </div>
        </div>
      </div>

      <div role="cell" className="text-right text-base leading-6 text-ink">
        {offer.amount === null ? "∞" : formatAmount(offer.amount)}
      </div>

      <div role="cell" className="flex flex-col items-end gap-1">
        <div className="text-base leading-6 text-ink">
          {formatPrice(offer.price)} ₽
        </div>
        <div className="flex items-center gap-1">
          <InstantIcon className="h-3 w-3 text-brand-cta" />
          <PinIcon className="h-3 w-3 text-[#F89E17]" />
        </div>
      </div>
    </a>
  );
}