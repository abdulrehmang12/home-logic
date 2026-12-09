"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type AdSlotProps = { format?: "horizontal" | "rectangle"; className?: string };

declare global {
  interface Window { adsbygoogle?: unknown[]; }
}

export function AdSlot({ format = "rectangle", className = "" }: AdSlotProps) {
  const slotRef = useRef<HTMLModElement>(null);
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const pathname = usePathname();
  const allowedPage = pathname === "/" || pathname === "/resources" || pathname?.startsWith("/search/article/") === true;

  useEffect(() => {
    if (!allowedPage || !clientId || !slotRef.current || slotRef.current.dataset.adRequested) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      slotRef.current.dataset.adRequested = "true";
    } catch {
      // The slot remains reserved if the advertising script is blocked or unavailable.
    }
  }, [allowedPage, clientId]);

  if (!allowedPage || !clientId) return null;
  const sizeClass = format === "horizontal" ? "min-h-[90px]" : "min-h-[250px]";
  return <aside aria-label="Advertisement" className={`my-8 ${sizeClass} ${className}`}>
    <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[#697581]">Advertisement</p>
    <ins ref={slotRef} className="adsbygoogle block" style={{ display: "block" }} data-ad-client={clientId} data-ad-format="auto" data-full-width-responsive="true" />
  </aside>;
}
