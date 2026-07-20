import { Globe, Mail, MapPin, Phone } from "lucide-react";

export const footerData = {
  description:
    "Toko perlengkapan memancing terpercaya yang menyediakan produk berkualitas dengan harga terbaik dan pelayanan terbaik untuk Anda.",

  menus: [
    {
      id: 1,
      title: "Home",
      path: "/",
    },
    {
      id: 2,
      title: "About",
      path: "/about",
    },
    {
      id: 3,
      title: "Products",
      path: "/products",
    },
    {
      id: 4,
      title: "Gallery",
      path: "/gallery",
    },
    {
      id: 5,
      title: "Contact",
      path: "/contact",
    },
  ],

  products: [
    {
      id: 1,
      title: "Joran",
    },
    {
      id: 2,
      title: "Reel",
    },
    {
      id: 3,
      title: "Senar",
    },
    {
      id: 4,
      title: "Kail",
    },
    {
      id: 5,
      title: "Aksesoris",
    },
    {
      id: 6,
      title: "Umpan",
    },
  ],

  contacts: [
    {
      id: 1,
      icon: MapPin,
      title: "Alamat",
      value:
        "Jl. Raya Bendungan Nirwana No. 88,\nTegalsari, Tegal, Jawa Tengah 52132,\nIndonesia",
    },
    {
      id: 2,
      icon: Phone,
      title: "Telepon",
      value: "+62 281 1234 567",
    },
    {
      id: 3,
      icon: Mail,
      title: "Email",
      value: "info@nirwanafishing.com",
    },
    {
      id: 4,
      icon: Globe,
      title: "Website",
      value: "www.nirwanafishing.com",
    },
  ],

  socials: [
    {
      id: 1,
      image: "/images/facebook.webp",
      link: "#",
    },
    {
      id: 2,
      image: "/images/instagram.webp",
      link: "#",
    },
    {
      id: 3,
      image: "/images/youtube.webp",
      link: "#",
    },
    {
      id: 4,
      image: "/images/tiktok.webp",
      link: "#",
    },
  ],
};