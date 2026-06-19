import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Droplets, Wrench, ShieldCheck, Camera, Video,
  Award, Users, Clock, BadgeCheck, IndianRupee, Star,
  ArrowRight, MessageCircle, Flame, Pipette, Plus, Minus,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SITE, buildWhatsAppLink } from "@/lib/site";
import { useReveal } from "@/hooks/use-reveal";
import heroAsset from "@/assets/hero-split.png.asset.json";
const heroImg = heroAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `RO Water Purifier & CCTV Camera Service in ${SITE.city}` },
      { name: "description", content: `Expert RO water purifier and CCTV camera sales, installation, and repair in ${SITE.city}. Same-day service. Book online!` },
      { property: "og:title", content: `RO & CCTV Service in ${SITE.city} – ${SITE.name}` },
      { property: "og:description", content: "Sales, installation and repair for RO purifiers and CCTV cameras. 7+ years of trust." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
      { name: "keywords", content: `RO water purifier service in ${SITE.city}, CCTV camera installation in ${SITE.city}, RO repair near me, CCTV installation cost, best RO purifier service, RO AMC plan` },
    ],
    links: [
      { rel: "canonical", href: "https://shreekanharo.lovable.app/" },
      { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" } as never,
    ],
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
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { icon: Users, value: "500+", label: "Happy Customers" },
  { icon: Award, value: "7+", label: "Years Experience" },
  { icon: Clock, value: "24/7", label: "Support" },
  { icon: ShieldCheck, value: "100%", label: "Genuine Products" },
];

const services = [
  {
    num: "01", icon: Droplets, title: "RO Installation",
    desc: "Professional installation of all RO purifier brands at your home or office.",
    tagline: "Expert installation for every RO brand.",
    points: [
      "Wall-mounted, under-sink and countertop installations",
      "All brands — Kent, Aquaguard, Livpure, Pureit, AO Smith and more",
      "Pre-installation site survey and water-quality check",
      "Tidy plumbing, leak-proof fittings and post-install demo",
    ],
  },
  {
    num: "02", icon: Wrench, title: "RO Repair & Service",
    desc: "Fast and reliable repair service for all makes and models.",
    tagline: "Same-day repairs by certified RO technicians.",
    points: [
      "Diagnosis for low water, leakage, TDS and motor issues",
      "Genuine spares — membrane, filters, SMPS, pumps",
      "Periodic servicing and sanitisation",
      "Service warranty on every repair",
    ],
  },
  {
    num: "03", icon: ShieldCheck, title: "RO AMC Plan",
    desc: "Affordable Annual Maintenance Contracts to keep your purifier running perfectly.",
    tagline: "Worry-free water, all year round.",
    points: [
      "Scheduled filter changes and preventive servicing",
      "Priority response with discounted spare parts",
      "Covers all major RO brands and models",
      "Flexible 6-month and 12-month plans",
    ],
  },
  {
    num: "04", icon: Camera, title: "CCTV Installation",
    desc: "Complete CCTV camera setup for homes, shops, offices and warehouses.",
    tagline: "End-to-end CCTV setup with mobile viewing.",
    points: [
      "Bullet, Dome, PTZ and IP cameras (2MP–8MP)",
      "Hikvision, Dahua, CP Plus, Honeywell and more",
      "DVR/NVR, hard disk, cabling and power back-up",
      "Mobile app configuration and live remote viewing",
    ],
  },
  {
    num: "05", icon: Video, title: "CCTV Repair & Maintenance",
    desc: "Expert repair and maintenance for all CCTV brands and DVR/NVR systems.",
    tagline: "Keep every camera online, 24/7.",
    points: [
      "Camera, DVR/NVR and hard-disk troubleshooting",
      "Cable, BNC and power supply replacement",
      "Remote-view and app reconfiguration",
      "AMC plans for shops, offices and societies",
    ],
  },
  {
    num: "06", icon: Flame, title: "Geyser & Plumbing",
    desc: "Geyser installation, leakage repair, bathroom fittings and all plumbing work.",
    tagline: "Plumbing fixes done right, the first time.",
    points: [
      "Geyser installation, servicing and element replacement",
      "Leakage detection and pipe repair",
      "Bathroom fittings — taps, showers, flush systems",
      "Kitchen sink, drainage and overflow solutions",
    ],
  },
];

