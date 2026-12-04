import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Droplets, Wrench, ShieldCheck, Camera, Video,
  Award, Users, Clock, BadgeCheck, IndianRupee, Star,
  ArrowRight, MessageCircle, Flame, Pipette, Plus, Minus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SITE, buildWhatsAppLink } from "@/lib/site";
import { useReveal } from "@/hooks/use-reveal";
import heroAsset from "@/assets/hero-split.png.asset.json";
const heroImg = heroAsset.url;
const googleMapsLocationQuery = `${SITE.name}, ${SITE.address}`;
const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleMapsLocationQuery)}`;
const mapsEmbedKey = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
const mapsEmbedUrl = mapsEmbedKey
  ? `https://www.google.com/maps/embed/v1/search?key=${encodeURIComponent(mapsEmbedKey)}&q=${encodeURIComponent(googleMapsLocationQuery)}&language=en&region=IN`
  : null;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `RO, CCTV & Plumbing Services in ${SITE.city} | Shree Kanha` },
      { name: "description", content: `RO purifier repair, CCTV installation, plumbing and geyser service in ${SITE.city}. Shree Kanha serves homes and businesses daily.` },
      { property: "og:title", content: `RO, CCTV & Plumbing Service in ${SITE.city} – ${SITE.name}` },
      { property: "og:description", content: `Local RO water purifier, CCTV camera, plumbing and geyser service for homes and businesses across ${SITE.city}.` },
      { property: "og:url", content: "https://shreekanharo.lovable.app/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
      { name: "keywords", content: `RO water purifier service in ${SITE.city}, CCTV camera installation in ${SITE.city}, plumbing service in ${SITE.city}, geyser repair ${SITE.city}, RO repair near me, RO AMC plan` },
    ],
    links: [
      { rel: "canonical", href: "https://shreekanharo.lovable.app/" },
      { rel: "preload", as: "image", href: heroImg, fetchPriority: "high" } as never,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE.name,
          description: "RO water purifier and CCTV camera sales, installation, and repair, plus plumbing and geyser service in Jaipur.",
          serviceType: ["RO Purifier Installation", "CCTV Installation", "RO Repair", "CCTV Repair", "Plumbing Services", "Geyser Repair", "AMC Plans"],
          areaServed: SITE.city,
          telephone: SITE.phone,
          email: SITE.email,
          address: { "@type": "PostalAddress", streetAddress: SITE.address, addressLocality: SITE.city, addressCountry: "IN" },
          url: "https://shreekanharo.lovable.app/",
          hasMap: googleMapsSearchUrl,
          image: "https://storage.googleapis.com/gpt-engineer-file-uploads/4yMtcQLO6MOj6nnJBsqByMlVI2t2/social-images/social-1781764475460-F46E293F-2CAE-4BA6-AB20-5B819794368E.webp",
          openingHours: "Mo-Su 07:00-22:00",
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
  { num: "01", icon: Droplets, title: "RO Installation", desc: "Professional installation of all RO purifier brands at your home or office." },
  { num: "02", icon: Wrench, title: "RO Repair & Service", desc: "Fast and reliable repair service for all makes and models." },
  { num: "03", icon: ShieldCheck, title: "RO AMC Plan", desc: "Affordable Annual Maintenance Contracts to keep your purifier running perfectly." },
  { num: "04", icon: Camera, title: "CCTV Installation", desc: "Complete CCTV camera setup for homes, shops, offices and warehouses." },
  { num: "05", icon: Video, title: "CCTV Repair & Maintenance", desc: "Expert repair and maintenance for all CCTV brands and DVR/NVR systems." },
  { num: "06", icon: Flame, title: "Geyser & Plumbing", desc: "Geyser installation, leakage repair, bathroom fittings and all plumbing work." },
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

  return (
    <>
      {/* HERO — cinematic */}
      <section className="relative overflow-hidden pt-16 md:pt-24 pb-8 md:pb-12 spotlight" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] rounded-full bg-primary/10 blur-3xl animate-float" />

        <div className="relative max-w-6xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-[11px] font-medium text-muted-foreground mb-5 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Trusted in {SITE.city} for 7+ years
          </div>

          <h1 className="hero-headline text-gradient animate-blur-in">
            RO Water Purifier &amp;<br />CCTV Camera Service<br />
            <span className="text-gradient-blue">in {SITE.city}.</span>
          </h1>

          <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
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
              className="relative mx-auto rounded-[28px] border border-border shadow-[var(--shadow-hero)] w-full max-w-5xl"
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
            <div className="w-[22px] h-[34px] rounded-full border border-border flex items-start justify-center p-1.5">
              <div className="w-[3px] h-2 rounded-full bg-muted-foreground animate-float" />
            </div>
          </div>
        </div>


        {/* Stats */}
        <div className="max-w-5xl mx-auto px-5 mt-10 md:mt-12 reveal">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-5 text-center">
                <s.icon className="w-4 h-4 text-muted-foreground mx-auto mb-2" />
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
          <p className="mt-4 text-muted-foreground text-lg">Complete solutions for water purification and security surveillance.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <article key={s.num} className="reveal glass-card rounded-3xl p-7 hover:border-border hover:-translate-y-1 transition-all duration-500 group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-11 h-11 rounded-2xl bg-muted border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <s.icon className="w-5 h-5" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{s.num}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="text-muted-foreground mt-2 text-[14px] leading-relaxed">{s.desc}</p>
              <Link to="/services" aria-label={`Learn more about ${s.title}`} className="inline-flex items-center gap-1 mt-5 text-primary text-[13px] font-medium hover:gap-2 transition-all">
                Learn more about {s.title} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>

      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="max-w-6xl mx-auto px-5 py-6 md:py-8 grid md:grid-cols-3 gap-5">
        {[
          { to: "/ro-water-purifier", icon: Droplets, title: "RO Water Purifiers", desc: "Wall-mounted, under-sink and countertop systems from leading brands.", bg: "var(--gradient-water)" },
          { to: "/cctv-camera", icon: Camera, title: "CCTV Security", desc: "Bullet, Dome, PTZ and IP cameras (2MP–8MP) — installed end to end.", bg: "var(--gradient-security)" },
          { to: "/plumbing", icon: Pipette, title: "Plumbing & Geyser", desc: "Installation, repair, leakage fixes and bathroom fittings.", bg: "var(--gradient-hero)" },
        ].map((c) => (
          <Link key={c.to} to={c.to} className="reveal group relative overflow-hidden rounded-3xl p-8 min-h-[360px] flex flex-col justify-end border border-border hover:border-border transition" style={{ background: c.bg }}>
            <div className="absolute inset-0 grid-bg opacity-40" />
            <c.icon className="absolute top-7 right-7 w-24 h-24 text-foreground/10 group-hover:scale-110 group-hover:text-foreground/15 transition-transform duration-700" />
            <div className="relative">

              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-3 text-muted-foreground text-[14px] max-w-xs">{c.desc}</p>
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
            <div key={w.title} className="reveal glass-card rounded-3xl p-7 text-center hover:border-border transition">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 mx-auto flex items-center justify-center text-primary mb-5">
                <w.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold tracking-tight">{w.title}</h3>
              <p className="text-[13px] text-muted-foreground mt-2 leading-relaxed">{w.desc}</p>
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
              <p className="text-muted-foreground mt-2 text-[14px]">{s.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-3 top-1/2 w-5 h-5 text-foreground/15" />
              )}

            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Button asChild variant="hero" size="lg"><Link to="/book-service">Start booking</Link></Button>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-10 md:py-14 border-y border-border bg-muted overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 mb-6">
          <div className="text-center">
            <div className="section-eyebrow mb-3">Brands we work with</div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Authorised. Genuine. Warrantied.</h2>
          </div>
        </div>
        <div className="relative">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {[...brands, ...brands].map((b, i) => (
              <div key={i} className="px-7 py-3.5 rounded-full border border-border bg-muted/30 text-[14px] font-medium text-muted-foreground shrink-0">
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
              <div className="mt-6 pt-5 border-t border-border">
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
        <div className="divide-y divide-border border-y border-border">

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
                  <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-foreground/70 group-hover:text-foreground transition shrink-0">
                    {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </div>
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{ maxHeight: open ? 200 : 0, opacity: open ? 1 : 0 }}
                >
                  <p className="pt-3 text-muted-foreground text-[15px] leading-relaxed pr-12">{f.a}</p>
                </div>

              </button>
            );
          })}
        </div>
      </section>

      {/* LOCAL SERVICE AREA */}
      <section className="max-w-6xl mx-auto scroll-mt-48 px-5 py-12 md:py-16" aria-labelledby="jaipur-service-area-title">
        <div className="mb-8 max-w-3xl reveal">
          <div className="section-eyebrow mb-3">Serving Jaipur</div>
          <h2 id="jaipur-service-area-title" className="text-3xl md:text-5xl font-semibold tracking-tight">
            RO, CCTV &amp; Plumbing Services in <span className="text-gradient-blue">Jaipur</span>
          </h2>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div className="reveal space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Shree Kanha RO Sale and Service provides local <Link to="/ro-water-purifier" className="text-primary underline underline-offset-4">RO purifier installation, repair, filter changes and AMC</Link> across Jaipur. We also help homes, shops and offices with <Link to="/cctv-camera" className="text-primary underline underline-offset-4">CCTV camera installation, repairs and maintenance</Link>.
            </p>
            <p>
              For <Link to="/plumbing" className="text-primary underline underline-offset-4">plumbing and geyser service</Link>, our team handles installation, leakage repairs and bathroom fittings. We are based in {SITE.address}, open daily from 7 AM to 10 PM; same-day visits depend on availability.
            </p>
            <p className="text-foreground font-medium">Find Shree Kanha RO Sale and Service in Hathoj, Jaipur:</p>
            <a href={googleMapsSearchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-medium underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              {SITE.address} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <figure className="reveal overflow-hidden rounded-lg border border-border">
            {mapsEmbedUrl ? (
              <iframe
                title="Google Maps location for Shree Kanha RO Sale and Service in Hathoj, Jaipur"
                src={mapsEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-72 w-full border-0 md:h-80"
              />
            ) : (
              <div className="flex h-72 flex-col items-center justify-center gap-3 bg-muted px-6 text-center md:h-80">
                <p className="text-foreground font-medium">{SITE.address}</p>
                <a href={googleMapsSearchUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Open location in Google Maps</a>
              </div>
            )}
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted px-4 py-3 text-sm">
              <span className="text-muted-foreground">Manglam City, Hathoj, Jaipur</span>
              <a href={googleMapsSearchUrl} target="_blank" rel="noopener noreferrer" className="text-primary font-medium underline underline-offset-4">Open in Google Maps</a>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-5 pt-8 pb-12 md:pt-10 md:pb-16">
        <div className="relative overflow-hidden rounded-[32px] p-8 md:p-14 text-center border border-border" style={{ background: "var(--gradient-hero)" }}>
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative reveal">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-gradient">Ready when you are.</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">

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
