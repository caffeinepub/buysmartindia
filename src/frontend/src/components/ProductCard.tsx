import { motion } from "motion/react";
import type { Product } from "../backend";
import { PRODUCT_RATINGS } from "../sampleData";

interface ProductCardProps {
  product: Product;
  index?: number;
}

function formatPrice(price: bigint): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price));
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: full }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static star display
          <span key={`f-${i}`} className="text-amber-400 text-sm">
            ★
          </span>
        ))}
        {half && <span className="text-amber-400 text-sm">★</span>}
        {Array.from({ length: empty }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static star display
          <span key={`e-${i}`} className="text-muted-foreground/40 text-sm">
            ★
          </span>
        ))}
      </div>
      <span className="text-xs text-muted-foreground">{rating.toFixed(1)}</span>
    </div>
  );
}

export function ProductCard({ product, index = 1 }: ProductCardProps) {
  const rating = PRODUCT_RATINGS[String(product.id)] ?? 4.3;

  return (
    <motion.div
      data-ocid={`product.item.${index}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="group glass rounded-xl shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-muted/30">
        <img
          src={
            product.imageUrl ||
            `https://picsum.photos/seed/${product.id}/400/300`
          }
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://picsum.photos/seed/${product.id}/400/300`;
          }}
        />
        {/* Overlay glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2">
          {product.name}
        </h3>

        <StarRating rating={rating} />

        <p className="text-muted-foreground text-xs flex-1 line-clamp-2">
          {product.description}
        </p>

        {/* Price badge */}
        <div className="flex items-center justify-between mt-1">
          <span className="text-amber-400 font-bold text-lg">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-muted-foreground bg-muted/50 rounded-full px-2 py-0.5">
            {product.category}
          </span>
        </div>

        {/* Amazon Buy Button */}
        <a
          href={product.amazonUrl || "https://www.amazon.in"}
          target="_blank"
          rel="noreferrer"
          data-ocid={`product.amazon.button.${index}`}
          className="mt-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-bold transition-all duration-200 bg-amber-500 hover:bg-amber-400 text-black shadow-glow-sm hover:shadow-glow-md hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>🛒</span>
          Buy on Amazon
        </a>
      </div>
    </motion.div>
  );
}