const why = [
  { icon: BadgeCheck, title: "Genuine Products", desc: "100% original products with manufacturer warranty." },
  { icon: Clock, title: "Same-Day Service", desc: "Most service calls resolved the same day." },
  { icon: Award, title: "Expert Technicians", desc: "Certified technicians with years of hands-on experience." },
  { icon: IndianRupee, title: "Transparent Pricing", desc: "No hidden charges. Free estimates and site survey." },
];

const steps = [
  { n: "1", title: "Book online", desc: "Pick a service, date and slot." },
  { n: "2", title: "We confirm", desc: "Our team calls back to confirm your visit." },
  { n: "3", title: "Job done", desc: "Expert visits and completes the work." },
];

const brands = [
  "Kent", "Aquaguard", "Livpure", "HUL Pureit", "Havells", "Blue Star", "AO Smith",
  "Hikvision", "Dahua", "CP Plus", "Honeywell", "TVT", "Godrej",
];

const reviews = [
  { name: "Ramesh K.", city: "Jaipur", text: "Excellent service. My RO was fixed within 2 hours of calling. Highly recommend." },
  { name: "Sunita M.", city: "Jaipur", text: "Got CCTV installed for my shop. Very professional team and great pricing." },
  { name: "Anil P.", city: "Ajmer", text: "Best AMC service in the city. They always show up on time." },
];

const faqs = [
  { q: "Do you service all RO brands?", a: "Yes — Kent, Aquaguard, Livpure, HUL Pureit, AO Smith, Havells and more. Original spare parts only." },
  { q: "What is the cost of CCTV installation?", a: "It depends on number of cameras, resolution and cabling. Free site survey — we share a transparent quote with no hidden fees." },
  { q: "Do you offer same-day service?", a: "Yes. Most service calls in Jaipur are resolved the same day, subject to slot availability." },
  { q: "Is there a warranty on installation?", a: "Yes — all installations come with a service warranty on labour, in addition to the manufacturer warranty on parts." },
  { q: "How do I book a service?", a: "Use the online booking form or send us a WhatsApp. Our team confirms within minutes." },
];

