import type { SiteConfig, NavLink } from "../types";

export const siteConfig: SiteConfig = {
  brandName: "Foodie",
  tagline: "Fast & Fresh Delivery",
  description:
    "Delivering fresh and delicious meals to your doorstep. Fast Service | Quality Food | Happy Customers.",
  contact: {
    email: "hello@foodie.com",
    phone: "+251 900 000 000",
    address: "Addis Ababa, Ethiopia",
  },
  social: {
    facebook: "#",
    instagram: "#",
    telegram: "#",
  },
  currencySymbol: "$",
  images: {
    hero: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    about: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
  },
};

export const navLinks: NavLink[] = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];
