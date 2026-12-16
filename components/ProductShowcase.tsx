import ProductImage from "./ProductImage";
import type { Product } from "@/lib/products";

/**
 * Large product visual with labelled callouts and leader lines, in the style of the design reference.
 * Anchors live on each product's `callouts`; adjust them when you swap in real photography.
 */
export default function ProductShowcase({ product, index = 0, priority, className = "" }: { product: Product; index?: number; priority?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-haze/70 to-white blur-2xl" aria-hidden />
      <ProductImage product={product} index={index} priority={priority} sizes="(min-width: 768px) 560px, 90vw" className="absolute inset-[6%]" />

      {/* leader lines */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {product.callouts.map((c) => (
          <line
            key={c.title}
            x1={c.side === "left" ? 36 : 64}
            y1={c.y + 6}
            x2={c.ax}
            y2={c.ay}
            stroke="#7b86a3"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {product.callouts.map((c) => (
        <span
          key={`dot-${c.title}`}
          className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-guava"
          style={{ left: `${c.ax}%`, top: `${c.ay}%` }}
          aria-hidden
        />
      ))}

      {product.callouts.map((c) => (
        <div
          key={c.title}
          className="glass absolute w-[36%] rounded-xl px-3 py-2"
          style={{ top: `${c.y}%`, [c.side]: "0%" }}
        >
          <p className="text-[13px] font-semibold leading-tight text-ink">{c.title}</p>
          <p className="mt-0.5 hidden text-[11px] leading-snug text-steel sm:block">{c.text}</p>
        </div>
      ))}
    </div>
  );
}
