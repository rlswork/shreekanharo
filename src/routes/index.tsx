import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Droplets, Wrench, ShieldCheck, Camera, Video, Search,
  Award, Users, Clock, BadgeCheck, IndianRupee, Star,
  ArrowRight, MessageCircle, Flame, Pipette,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import heroImg from "@/assets/hero-split.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `RO Water Purifier & CCTV Camera Sales, Service & Installation | ${SITE.city}` },
      { name: "description", content: `Expert RO water purifier and CCTV camera sales, installation, and repair service in ${SITE.city}. Same-day service. Call now or book online!` },
      { property: "og:title", content: `${SITE.name} — RO & CCTV Service in ${SITE.city}` },
      { property: "og:description", content: "Sales, installation and repair for RO purifiers and CCTV cameras. 10+ years of trust." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
      { name: "keywords", content: `RO water purifier service in ${SITE.city}, CCTV camera installation in ${SITE.city}, RO repair near me, CCTV installation cost, best RO purifier service, RO AMC plan` },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE.name,
          description: "RO water purifier and CCTV camera sales, installation, and repair service",
          serviceType: ["RO Purifier Installation", "CCTV Installation", "RO Repair", "CCTV Repair", "AMC Plans"],
          areaServed: SITE.city,
          telephone: SITE.phone,
          email: SITE.email,
          address: { "@type": "PostalAddress", streetAddress: SITE.address, addressLocality: SITE.city, addressCountry: "IN" },
          openingHours: "Mo-Sa 09:00-19:00",
        }),
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { icon: Users, value: "500+", label: "Happy Customers" },
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Clock, value: "24/7", label: "Support Available" },
  { icon: ShieldCheck, value: "100%", label: "Genuine Products" },
];

const services = [
  { num: "01", icon: Droplets, title: "RO Installation", desc: "Professional installation of all RO purifier brands at your home or office." },
  { num: "02", icon: Wrench, title: "RO Repair & Service", desc: "Fast and reliable repair service for all makes and models of RO water purifiers." },
  { num: "03", icon: ShieldCheck, title: "RO AMC Plan", desc: "Affordable Annual Maintenance Contracts to keep your purifier running perfectly." },
  { num: "04", icon: Camera, title: "CCTV Installation", desc: "Complete CCTV camera setup for homes, shops, offices, and warehouses." },
  { num: "05", icon: Video, title: "CCTV Repair & Maintenance", desc: "Expert repair and maintenance for all CCTV brands and DVR/NVR systems." },
  { num: "06", icon: Flame, title: "Geyser & Plumbing Service", desc: "Geyser installation, leakage repair, bathroom fittings & all plumbing work." },
];

const why = [
  { icon: BadgeCheck, title: "Genuine Products", desc: "100% original products with manufacturer warranty." },
  { icon: Clock, title: "Same-Day Service", desc: "Fast response — most service calls resolved the same day." },
  { icon: Award, title: "Expert Technicians", desc: "Certified technicians with years of hands-on experience." },
  { icon: IndianRupee, title: "Affordable Pricing", desc: "Transparent pricing with no hidden charges. Free estimates." },
];

const steps = [
  { n: "1", title: "Fill the Booking Form", desc: "Choose service type, date, location." },
  { n: "2", title: "Get a Confirmation Call", desc: "Our team will call to confirm your slot." },
  { n: "3", title: "Technician Visit", desc: "Expert visits & completes the job on time." },
];

const brands = [
  "Kent", "Aquaguard", "Livpure", "HUL Pureit", "Havells", "Blue Star", "AO Smith",
  "Hikvision", "Dahua", "CP Plus", "Honeywell", "TVT", "Godrej",
];

