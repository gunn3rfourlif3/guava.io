import Image from "next/image";
import DeviceArt from "./DeviceArt";
import type { Product } from "@/lib/products";

type Props = { product: Product; index?: number; className?: string; sizes?: string; priority?: boolean };

/** Shows the product photo when one exists, otherwise the vector placeholder. */
export default function ProductImage({ product, index = 0, className = "", sizes = "400px", priority }: Props) {
  const src = product.images?.[index];
  if (!src) return <DeviceArt kind={product.art} className={className} />;
  return (
    <div className={`relative ${className}`}>
      <Image src={src} alt={`${product.name}${index ? `, view ${index + 1}` : ""}`} fill sizes={sizes} priority={priority} className="object-contain" />
    </div>
  );
}
