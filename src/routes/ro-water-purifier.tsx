import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Droplets, Wrench, Filter, ShieldCheck, MessageCircle } from "lucide-react";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export const Route = createFileRoute("/ro-water-purifier")({
  head: () => ({
    meta: [
      { title: `RO Water Purifier Installation, Repair & AMC Service in ${SITE.city} | Buy Kent, Aquaguard, Livpure` },
      { name: "description", content: `Get RO water purifier installed, repaired or serviced in ${SITE.city}. Affordable AMC plans. All brands supported — Kent, Aquaguard, Livpure, HUL Pureit and more.` },
      { property: "og:title", content: `RO Water Purifier Service in ${SITE.city}` },
      { property: "og:description", content: "Sales, installation, repair and AMC for all major RO purifier brands." },
      { name: "keywords", content: "RO water purifier service, RO repair near me, Kent RO service, Aquaguard service, RO AMC plan" },
    ],
    links: [{ rel: "canonical", href: "/ro-water-purifier" }],
  }),
  component: ROPage,
});

const products = [
  { name: "Kent Grand Plus 8L RO", spec: "8 L/hr · Wall Mounted · Multi-stage", price: "₹14,500 – ₹16,000" },
  { name: "Aquaguard Aura UV+UF", spec: "7 L · Countertop · UV+UF+MTDS", price: "₹12,000 – ₹14,000" },
  { name: "Livpure Glo Pro+", spec: "7 L · Wall Mounted · 6-Stage RO+UV", price: "₹9,500 – ₹11,000" },
  { name: "HUL Pureit Copper+", spec: "10 L · RO+UV+MF · Copper Charge", price: "₹15,500 – ₹17,500" },
  { name: "AO Smith X2 UV", spec: "5 L · Wall Mount · 8-Stage Purification", price: "₹17,000 – ₹19,500" },
  { name: "Havells Delite Alkaline", spec: "7 L · RO+UV · Mineralz Tech", price: "₹13,500 – ₹15,500" },
];

const services = [
  { icon: Droplets, name: "RO Installation", price: "₹500 – ₹800", desc: "Professional setup at home or office." },
  { icon: Wrench, name: "RO Repair", price: "₹400 onwards", desc: "All brands, all models — same-day service." },
  { icon: Filter, name: "Filter Change", price: "₹600 – ₹2,500", desc: "Genuine candles, membranes & filters." },
  { icon: ShieldCheck, name: "AMC Plan", price: "₹1,500/year", desc: "Annual maintenance with priority support." },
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
              <div className="inline-block mt-3 px-3 py-1 rounded-md bg-primary/10 text-primary text-sm font-semibold">{p.price}</div>
              <div className="flex gap-2 mt-5">
                <Button asChild size="sm" className="flex-1"><Link to="/book-service">Get a Quote</Link></Button>
                <Button asChild size="sm" variant="whatsapp">
                  <a href={buildWhatsAppLink(`Hi! I'm interested in the ${p.name}. Please share details.`)} target="_blank" rel="noopener noreferrer">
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
              <div className="text-primary font-semibold mt-3">{s.price}</div>
              <Button asChild className="mt-4 w-full"><Link to="/book-service">Book Now</Link></Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
