import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "1",
    name: "Ethiopia Yirgacheffe",
    description:
      "Washed process coffee with vibrant notes of bergamot, jasmine, and bright lemongrass acidity.",
    price: 1550,
    category: "coffee-beans",
    roastLevel: "light",
    imageUrl:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "2",
    name: "Colombia Huila Reserve",
    description:
      "Smooth balanced cup featuring sweet red apple, caramel, and a juicy citrus finish.",
    price: 1400,
    category: "coffee-beans",
    roastLevel: "medium",
    imageUrl:
      "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "3",
    name: "Brazil Cerrado Mineiro",
    description:
      "Low acidity bean with a rich body, offering creamy milk chocolate and toasted hazelnut notes.",
    price: 1250,
    category: "coffee-beans",
    roastLevel: "medium",
    imageUrl:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "4",
    name: "Kenya AA Nyeri",
    description:
      "Complex and bold African specialty with tart blackcurrant, grapefruit zest, and cane sugar sweetness.",
    price: 1750,
    category: "coffee-beans",
    roastLevel: "light",
    imageUrl:
      "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "5",
    name: "Sumatra Mandheling",
    description:
      "Heavy-bodied dark roast with earthy notes, fresh cedar, spice, and a dark chocolate finish.",
    price: 1350,
    category: "coffee-beans",
    roastLevel: "dark",
    imageUrl:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "6",
    name: "Guatemala Antigua",
    description:
      "Volcanic soil coffee with elegant cocoa nuances, subtle orange blossom, and a spicy kick.",
    price: 1450,
    category: "coffee-beans",
    roastLevel: "medium",
    imageUrl:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "7",
    name: "Costa Rica Tarrazú",
    description:
      "High-altitude beans delivering clean acidity with notes of honey, stone fruit, and green apple.",
    price: 1600,
    category: "coffee-beans",
    roastLevel: "light",
    imageUrl:
      "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "8",
    name: "Night Owl Espresso Blend",
    description:
      "Dark roasted signature blend engineered for espresso. Deep crema, molasses, and dark cocoa body.",
    price: 1300,
    category: "coffee-beans",
    roastLevel: "dark",
    imageUrl:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600&auto=format&fit=crop",
    inStock: true,
  },
  {
    id: "9",
    name: "Ceramic Pour-Over Dripper",
    description:
      "Hand-glazed ceramic V60-style dripper for a clean, bright cup. Fits most mugs and carafes.",
    price: 1200,
    category: "accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1783206695207-aa4deabafa7b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "10",
    name: "Gooseneck Kettle 0.8L",
    description:
      "Stainless steel kettle with a precise, slow-pour spout for even extraction.",
    price: 2100,
    category: "accessories",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1667425508805-76a2c91cfff1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "11",
    name: "Digital Coffee Scale",
    description:
      "0.1 g precision scale with built-in timer. Essential for repeatable brews.",
    price: 1800,
    category: "accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1518757944516-6f13049afe50?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "12",
    name: "Insulated Travel Mug 350ml",
    description:
      "Double-wall vacuum mug that keeps drinks hot for 6 hours. Leak-proof lid.",
    price: 900,
    category: "accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1681876838779-8453972c63f6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "13",
    name: "Burr Coffee Grinder",
    description:
      "Conical burr grinder with 30 grind settings, from espresso fine to French press coarse.",
    price: 6500,
    category: "equipment",
    imageUrl:
      "https://images.unsplash.com/photo-1461988279488-1dac181a78f9?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "14",
    name: "Manual Hand Grinder",
    description:
      "Compact portable grinder with steel burrs. Perfect for travel and camping.",
    price: 3200,
    category: "equipment",
    imageUrl:
      "https://images.unsplash.com/photo-1573066380308-24ff4c273dbc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "15",
    name: "French Press 1L",
    description:
      "Borosilicate glass carafe with a stainless steel frame and fine mesh filter.",
    price: 2400,
    category: "equipment",
    imageUrl:
      "https://images.unsplash.com/photo-1639906512494-dd4a536abc4e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: true,
  },
  {
    id: "16",
    name: "Espresso Machine 15 Bar",
    description:
      "Semi-automatic espresso machine with steam wand for milk drinks. Heats up in 40 seconds.",
    price: 18900,
    category: "equipment",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1752938273607-b1e2804f0fa0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    inStock: false,
  },
];
