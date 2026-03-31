import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "../backend";
import { ProductCard } from "./ProductCard";

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4"];

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  emptyMessage?: string;
  ocidPrefix?: string;
}

export function ProductGrid({
  products,
  isLoading,
  emptyMessage = "No products found.",
  ocidPrefix = "product",
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {SKELETON_KEYS.map((key) => (
          <div
            key={key}
            className="rounded-lg border border-border overflow-hidden"
            data-ocid={`${ocidPrefix}.loading_state`}
          >
            <Skeleton className="h-48 w-full" />
            <div className="p-4 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-5 w-1/3" />
              <div className="flex gap-2">
                <Skeleton className="h-8 flex-1" />
                <Skeleton className="h-8 flex-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div
        className="text-center py-12 text-muted-foreground"
        data-ocid={`${ocidPrefix}.empty_state`}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
      data-ocid={`${ocidPrefix}.list`}
    >
      {products.map((p, i) => (
        <ProductCard key={String(p.id)} product={p} index={i + 1} />
      ))}
    </div>
  );
}
