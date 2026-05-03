export const SITE = {
  name: "Shree Kanha RO Sale and Service",
  tagline: "RO Water Purifiers, CCTV Security & Plumbing Services",
  city: "Jaipur",
  phone: "+91 84418 83845",
  email: "shubhamkumawat2u@gmail.com",
  address: "Manglam City, Hathoj, Jaipur, Rajasthan",
  hours: "All 7 Days 7AM–10PM",
  // Owner WhatsApp number (country code + number, no +)
  whatsapp: "918441883845",
  instagram: "sk_ro_sale__service",
  instagramUrl: "https://instagram.com/sk_ro_sale__service",
};

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
