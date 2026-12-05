import { canonicalUrl } from "@/lib/seo";

export const editorialLead = {
  name: "Jordan Mitchell",
  role: "Canadian Home & Finance Editorial Lead",
  url: canonicalUrl("/about#editorial-lead"),
  bio: "Jordan leads Home Logic's Canadian home and finance guides, bringing together practical homeowner questions and source-based research. The editorial team checks province-specific details and links readers to authoritative Canadian resources so they can verify current requirements.",
} as const;
