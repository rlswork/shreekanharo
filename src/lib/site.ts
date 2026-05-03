export const SITE = {
  name: "AquaShield Solutions",
  tagline: "RO Water Purifiers & CCTV Security Systems",
  city: "Jodhpur",
  phone: "+91 98765 43210",
  email: "info@aquashield.in",
  address: "Shop No. 12, Main Market, Jodhpur, Rajasthan",
  hours: "Mon–Sat 9AM–7PM",
  // Replace with actual owner WhatsApp number (country code + number, no +)
  whatsapp: "919876543210",
};

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
