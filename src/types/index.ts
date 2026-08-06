export interface MenuItem {
  id: number;
  image: string;
  name: string;
  description: string;
  price: number;
  rating: number; // decimal allowed, e.g. 4.8 — do NOT use with "⭐".repeat()
  category: "pizza" | "burger" | "pasta" | "drink" | "dessert";
}

export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  avatar: string;
  name: string;
  role: string;
  quote: string;
  rating: number; // whole number 1-5 — safe to use with "⭐".repeat()
}

export interface NavLink {
  label: string;
  path: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    telegram?: string;
  };
  currencySymbol: string;
  images: {
    hero: string;
    about: string;
  };
}