function HomePage() {
  useReveal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeService, setActiveService] = useState<string | null>(null);
  const serviceDetailsRef = useRef<HTMLDivElement | null>(null);
  const activeServiceData = services.find((s) => s.num === activeService) ?? null;

  useEffect(() => {
    if (activeService && serviceDetailsRef.current) {
      serviceDetailsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeService]);

  return (
    <>
      {/* HERO — cinematic */}
      <section className="relative overflow-hidden pt-16 md:pt-24 pb-8 md:pb-12 spotlight" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] rounded-full bg-primary/10 blur-3xl animate-float" />

        <div className="relative max-w-6xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-foreground/70 mb-5 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Trusted in {SITE.city} for 7+ years
          </div>

          <h1 className="hero-headline text-gradient animate-blur-in">
            RO Water Purifier &amp;<br />CCTV Camera Service<br />
            <span className="text-gradient-blue">in {SITE.city}.</span>
          </h1>

          <p className="mt-5 text-lg md:text-xl text-foreground/65 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Advanced RO purification and intelligent CCTV solutions designed for modern homes and businesses.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mt-7 animate-fade-up" style={{ animationDelay: "0.35s" }}>
            <Button asChild variant="hero" size="lg">
              <Link to="/book-service">Book Service <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a href={buildWhatsAppLink("Hi! I need help with RO/CCTV service.")} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" /> WhatsApp Now
              </a>
            </Button>
          </div>

          {/* Hero visual */}
          <div className="relative mt-8 md:mt-12 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <div className="absolute -inset-10 bg-gradient-to-tr from-primary/20 via-transparent to-primary-glow/10 blur-3xl" />
            <img
              src={heroImg}
              alt="RO water purifier and CCTV security camera by Shree Kanha"
              width={800}
              height={600}
              fetchPriority="high"
              decoding="async"
              className="relative mx-auto rounded-[28px] border border-white/10 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)] w-full max-w-5xl"
            />
            {/* Floating glass cards */}
            <div className="hidden md:block absolute -left-4 top-10 glass-card rounded-2xl px-4 py-3 animate-float">
              <div className="flex items-center gap-2.5">
                <Droplets className="w-4 h-4 text-primary" />
                <div className="text-left">
                  <div className="text-[11px] text-muted-foreground">RO Service</div>
                  <div className="text-sm font-medium">Same-day visit</div>
                </div>
              </div>
            </div>
            <div className="hidden md:block absolute -right-4 bottom-12 glass-card rounded-2xl px-4 py-3 animate-float" style={{ animationDelay: "1.5s" }}>
              <div className="flex items-center gap-2.5">
                <Camera className="w-4 h-4 text-primary" />
                <div className="text-left">
                  <div className="text-[11px] text-muted-foreground">CCTV</div>
                  <div className="text-sm font-medium">Free site survey</div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-6 flex justify-center">
            <div className="w-[22px] h-[34px] rounded-full border border-white/15 flex items-start justify-center p-1.5">
              <div className="w-[3px] h-2 rounded-full bg-foreground/60 animate-float" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-5xl mx-auto px-5 mt-10 md:mt-12 reveal">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-5 text-center">
                <s.icon className="w-4 h-4 text-foreground/60 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-semibold tracking-tight">{s.value}</div>
                <div className="text-[12px] text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10 reveal">
          <div className="section-eyebrow mb-3">What we do</div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">Everything for a <span className="text-gradient-blue">smarter home</span>.</h2>
          <p className="mt-4 text-foreground/60 text-lg">Complete solutions for water purification and security surveillance.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => {
            const isActive = activeService === s.num;
            return (
              <article
                key={s.num}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-controls="service-details-panel"
                onClick={() => setActiveService(isActive ? null : s.num)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveService(isActive ? null : s.num);
                  }
                }}
                className={`reveal glass-card rounded-3xl p-7 cursor-pointer hover:-translate-y-1 transition-all duration-500 group outline-none ${
                  isActive
                    ? "border-primary/60 shadow-[0_0_0_1px_hsl(var(--primary)/0.45),0_20px_60px_-20px_hsl(var(--primary)/0.45)] -translate-y-1"
                    : "hover:border-white/20"
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary/40"
                      : "bg-white/5 border-white/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  }`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{s.num}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="text-muted-foreground mt-2 text-[14px] leading-relaxed">{s.desc}</p>
                <span className="inline-flex items-center gap-1 mt-5 text-primary text-[13px] font-medium">
                  {isActive ? "Hide details" : `Learn more about ${s.title}`}{" "}
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "rotate-90" : ""}`} />
                </span>
              </article>
            );
          })}
        </div>

        {/* Active service details panel */}
        <div ref={serviceDetailsRef} id="service-details-panel" aria-live="polite" className="scroll-mt-24">
          {activeServiceData && (
            <div
              key={activeServiceData.num}
              className="mt-8 glass-card rounded-3xl p-7 md:p-10 border-primary/40 shadow-[0_20px_60px_-20px_hsl(var(--primary)/0.45)] animate-fade-up"
              style={{ animationDuration: "400ms" }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground border border-primary/40 flex items-center justify-center">
                    <activeServiceData.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium">{activeServiceData.num}</div>
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{activeServiceData.title}</h3>
                  </div>
                </div>
                <button
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-foreground/70 transition"
                >
                  <Plus className="w-4 h-4 rotate-45" />
                </button>
              </div>
              <p className="text-foreground/75 text-[15px] md:text-base leading-relaxed">{activeServiceData.tagline}</p>
              <ul className="mt-5 grid md:grid-cols-2 gap-3">
                {activeServiceData.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[14px] text-foreground/80">
                    <BadgeCheck className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 mt-7">
                <Button asChild variant="hero" size="lg">
                  <Link to="/book-service">Book this service <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <Button asChild variant="whatsapp" size="lg">
                  <a href={buildWhatsAppLink(`Hi! I need help with ${activeServiceData.title}.`)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" /> WhatsApp Now
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="max-w-6xl mx-auto px-5 py-6 md:py-8 grid md:grid-cols-3 gap-5">
        {[
          { to: "/ro-water-purifier", icon: Droplets, title: "RO Water Purifiers", desc: "Wall-mounted, under-sink and countertop systems from leading brands.", bg: "var(--gradient-water)" },
          { to: "/cctv-camera", icon: Camera, title: "CCTV Security", desc: "Bullet, Dome, PTZ and IP cameras (2MP–8MP) — installed end to end.", bg: "var(--gradient-security)" },
          { to: "/plumbing", icon: Pipette, title: "Plumbing & Geyser", desc: "Installation, repair, leakage fixes and bathroom fittings.", bg: "var(--gradient-hero)" },
        ].map((c) => (
          <Link key={c.to} to={c.to} className="reveal group relative overflow-hidden rounded-3xl p-8 min-h-[360px] flex flex-col justify-end border border-white/10 hover:border-white/20 transition" style={{ background: c.bg }}>
            <div className="absolute inset-0 grid-bg opacity-40" />
            <c.icon className="absolute top-7 right-7 w-24 h-24 text-white/10 group-hover:scale-110 group-hover:text-white/15 transition-transform duration-700" />
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-3 text-foreground/60 text-[14px] max-w-xs">{c.desc}</p>
              <div className="mt-6 inline-flex items-center gap-1.5 text-primary text-sm font-medium group-hover:gap-2.5 transition-all">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10 reveal">
          <div className="section-eyebrow mb-3">Why choose us</div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">Built on <span className="text-gradient-blue">trust</span>.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {why.map((w) => (
            <div key={w.title} className="reveal glass-card rounded-3xl p-7 text-center hover:border-white/20 transition">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 mx-auto flex items-center justify-center text-primary mb-5">
                <w.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold tracking-tight">{w.title}</h3>
              <p className="text-[13px] text-foreground/60 mt-2 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-5 py-10 md:py-14">
        <div className="text-center max-w-2xl mx-auto mb-8 reveal">
          <div className="section-eyebrow mb-3">How it works</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">Book a service in <span className="text-gradient-blue">three steps</span>.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <div key={s.n} className="reveal glass-card rounded-3xl p-8 relative">
              <div className="text-[11px] uppercase tracking-[0.18em] text-primary font-medium">Step {s.n}</div>
              <h3 className="font-semibold text-xl mt-3 tracking-tight">{s.title}</h3>
              <p className="text-foreground/60 mt-2 text-[14px]">{s.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-3 top-1/2 w-5 h-5 text-white/15" />
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Button asChild variant="hero" size="lg"><Link to="/book-service">Start booking</Link></Button>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-10 md:py-14 border-y border-white/5 bg-[oklch(0.11_0_0)] overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 mb-6">
          <div className="text-center">
            <div className="section-eyebrow mb-3">Brands we work with</div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Authorised. Genuine. Warrantied.</h2>
          </div>
        </div>
        <div className="relative">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {[...brands, ...brands].map((b, i) => (
              <div key={i} className="px-7 py-3.5 rounded-full border border-white/10 bg-white/[0.02] text-[14px] font-medium text-foreground/70 shrink-0">
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-8 reveal">
          <div className="section-eyebrow mb-3">Loved across Jaipur</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">Real customers. <span className="text-gradient-blue">Real results.</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <article key={r.name} className="reveal glass-card rounded-3xl p-7">
              <div className="flex gap-1 text-primary mb-4">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-foreground/85 text-[15px] leading-relaxed">"{r.text}"</p>
              <div className="mt-6 pt-5 border-t border-white/5">
                <div className="font-medium text-sm">{r.name}</div>
                <div className="text-[12px] text-muted-foreground">{r.city}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <div className="text-center mb-8 reveal">
          <div className="section-eyebrow mb-3">Frequently asked</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">Answers, <span className="text-gradient-blue">simply put</span>.</h2>
        </div>
        <div className="divide-y divide-white/5 border-y border-white/5">
          {faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpenFaq(open ? null : i)}
                className="w-full text-left py-6 group"
                aria-expanded={open}
              >
                <div className="flex items-center justify-between gap-6">
                  <span className="text-[17px] font-medium tracking-tight">{f.q}</span>
                  <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-foreground/70 group-hover:text-foreground transition shrink-0">
                    {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </div>
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{ maxHeight: open ? 200 : 0, opacity: open ? 1 : 0 }}
                >
                  <p className="pt-3 text-foreground/65 text-[15px] leading-relaxed pr-12">{f.a}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-5 pt-8 pb-12 md:pt-10 md:pb-16">
        <div className="relative overflow-hidden rounded-[32px] p-8 md:p-14 text-center border border-white/10" style={{ background: "var(--gradient-hero)" }}>
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative reveal">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-gradient">Ready when you are.</h2>
            <p className="mt-4 text-foreground/65 max-w-xl mx-auto text-lg">
              Same-day service. Genuine products. Transparent pricing.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-7">
              <Button asChild variant="hero" size="lg"><Link to="/book-service">Book a service</Link></Button>
              <Button asChild variant="whatsapp" size="lg">
                <a href={buildWhatsAppLink("Hi! I need help with RO/CCTV service.")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" /> WhatsApp us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
