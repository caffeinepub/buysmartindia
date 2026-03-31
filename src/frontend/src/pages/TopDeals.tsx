import { Tag } from "lucide-react";
import { ProductGrid } from "../components/ProductGrid";
import { useAllProducts } from "../hooks/useQueries";

export function TopDeals() {
  const { data: allProducts = [], isLoading } = useAllProducts();

  const sorted = [...allProducts].sort(
    (a, b) => Number(a.price) - Number(b.price),
  );

  return (
    <main className="bg-background min-h-screen">
      {/* Header Banner */}
      <section
        className="py-14 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, oklch(0.73 0.17 55 / 0.2) 0%, transparent 60%), linear-gradient(135deg, oklch(0.08 0.02 40) 0%, oklch(0.08 0.015 264) 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 mb-4">
            <Tag className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 text-foreground">
            Top Deals
          </h1>
          <p className="text-muted-foreground">
            Best value products sorted by lowest price first
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground text-sm">
            {sorted.length} products found
          </p>
          <span className="text-xs text-muted-foreground glass rounded-full px-3 py-1">
            Sorted: Lowest Price First
          </span>
        </div>
        <ProductGrid
          products={sorted}
          isLoading={isLoading}
          ocidPrefix="topdeals"
        />
      </div>
    </main>
  );
}
