import { Heart, Shield, ShoppingCart, TrendingUp } from "lucide-react";

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Trending Deals",
    description:
      "We track thousands of products daily to bring you the hottest deals on Amazon.",
  },
  {
    icon: Shield,
    title: "Verified Links",
    description:
      "Every affiliate link is manually verified to ensure you land on the correct product page.",
  },
  {
    icon: Heart,
    title: "Made for India",
    description:
      "Built specifically for Indian shoppers with prices in ₹ and products available in India.",
  },
];

export function About() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section
        className="py-16"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, oklch(0.25 0.08 290 / 0.4) 0%, transparent 60%), linear-gradient(135deg, oklch(0.08 0.02 290) 0%, oklch(0.08 0.015 264) 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <ShoppingCart className="w-12 h-12 mx-auto mb-4 text-amber-400" />
          <h1 className="text-4xl font-display font-bold mb-3 text-foreground">
            About BuySmartIndia
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Your trusted companion for finding the best deals across India's top
            e-commerce platform.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-display font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            BuySmartIndia was founded with a simple mission: to help Indian
            consumers find the best products at the best prices without spending
            hours browsing multiple platforms.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We are an affiliate marketing website that aggregates top products
            from Amazon India. When you click our links and make a purchase, we
            may earn a small commission — at no extra cost to you.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="glass rounded-xl p-5 hover:border-amber-400/30 transition-all"
              >
                <f.icon className="w-8 h-8 text-amber-400 mb-3" />
                <h3 className="font-semibold mb-2 text-foreground">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm">{f.description}</p>
              </div>
            ))}
          </div>

          {/* Affiliate Disclosure */}
          <div className="glass rounded-xl p-5 border border-amber-400/20">
            <h3 className="font-semibold text-amber-400 mb-2">
              📋 Affiliate Disclosure
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              BuySmartIndia participates in the Amazon Associates Program. As an
              affiliate, we earn from qualifying purchases. The prices displayed
              are subject to change and may differ from the actual price at the
              time of purchase. Always verify the final price on Amazon before
              purchasing.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
