import {
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ProductGrid } from "../components/ProductGrid";
import { useAllProducts } from "../hooks/useQueries";

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  accent = false,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  accent?: boolean;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div
          className={`p-2 rounded-lg ${accent ? "bg-amber-400/10" : "bg-primary/10"}`}
        >
          <Icon
            className={`w-5 h-5 ${accent ? "text-amber-400" : "text-primary"}`}
          />
        </div>
        <h2 className="text-2xl font-display font-bold text-foreground">
          {title}
        </h2>
      </div>
      <p className="text-muted-foreground text-sm ml-14">{subtitle}</p>
    </div>
  );
}

const TRUST_CARDS = [
  {
    icon: ShieldCheck,
    title: "Amazon Verified Products",
    description:
      "Every product links directly to official Amazon listings — no fake or counterfeit items.",
    glow: "glow-orange",
  },
  {
    icon: Sparkles,
    title: "Best Deals Curated Daily",
    description:
      "Our team hand-picks the hottest deals and trending products so you never miss a bargain.",
    glow: "glow-purple",
  },
  {
    icon: Lock,
    title: "Fast & Secure Checkout on Amazon",
    description:
      "All purchases are processed directly on Amazon's secure, trusted checkout system.",
    glow: "glow-orange",
  },
];

export function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: allProducts = [], isLoading } = useAllProducts();

  const trending = allProducts.filter((p) => p.section === "trending");
  const gadgets = allProducts.filter((p) => p.section === "gadgets");
  const deals = allProducts.filter((p) => p.section === "deals");

  const filteredTrending = searchQuery
    ? trending.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : trending;

  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "480px" }}
        data-ocid="hero.section"
      >
        {/* Animated gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, oklch(0.25 0.08 290 / 0.6) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, oklch(0.2 0.06 264 / 0.7) 0%, transparent 50%), linear-gradient(135deg, oklch(0.06 0.02 290) 0%, oklch(0.08 0.015 264) 50%, oklch(0.06 0.01 230) 100%)",
          }}
        />

        {/* Glowing orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="orb-1 absolute top-[-80px] left-[-60px] w-[400px] h-[400px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.55 0.22 290 / 0.25) 0%, transparent 70%)",
            }}
          />
          <div
            className="orb-2 absolute bottom-[-100px] right-[-80px] w-[500px] h-[500px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.73 0.17 55 / 0.18) 0%, transparent 70%)",
            }}
          />
          <div
            className="orb-3 absolute top-[30%] left-[55%] w-[300px] h-[300px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.5 0.15 220 / 0.15) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative container mx-auto px-4 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-semibold text-amber-400 border border-amber-400/20 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              🇮🇳 Curated for Indian Shoppers
            </motion.span>

            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight mb-5">
              <span className="text-gradient-white">Smart Products.</span>
              <br />
              <span className="text-gradient-orange">Smarter Buying.</span>
            </h1>

            <p className="text-lg text-foreground/70 mb-10 max-w-xl mx-auto leading-relaxed">
              Discover trending Amazon gadgets and deals curated for you.
            </p>

            {/* Search */}
            <div className="max-w-lg mx-auto relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-ocid="hero.search_input"
                className="w-full pl-12 pr-4 py-3.5 rounded-full glass border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-400/50 focus:shadow-glow-sm text-sm transition-all"
              />
            </div>

            {/* CTA */}
            <motion.a
              href="#trending"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-3.5 rounded-full shadow-glow-md hover:shadow-glow-md transition-all duration-200 hover:scale-105 active:scale-95"
              data-ocid="hero.primary_button"
            >
              Shop Now →
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-border/30 bg-secondary/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-center">
            {[
              { value: "500+", label: "Products" },
              { value: "2M+", label: "Happy Shoppers" },
              { value: "Daily", label: "Deals Updated" },
              { value: "100%", label: "Verified Links" },
            ].map(({ value, label }) => (
              <div key={label}>
                <span className="font-display font-bold text-amber-400 text-xl">
                  {value}
                </span>{" "}
                <span className="text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Products ── */}
      <section id="trending" className="container mx-auto px-4 py-16">
        <SectionHeader
          icon={TrendingUp}
          title="Trending Products"
          subtitle="Hot picks that everyone is buying right now"
          accent
        />
        <ProductGrid
          products={searchQuery ? filteredTrending : trending}
          isLoading={isLoading}
          ocidPrefix="trending"
        />
      </section>

      {/* ── Best Gadgets ── */}
      <section className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            icon={Zap}
            title="Best Gadgets"
            subtitle="Top-rated tech and accessories for your lifestyle"
          />
          <ProductGrid
            products={gadgets}
            isLoading={isLoading}
            ocidPrefix="gadgets"
          />
        </div>
      </section>

      {/* ── Why Trust Us ── */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-foreground mb-3">
            Why Trust Us?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            We make it simple to find genuine deals from India's most trusted
            retailer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass rounded-2xl p-7 flex flex-col gap-4 hover:border-amber-400/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                <card.icon className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground">
                {card.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Daily Deals ── */}
      <section className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            icon={Tag}
            title="Daily Deals"
            subtitle="Limited time offers — grab them before they're gone!"
            accent
          />
          <ProductGrid
            products={deals}
            isLoading={isLoading}
            ocidPrefix="deals"
          />
        </div>
      </section>
    </main>
  );
}
