import type { MetadataRoute } from "next";

const BASE = "https://bams.bj";
const PATHS = [
  "", "/offres", "/offres/conciergerie", "/offres/facility-management", "/offres/evenementiel",
  "/comment-ca-marche", "/demande", "/suivi", "/faq", "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
