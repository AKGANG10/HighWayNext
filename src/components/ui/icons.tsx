import {
  Armchair,
  Baby,
  CarFront,
  Clock3,
  Coffee,
  Cookie,
  CookingPot,
  Triangle,
  Croissant,
  CupSoda,
  GlassWater,
  Leaf,
  Citrus,
  Milk,
  Popcorn,
  Sandwich,
  Soup,
  SquareParking,
  Toilet,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { FacilityIcon } from "@/data/facilities";
import type { MenuIcon } from "@/data/menu";

export const menuIcons: Record<MenuIcon, LucideIcon> = {
  coffee: Coffee,
  iced: CupSoda,
  tea: Coffee,
  leaf: Leaf,
  lemon: Citrus,
  puff: Croissant,
  cookie: Cookie,
  sandwich: Sandwich,
  noodles: Soup,
  samosa: Triangle,
  pot: CookingPot,
  popcorn: Popcorn,
  water: GlassWater,
  milk: Milk,
};

export const facilityIcons: Record<FacilityIcon, LucideIcon> = {
  clock: Clock3,
  coffee: Coffee,
  snack: Cookie,
  dine: UtensilsCrossed,
  drive: CarFront,
  seat: Armchair,
  toilet: Toilet,
  parking: SquareParking,
  play: Baby,
};
