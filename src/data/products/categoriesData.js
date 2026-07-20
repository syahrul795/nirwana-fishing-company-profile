import {
  LayoutGrid,
  Fish,
  CircleDot,
  Package,
  ShoppingBag,
  Briefcase,
  FishingRod,
} from "lucide-react";

export const categories = [
  {
    id: 1,
    category: "Semua",
    value: "semua",
    icon: LayoutGrid,
  },

  {
    id: 2,
    category: "Joran",
    value: "joran",
    icon: FishingRod,
  },

  {
    id: 3,
    category: "Reel",
    value: "reel",
    icon: CircleDot,
  },

  {
    id: 4,
    category: "Senar",
    value: "senar",
    icon: Package,
  },

  {
    id: 5,
    category: "Umpan",
    value: "umpan",
    icon: Fish,
  },

  {
    id: 6,
    category: "Aksesoris",
    value: "aksesoris",
    icon: ShoppingBag,
  },

  {
    id: 7,
    category: "Tas Pancing",
    value: "tas-pancing",
    icon: Briefcase,
  },
];