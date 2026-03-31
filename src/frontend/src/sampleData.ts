import type { Product } from "./backend";

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: BigInt(1),
    name: "Wireless Noise-Cancelling Earbuds",
    description:
      "Premium TWS earbuds with active noise cancellation, 30hr battery life and IPX5 water resistance.",
    price: BigInt(2499),
    category: "electronics",
    section: "trending",
    imageUrl:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
    amazonUrl: "https://amzn.to/4823uec",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(2),
    name: "Smart Fitness Watch Pro",
    description:
      "Advanced health tracking with GPS, SpO2 monitor, 7-day battery and AMOLED display.",
    price: BigInt(3999),
    category: "electronics",
    section: "trending",
    imageUrl:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",
    amazonUrl: "https://amzn.to/41FMczU",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(3),
    name: "Mechanical Gaming Keyboard",
    description:
      "RGB mechanical keyboard with blue switches, anti-ghosting and durable aluminium frame.",
    price: BigInt(2199),
    category: "accessories",
    section: "trending",
    imageUrl:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
    amazonUrl: "https://amzn.to/41q2flz",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(4),
    name: "Portable Bluetooth Speaker 360°",
    description:
      "360° surround sound with 20hr playtime, IPX7 waterproof and deep bass radiator.",
    price: BigInt(1799),
    category: "electronics",
    section: "trending",
    imageUrl:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    amazonUrl: "https://amzn.to/4sRg1ty",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(5),
    name: "USB-C Fast Charger 65W",
    description:
      "GaN 65W multi-port fast charger compatible with laptops, phones and tablets.",
    price: BigInt(1299),
    category: "accessories",
    section: "gadgets",
    imageUrl:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80",
    amazonUrl: "https://amzn.to/4m35xEI",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(6),
    name: "Laptop Stand Aluminium",
    description:
      "Ergonomic adjustable aluminium laptop stand, compatible with MacBook and all 10–17 inch laptops.",
    price: BigInt(1499),
    category: "accessories",
    section: "gadgets",
    imageUrl:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    amazonUrl: "https://amzn.to/47xLFDA",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(7),
    name: "Smart LED Desk Lamp",
    description:
      "Touch-controlled LED lamp with 5 brightness levels, USB charging port and eye-care technology.",
    price: BigInt(999),
    category: "home",
    section: "gadgets",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
    amazonUrl: "https://amzn.to/3NXMXBh",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(8),
    name: "Wireless Gaming Mouse",
    description:
      "High-precision 16000 DPI wireless gaming mouse with RGB lighting and 70hr battery life.",
    price: BigInt(2799),
    category: "accessories",
    section: "gadgets",
    imageUrl:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80",
    amazonUrl: "https://amzn.to/4s4zN3a",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(9),
    name: "Power Bank 20000mAh",
    description:
      "Slim 20000mAh power bank with 22.5W fast charging, dual USB-A and USB-C ports.",
    price: BigInt(1599),
    category: "accessories",
    section: "deals",
    imageUrl:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&q=80",
    amazonUrl: "https://amzn.to/484UR2s",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(10),
    name: "Smart Home Security Camera",
    description:
      "1080p WiFi indoor security camera with night vision, motion alerts and two-way audio.",
    price: BigInt(2199),
    category: "home",
    section: "deals",
    imageUrl:
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=400&q=80",
    amazonUrl: "https://amzn.to/4bTajzP",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(11),
    name: "Premium Hair Dryer 2200W",
    description:
      "Professional 2200W ionic hair dryer with 3 heat settings, cool shot and folding handle.",
    price: BigInt(1199),
    category: "grooming",
    section: "deals",
    imageUrl:
      "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&q=80",
    amazonUrl: "https://amzn.to/47vbYdF",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
  {
    id: BigInt(12),
    name: "Anti-Theft Laptop Backpack",
    description:
      "30L water-resistant backpack with USB charging port, hidden pockets and laptop compartment.",
    price: BigInt(1899),
    category: "bags",
    section: "deals",
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
    amazonUrl: "https://amzn.to/4dTDPYL",
    flipkartUrl: "",
    createdAt: BigInt(0),
  },
];

// Frontend-only ratings (not stored in backend)
export const PRODUCT_RATINGS: Record<string, number> = {
  "1": 4.5,
  "2": 4.6,
  "3": 4.3,
  "4": 4.4,
  "5": 4.7,
  "6": 4.5,
  "7": 4.2,
  "8": 4.8,
  "9": 4.4,
  "10": 4.3,
  "11": 4.1,
  "12": 4.6,
};
