import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Camera, MessageCircle, Video, ShieldCheck } from "lucide-react";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export const Route = createFileRoute("/cctv-camera")({
  head: () => ({
    meta: [
      { title: `CCTV Camera Installation & Repair in ${SITE.city} | Hikvision, CP Plus, Dahua` },
      { name: "description", content: `Professional CCTV security camera installation and repair in ${SITE.city}. HD cameras, DVR/NVR setup. Free site survey. Book now!` },
      { property: "og:title", content: `CCTV Camera Installation in ${SITE.city}` },
      { property: "og:description", content: "Bullet, Dome, PTZ and IP cameras. Hikvision, CP Plus, Dahua." },
      { name: "keywords", content: "CCTV installation cost, CCTV camera installation, Hikvision dealer, CP Plus, security camera repair" },
    ],
    links: [{ rel: "canonical", href: "/cctv-camera" }],
  }),
  component: CCTVPage,
});

const products = [
  { name: "Hikvision 2MP Dome Camera", spec: "Indoor · IR Night Vision · Plastic", price: "₹1,800 / piece" },
  { name: "CP Plus 4MP Bullet Camera", spec: "Outdoor · IP66 · 30m IR", price: "₹2,500 / piece" },
  { name: "Dahua 8MP 4K PTZ Camera", spec: "360° · Optical Zoom · Smart Tracking", price: "₹12,000 / piece" },
  { name: "4-Channel DVR + 1TB HDD", spec: "Hybrid · H.265+ · Mobile View", price: "₹4,500" },
  { name: "8-Channel NVR System", spec: "PoE · 4K Recording · Cloud", price: "₹7,500" },
  { name: "Full CCTV Package (4 Cam + DVR)", spec: "Cameras + DVR + Cables + Install", price: "₹12,000" },
];

const services = [
  { icon: Camera, name: "CCTV Installation", price: "₹500/cam onwards", desc: "Homes, shops, offices, warehouses." },
  { icon: Video, name: "DVR/NVR Setup", price: "₹800 – ₹1,500", desc: "Configuration, mobile app & cloud setup." },
  { icon: ShieldCheck, name: "AMC Plan", price: "₹2,500/year", desc: "Yearly maintenance for full system." },
  { icon: Camera, name: "Free Site Survey", price: "FREE", desc: "On-site visit & quote — no charges." },
];

function CCTVPage() {
  return (
    <div className="pt-24">
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
          CCTV SECURITY CAMERAS
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
          CCTV Security Camera Systems — <span className="text-gradient">Supply, Installation & Maintenance</span>
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
          Protect your home, shop, and office with professional-grade CCTV surveillance systems in {SITE.city}.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-2">Featured CCTV Products</h2>
        <p className="text-muted-foreground mb-8">Genuine products with manufacturer warranty.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.name} className="glass-card rounded-2xl p-6 hover:border-primary/60 transition-all hover:-translate-y-1">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-secondary to-card mb-4 flex items-center justify-center grid-bg">
                <Camera className="w-16 h-16 text-primary" />
              </div>
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.spec}</p>
              <div className="inline-block mt-3 px-3 py-1 rounded-md bg-primary/10 text-primary text-sm font-semibold">{p.price}</div>
              <div className="flex gap-2 mt-5">
                <Button asChild size="sm" className="flex-1"><Link to="/book-service">Get a Quote</Link></Button>
                <Button asChild size="sm" variant="whatsapp">
                  <a href={buildWhatsAppLink(`Hi! I'm interested in ${p.name}. Please share details.`)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold mb-2">CCTV Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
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
