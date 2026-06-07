import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Flame, Wrench, Droplets, Bath, ShowerHead, Pipette,
  CheckCircle2, MessageCircle, ArrowRight,
} from "lucide-react";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export const Route = createFileRoute("/plumbing")({
  head: () => ({
    meta: [
      { title: `Plumber & Geyser Service in ${SITE.city}` },
      { name: "description", content: `Expert plumbing services in ${SITE.city} — geyser installation & repair, tap and pipe leakage fix, bathroom fittings, drain cleaning and water tank cleaning.` },
      { property: "og:title", content: `Plumbing & Geyser Services in ${SITE.city}` },
      { property: "og:description", content: "Geyser installation, plumbing repair, bathroom fittings & more — by certified plumbers." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/plumbing" },
      { name: "keywords", content: `plumber in ${SITE.city}, geyser installation ${SITE.city}, geyser repair near me, pipe leakage repair, bathroom fittings, water tank cleaning ${SITE.city}` },
    ],
    links: [{ rel: "canonical", href: "https://shreekanharo.lovable.app/plumbing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Plumber & Geyser Service in ${SITE.city}`,
          serviceType: ["Plumbing Repair", "Geyser Installation", "Geyser Repair", "Bathroom Fittings", "Drain Cleaning", "Water Tank Cleaning"],
          description: `Expert plumbing services in ${SITE.city} — geyser installation & repair, tap and pipe leakage fix, bathroom fittings, drain cleaning and water tank cleaning.`,
          areaServed: SITE.city,
          provider: {
            "@type": "LocalBusiness",
            name: SITE.name,
            telephone: SITE.phone,
            email: SITE.email,
            address: { "@type": "PostalAddress", streetAddress: SITE.address, addressLocality: SITE.city, addressCountry: "IN" },
          },
        }),
      },
    ],
  }),
  component: PlumbingPage,
});

const plumbingServices = [
  { icon: Flame, title: "Geyser Installation", desc: "Safe wall-mounted installation of electric, gas and instant geysers with proper earthing and water inlet setup." },
  { icon: Wrench, title: "Geyser Repair & Service", desc: "Heating element replacement, thermostat repair, descaling and full servicing for all geyser brands." },
  { icon: Pipette, title: "Tap & Pipe Leakage Repair", desc: "Quick fix for leaking taps, dripping faucets, burst pipes and concealed pipe leakage." },
  { icon: Droplets, title: "Drain & Sink Unblocking", desc: "Professional unclogging of kitchen sinks, washbasins, bathroom drains and toilet blockages." },
  { icon: ShowerHead, title: "Bathroom Fittings", desc: "Installation of taps, showers, mixers, jet sprays, wash basins, WCs and complete bathroom renovation." },
  { icon: Bath, title: "Water Tank Cleaning", desc: "Deep cleaning of overhead and underground water tanks for safe, hygienic water supply." },
];

const features = [
  "Certified, experienced plumbers",
  "Same-day service across Jaipur",
  "Transparent, upfront pricing",
  "Genuine spare parts with warranty",
  "Service warranty on labour",
  "Available for homes, shops & offices",
];

function PlumbingPage() {
  return (
    <div className="pt-24">
      {/* HERO */}
      <section className="relative overflow-hidden py-16 md:py-24" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container mx-auto px-4 relative text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-5">
            <Wrench className="w-3.5 h-3.5" /> EXPERT PLUMBING SERVICES
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Trusted <span className="text-gradient">Plumber & Geyser</span> Service in {SITE.city}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            From geyser installation to leak repair and bathroom fittings — our certified plumbers handle every job with precision and care.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <Button asChild variant="hero" size="xl">
              <Link to="/book-service">Book a Plumber <ArrowRight className="w-5 h-5" /></Link>
            </Button>
            <Button asChild variant="whatsapp" size="xl">
              <a
                href={buildWhatsAppLink("Hi! I need a plumber for plumbing/geyser work. Please share details.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">All <span className="text-gradient">Plumbing Works</span> Covered</h2>
          <p className="mt-4 text-muted-foreground">
            Whether it's a small leakage or a complete bathroom setup — we do it all.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plumbingServices.map((s) => (
            <article key={s.title} className="glass-card rounded-2xl p-7 hover:border-primary/60 transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-5">
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-muted-foreground mt-2">{s.desc}</p>
              <Link to="/book-service" className="inline-flex items-center gap-1 mt-4 text-primary text-sm font-semibold hover:gap-2 transition-all">
                Book Now <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="container mx-auto px-4 pb-20">
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Why choose our <span className="text-gradient">plumbing team?</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Backed by years of experience serving {SITE.city}, we're known for honest pricing, fast response and clean workmanship.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="hero" size="lg">
                  <Link to="/book-service">Book a Service</Link>
                </Button>
                <Button asChild variant="heroOutline" size="lg">
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>Call {SITE.phone}</a>
                </Button>
              </div>
            </div>
            <ul className="grid gap-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3 glass-card rounded-xl p-4">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
