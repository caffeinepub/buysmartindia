# BuySmartIndia

## Current State
Full-stack affiliate site. Backend: Motoko actor with Product CRUD (includes flipkartUrl field). Frontend: React/Tailwind, light blue theme, 6 pages (Home, Categories, Top Deals, About, Contact, Admin), ProductCard shows both Amazon+Flipkart buttons, 8 sample products.

## Requested Changes (Diff)

### Add
- Premium dark theme (dark bg, glassmorphism cards, gradient glow)
- Animated gradient glowing hero background
- "Why Trust Us" section (3 cards: Amazon Verified Products, Best Deals Curated Daily, Fast & Secure Checkout on Amazon)
- 12 placeholder products with real Amazon affiliate links in amazonUrl
- Fade-in card animations, hover zoom on product images
- Star rating on product cards (static 4-5 star placeholder)
- Amazon affiliate disclaimer in footer

### Modify
- Hero headline: "Smart Products. Smarter Buying."
- Hero subheadline: "Discover trending Amazon gadgets and deals curated for you."
- Hero CTA: "Shop Now"
- ProductCard: only "Buy on Amazon" button (opens in new tab), remove Flipkart button
- sampleData.ts: 12 products with affiliate links below
- Dark theme throughout (navbar, footer, pages)
- Footer disclaimer: "This site contains Amazon affiliate links. We may earn a commission when you purchase through our links at no extra cost to you."

### Remove
- Flipkart buy button from ProductCard
- Light theme

## Implementation Plan
1. index.css + tailwind.config.js: dark theme tokens, glassmorphism utilities
2. sampleData.ts: 12 placeholder products with these Amazon affiliate links: https://amzn.to/4823uec, https://amzn.to/41FMczU, https://amzn.to/41q2flz, https://amzn.to/4sRg1ty, https://amzn.to/4m35xEI, https://amzn.to/47xLFDA, https://amzn.to/3NXMXBh, https://amzn.to/4s4zN3a, https://amzn.to/484UR2s, https://amzn.to/4bTajzP, https://amzn.to/47vbYdF, https://amzn.to/4dTDPYL
3. Home.tsx: animated dark gradient hero, product grid, Why Trust Us section
4. ProductCard.tsx: glass card, Amazon-only button, star rating, hover zoom, fade-in
5. Navbar.tsx + Footer.tsx: dark theme, updated disclaimer
6. Other pages: apply dark theme consistency
