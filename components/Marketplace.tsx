"use client";

import { useState } from "react";
import FilterBar from "@/components/FilterBar";
import OffersTable from "@/components/OffersTable";
import ReportModal from "@/components/ReportModal";

export default function Marketplace() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <FilterBar onSellClick={() => setModalOpen(true)} />
      <OffersTable />

      <button
        type="button"
        className="mt-6 flex h-10 w-full items-center justify-center rounded-lg bg-white text-base font-medium leading-6 text-ink shadow-btn transition-colors hover:bg-surface-muted"
      >
        Показать больше предложений
      </button>

      <ReportModal
        open={modalOpen}
        sellerName="0xHearts.com"
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}