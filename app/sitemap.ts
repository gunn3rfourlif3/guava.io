import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/shop`, priority: 0.9 },
    ...["delivery", "warranty-returns", "contact", "privacy"].map((p) => ({ url: `${siteUrl}/${p}`, priority: 0.4 })),
    ...products.map((p) => ({ url: `${siteUrl}/shop/${p.slug}`, priority: 0.8 })),
  ];
}