const reviews = [
  { name: "Ramesh K.", city: "Jodhpur", text: "Excellent service! My RO was fixed within 2 hours of calling. Highly recommend!" },
  { name: "Sunita M.", city: "Jodhpur", text: "Got CCTV installed for my shop. Very professional team and great pricing." },
  { name: "Anil P.", city: "Ajmer", text: "Best AMC service in the city. They always show up on time." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary-glow/15 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto px-4 relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              TRUSTED IN {SITE.city.toUpperCase()} FOR 10+ YEARS
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Pure Water.<br />
              Safe Homes.<br />
              <span className="text-gradient">Trusted Service.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Expert RO Water Purifier & CCTV Camera Sales, Installation & Repair — Serving {SITE.city} with 10+ Years of Trust.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Button asChild variant="hero" size="xl">
                <Link to="/book-service">Book a Service Now <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/ro-water-purifier">Explore Products</Link>
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent blur-2xl rounded-3xl" />
            <img
              src={heroImg}
              alt="RO water purifier and CCTV security camera by Shree Kanha RO Sale and Service"
              width={1280}
              height={960}
              className="relative rounded-3xl border border-border shadow-[var(--shadow-glow)] w-full h-auto"
            />
          </div>
        </div>

        <div className="container mx-auto px-4 mt-16 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {stats.map((s) => (
              <div key={s.label} className="glass-card rounded-xl p-4 md:p-5 text-center">
                <s.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-gradient">{s.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">What We <span className="text-gradient">Offer</span></h2>
          <p className="mt-4 text-muted-foreground">Complete solutions for water purification and security surveillance.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.num} className="glass-card rounded-2xl p-7 hover:border-primary/60 transition-all hover:-translate-y-1 group">
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <s.icon className="w-6 h-6" />
                </div>
                <span className="text-3xl font-bold text-primary/30">{s.num}</span>
              </div>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-muted-foreground mt-2">{s.desc}</p>
              <Link to="/services" className="inline-flex items-center gap-1 mt-4 text-primary text-sm font-semibold hover:gap-2 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        <Link to="/ro-water-purifier" className="group relative overflow-hidden rounded-3xl p-8 min-h-[320px] flex flex-col justify-end" style={{ background: "var(--gradient-water)" }}>
          <div className="absolute inset-0 grid-bg opacity-30" />
          <Droplets className="absolute top-6 right-6 w-28 h-28 text-primary/20 group-hover:scale-110 transition-transform" />
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold">RO Water Purifiers</h3>
            <p className="mt-3 text-muted-foreground">
              Wall-mounted, under-sink and countertop RO purifiers from Kent, Aquaguard, HUL Pureit and more.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
              View RO Products <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>
        <Link to="/cctv-camera" className="group relative overflow-hidden rounded-3xl p-8 min-h-[320px] flex flex-col justify-end border border-border" style={{ background: "var(--gradient-security)" }}>
          <div className="absolute inset-0 grid-bg opacity-30" />
          <Camera className="absolute top-6 right-6 w-28 h-28 text-primary/20 group-hover:scale-110 transition-transform" />
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold">CCTV Security Cameras</h3>
            <p className="mt-3 text-muted-foreground">
              Bullet, Dome, PTZ and IP cameras (2MP–8MP) from Hikvision, Dahua, CP Plus and Honeywell.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
              View CCTV Products <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>
        <Link to="/plumbing" className="group relative overflow-hidden rounded-3xl p-8 min-h-[320px] flex flex-col justify-end border border-border" style={{ background: "var(--gradient-hero)" }}>
          <div className="absolute inset-0 grid-bg opacity-30" />
          <Pipette className="absolute top-6 right-6 w-28 h-28 text-primary/20 group-hover:scale-110 transition-transform" />
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold">Plumbing & Geyser</h3>
            <p className="mt-3 text-muted-foreground">
              Geyser installation & repair, leakage fixes, bathroom fittings, water tank cleaning and all plumbing work.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
              View Plumbing Services <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">Why Customers <span className="text-gradient">Trust Us</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {why.map((w) => (
            <div key={w.title} className="glass-card rounded-2xl p-6 text-center hover:border-primary/60 transition">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-glow mx-auto flex items-center justify-center text-primary-foreground mb-4">
                <w.icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg">{w.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">Book a Service in <span className="text-gradient">3 Simple Steps</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 relative">
          {steps.map((s, i) => (
            <div key={s.n} className="glass-card rounded-2xl p-7 relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-glow text-primary-foreground font-bold text-2xl flex items-center justify-center mb-4 shadow-[var(--shadow-glow)]">
                {s.n}
              </div>
              <h3 className="font-bold text-xl">{s.title}</h3>
              <p className="text-muted-foreground mt-2">{s.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-4 top-1/2 w-6 h-6 text-primary/40" />
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="hero" size="lg"><Link to="/book-service">Start Booking</Link></Button>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-16 border-y border-border bg-card/30 overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center">Brands We <span className="text-gradient">Work With</span></h2>
        </div>
        <div className="relative">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...brands, ...brands].map((b, i) => (
              <div key={i} className="flex items-center justify-center px-8 py-4 glass-card rounded-xl text-lg font-semibold text-muted-foreground hover:text-primary transition shrink-0">
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">What Our <span className="text-gradient">Customers Say</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article key={r.name} className="glass-card rounded-2xl p-6">
              <div className="flex gap-1 text-primary mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-foreground/90">"{r.text}"</p>
              <div className="mt-5 pt-4 border-t border-border">
                <div className="font-semibold">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.city}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to book your <span className="text-gradient">service?</span></h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Same-day service available. Genuine products. Transparent pricing.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <Button asChild variant="hero" size="xl"><Link to="/book-service">Book a Service</Link></Button>
              <Button asChild variant="whatsapp" size="xl">
                <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" /> WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
