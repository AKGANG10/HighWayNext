/**
 * DEMO MENU — [VERIFY MENU] [VERIFY PRICE]
 *
 * Highway Nest has not yet supplied its menu. These items and prices are
 * placeholders so the menu → cart → WhatsApp journey can be demonstrated.
 * They are labelled as a demo on every screen while MENU_IS_DEMO is true.
 * Replace this list with the real menu and set MENU_IS_DEMO to false.
 */
export const MENU_IS_DEMO = true;

export const menuCategories = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea" },
  { id: "snacks", label: "Snacks" },
  { id: "food", label: "Food" },
  { id: "beverages", label: "Beverages" },
] as const;

export type MenuCategoryId = Exclude<(typeof menuCategories)[number]["id"], "all">;

export type MenuIcon =
  | "coffee"
  | "iced"
  | "tea"
  | "leaf"
  | "lemon"
  | "puff"
  | "cookie"
  | "sandwich"
  | "noodles"
  | "samosa"
  | "pot"
  | "popcorn"
  | "water"
  | "milk";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  /** Price in INR. Demo value until verified. */
  price: number;
  icon: MenuIcon;
  /** Photo path in /public. Currently stock placeholders (see media.ts) — replace with real photos of each item. */
  image?: string;
  tags?: string[];
  available: boolean;
  featured?: boolean;
};

export const menu: MenuItem[] = [
  // Coffee
  { id: "filter-coffee", name: "Filter Coffee", category: "coffee", description: "Strong decoction, frothy milk, poured tall the South Indian way.", price: 40, icon: "coffee", image: "/photos/menu/filter-coffee.jpg", tags: ["Hot"], available: true, featured: true },
  { id: "cappuccino", name: "Cappuccino", category: "coffee", description: "Espresso with steamed milk and a soft foam cap.", price: 90, icon: "coffee", image: "/photos/menu/cappuccino.jpg", tags: ["Hot"], available: true },
  { id: "cafe-latte", name: "Café Latte", category: "coffee", description: "Smooth, milky and easy for the long drive.", price: 100, icon: "coffee", image: "/photos/menu/cafe-latte.jpg", tags: ["Hot"], available: true },
  { id: "black-coffee", name: "Black Coffee", category: "coffee", description: "No milk, no sugar — just a clean wake-up.", price: 60, icon: "coffee", image: "/photos/menu/black-coffee.jpg", tags: ["Hot"], available: true },
  { id: "cold-coffee", name: "Cold Coffee", category: "coffee", description: "Chilled, blended and built for hot afternoons.", price: 110, icon: "iced", image: "/photos/menu/cold-coffee.jpg", tags: ["Iced"], available: true, featured: true },

  // Tea
  { id: "masala-chai", name: "Masala Chai", category: "tea", description: "Spiced milk tea, brewed strong with ginger and cardamom.", price: 30, icon: "tea", image: "/photos/menu/masala-chai.jpg", tags: ["Hot"], available: true, featured: true },
  { id: "ginger-tea", name: "Ginger Tea", category: "tea", description: "A sharp, warming cup for the night stretch.", price: 30, icon: "tea", image: "/photos/menu/ginger-tea.jpg", tags: ["Hot"], available: true },
  { id: "lemon-tea", name: "Lemon Tea", category: "tea", description: "Light black tea with a squeeze of lemon.", price: 35, icon: "lemon", image: "/photos/menu/lemon-tea.jpg", tags: ["Hot"], available: true },
  { id: "green-tea", name: "Green Tea", category: "tea", description: "Gentle and clean — a lighter break.", price: 50, icon: "leaf", image: "/photos/menu/green-tea.jpg", tags: ["Hot"], available: true },

  // Snacks
  { id: "veg-samosa", name: "Veg Samosa", category: "snacks", description: "Crisp pastry, spiced potato filling, chutney on the side.", price: 30, icon: "samosa", image: "/photos/menu/veg-samosa.jpg", tags: ["Quick grab"], available: true, featured: true },
  { id: "veg-puff", name: "Veg Puff", category: "snacks", description: "Flaky, buttery layers with a spiced vegetable centre.", price: 35, icon: "puff", image: "/photos/menu/veg-puff.jpg", tags: ["Quick grab"], available: true },
  { id: "onion-pakoda", name: "Onion Pakoda", category: "snacks", description: "Crunchy fritters made for chai.", price: 60, icon: "pot", image: "/photos/menu/onion-pakoda.jpg", available: true },
  { id: "cookies", name: "Cookies", category: "snacks", description: "A pack for the road.", price: 40, icon: "cookie", image: "/photos/menu/cookies.jpg", tags: ["Quick grab"], available: true },
  { id: "popcorn", name: "Masala Popcorn", category: "snacks", description: "Light, spiced and easy to share in the car.", price: 50, icon: "popcorn", image: "/photos/menu/popcorn.jpg", available: true },

  // Food
  { id: "veg-sandwich", name: "Veg Sandwich", category: "food", description: "Fresh vegetables, green chutney, toasted bread.", price: 80, icon: "sandwich", image: "/photos/menu/veg-sandwich.jpg", available: true, featured: true },
  { id: "paneer-sandwich", name: "Grilled Paneer Sandwich", category: "food", description: "Spiced paneer, grilled until golden.", price: 120, icon: "sandwich", image: "/photos/menu/paneer-sandwich.jpg", available: true },
  { id: "masala-maggi", name: "Masala Maggi", category: "food", description: "The highway classic — hot, quick and comforting.", price: 70, icon: "noodles", image: "/photos/menu/masala-maggi.jpg", available: true },
  { id: "veg-noodles", name: "Veg Noodles", category: "food", description: "Wok-tossed noodles with crunchy vegetables.", price: 110, icon: "noodles", image: "/photos/menu/veg-noodles.jpg", available: true },

  // Beverages
  { id: "water-1l", name: "Mineral Water (1 L)", category: "beverages", description: "Sealed bottle for the journey.", price: 20, icon: "water", image: "/photos/menu/water-1l.jpg", tags: ["Quick grab"], available: true },
  { id: "lime-soda", name: "Fresh Lime Soda", category: "beverages", description: "Sweet, salted or both — fizzy and fresh.", price: 60, icon: "lemon", image: "/photos/menu/lime-soda.jpg", tags: ["Iced"], available: true, featured: true },
  { id: "buttermilk", name: "Buttermilk", category: "beverages", description: "Cool, lightly spiced chaas.", price: 30, icon: "milk", image: "/photos/menu/buttermilk.jpg", available: true },
  { id: "badam-milk", name: "Badam Milk", category: "beverages", description: "Chilled almond milk with a hint of saffron.", price: 70, icon: "milk", image: "/photos/menu/badam-milk.jpg", tags: ["Iced"], available: true },
];

export const menuById = new Map(menu.map((item) => [item.id, item]));
export const featuredMenu = menu.filter((item) => item.featured);
