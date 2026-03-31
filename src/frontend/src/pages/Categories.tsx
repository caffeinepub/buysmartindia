import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { ProductGrid } from "../components/ProductGrid";
import { useAllProducts } from "../hooks/useQueries";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "electronics", label: "Electronics" },
  { id: "accessories", label: "Accessories" },
  { id: "bags", label: "Bags" },
  { id: "grooming", label: "Grooming" },
  { id: "home", label: "Home" },
];

export function Categories() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: allProducts = [], isLoading } = useAllProducts();

  const filtered =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <main className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-10">
        <h1
          className="text-3xl font-display font-bold mb-2"
          data-ocid="categories.page"
        >
          Product Categories
        </h1>
        <p className="text-muted-foreground mb-6">
          Browse products by category
        </p>

        <div className="flex flex-wrap gap-2 mb-8" data-ocid="categories.tab">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              data-ocid={`categories.${cat.id}.tab`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat.id
                  ? "bg-amber-500 text-black border-amber-500 shadow-glow-sm"
                  : "glass text-foreground/70 border-border/50 hover:border-amber-400/40 hover:text-amber-400"
              }`}
            >
              {cat.label}
              {activeCategory === cat.id && (
                <Badge className="ml-2 bg-black/30 text-black text-xs">
                  {filtered.length}
                </Badge>
              )}
            </button>
          ))}
        </div>

        <ProductGrid
          products={filtered}
          isLoading={isLoading}
          emptyMessage="No products in this category."
          ocidPrefix="categories"
        />
      </div>
    </main>
  );
}
