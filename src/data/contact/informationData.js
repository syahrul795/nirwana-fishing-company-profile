import { Clock3, ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const informationData = [
  {
    icon: MapPin,
    title: "Alamat",
    value: [
      "Jl. Raya Bendungan Nirwana No. 88,",
      "Tegalsari, Tegal, Jawa Tengah 52132, Indonesia",
    ],
  },

  {
    icon: Phone,
    title: "Telepon",
    value: [
      "+62 281 1234 567",
      "(0281) 1234 567",
    ],
  },

  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: [
      "+62 811 234 567",
    ],
    badge: "Respon Cepat",
    action: {
      text: "Chat WhatsApp",
      icon: MessageCircle,
      link: "https://wa.me/62895635566646?text=Halo%20saya%20tertarik%20dengan%20produk%20Anda",
    },
  },

  {
    icon: Mail,
    title: "Email",
    value: [
      "info@nirwanafishing.com",
      "cs@nirwanafishing.com",
    ],
  },

  {
    icon: Globe,
    title: "Website",
    value: [
      "www.nirwanafishing.com",
    ],
    action: {
      text: "Kunjungi Website",
      icon: ExternalLink,
      link: "#",
    },
  },

  {
    icon: Clock3,
    title: "Jam Operasional",
    value: [
      "Senin - Sabtu : 08.00 - 20.00 WIB",
      "Minggu & Hari Libur : 09.00 - 18.00 WIB",
    ],
  },
];