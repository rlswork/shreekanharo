import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Droplets, Wrench, Filter, ShieldCheck, MessageCircle } from "lucide-react";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export const Route = createFileRoute("/ro-water-purifier")({
  head: () => ({
    meta: [
      { title: `RO Water Purifier Installation & Repair in ${SITE.city}` },
      { name: "description", content: `Get RO water purifier installed, repaired or serviced in ${SITE.city}. Affordable AMC plans. Kent, Aquaguard, Livpure, HUL Pureit and more.` },
      { property: "og:title", content: `RO Water Purifier Service in ${SITE.city}` },
      { property: "og:description", content: "Sales, installation, repair and AMC for all major RO purifier brands." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/ro-water-purifier" },
      { name: "keywords", content: "RO water purifier service, RO repair near me, Kent RO service, Aquaguard service, RO AMC plan" },
    ],
    links: [{ rel: "canonical", href: "https://shreekanharo.lovable.app/ro-water-purifier" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: `RO Water Purifier Installation, Repair & AMC in ${SITE.city}`,
          serviceType: ["RO Installation", "RO Repair", "Filter Change", "RO AMC"],
          description: `Sales, installation, repair and AMC for Kent, Aquaguard, Livpure, HUL Pureit, AO Smith and Havells RO water purifiers in ${SITE.city}.`,
          areaServed: SITE.city,
          brand: ["Kent", "Aquaguard", "Livpure", "HUL Pureit", "AO Smith", "Havells"],
          provider: {
            "@type": "LocalBusiness",
            name: SITE.name,
            telephone: SITE.phone,
            email: SITE.email,
            address: { "@type": "PostalAddress", streetAddress: SITE.address, addressLocality: SITE.city, addressCountry: "IN" },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Product",
              name: p.name,
              brand: { "@type": "Brand", name: p.name.split(" ")[0] },
              description: p.spec,
              category: "RO Water Purifier",
            },
          })),
        }),
      },
    ],
  }),
  component: ROPage,
});

const products = [
  { name: "Kent Grand Plus 8L RO", spec: "8 L/hr · Wall Mounted · Multi-stage" },
  { name: "Aquaguard Aura UV+UF", spec: "7 L · Countertop · UV+UF+MTDS" },
  { name: "Livpure Glo Pro+", spec: "7 L · Wall Mounted · 6-Stage RO+UV" },
  { name: "HUL Pureit Copper+", spec: "10 L · RO+UV+MF · Copper Charge" },
  { name: "AO Smith X2 UV", spec: "5 L · Wall Mount · 8-Stage Purification" },
  { name: "Havells Delite Alkaline", spec: "7 L · RO+UV · Mineralz Tech" },
];

const services = [
  { icon: Droplets, name: "RO Installation", desc: "Professional setup at home or office." },
  { icon: Wrench, name: "RO Repair", desc: "All brands, all models — same-day service." },
  { icon: Filter, name: "Filter Change", desc: "Genuine candles, membranes & filters." },
  { icon: ShieldCheck, name: "AMC Plan", desc: "Annual maintenance with priority support." },
];

function ROPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
          RO WATER PURIFIERS
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
          RO Water Purifier — <span className="text-gradient">Sales, Installation & Service</span>
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
          Get pure, safe drinking water with our range of RO purifiers and professional installation service in {SITE.city}.
        </p>
      </section>

      {/* Products */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-2">Featured RO Purifiers</h2>
        <p className="text-muted-foreground mb-8">Top brands — best prices in {SITE.city}.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.name} className="glass-card rounded-2xl p-6 hover:border-primary/60 transition-all hover:-translate-y-1">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-primary-glow/10 mb-4 flex items-center justify-center grid-bg">
                <Droplets className="w-16 h-16 text-primary" />
              </div>
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.spec}</p>
              
              <div className="flex gap-2 mt-5">
                <Button asChild size="sm" className="flex-1"><Link to="/book-service">Get a Quote</Link></Button>
                <Button asChild size="sm" variant="whatsapp" aria-label={`WhatsApp us about ${p.name}`}>
                  <a href={buildWhatsAppLink(`Hi! I'm interested in the ${p.name}. Please share details.`)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp us about ${p.name}`}>
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold mb-2">RO Services</h2>
        <p className="text-muted-foreground mb-8">Transparent pricing. No hidden charges.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.name} className="glass-card rounded-2xl p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center text-primary mb-4">
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">{s.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              
              <Button asChild className="mt-4 w-full"><Link to="/book-service">Book Now</Link></Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
