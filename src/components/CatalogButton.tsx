"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { CatalogPage } from "@/data/catalog";

const CatalogViewer = dynamic(() => import("./CatalogViewer"), { ssr: false });

export function CatalogButton({ pages }: { pages: CatalogPage[] }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-light !min-h-14 !px-9 text-[1.05rem] uppercase tracking-[0.06em]">View Our Catalog</button>
      {open && <CatalogViewer pages={pages} onClose={close} />}
    </>
  );
}
