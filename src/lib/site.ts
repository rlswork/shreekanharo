export const SITE = {
  name: "Shree Kanha RO Sale and Service",
  tagline: "RO Water Purifiers, CCTV Security & Plumbing Services",
  city: "Jodhpur",
  phone: "+91 84418 83845",
  email: "shubhamkumawat2u@gmail.com",
  address: "Shop No. 12, Main Market, Jodhpur, Rajasthan",
  hours: "Mon–Sat 9AM–7PM",
  // Owner WhatsApp number (country code + number, no +)
  whatsapp: "918441883845",
};

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
