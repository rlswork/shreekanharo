import { createFileRoute, Link } from "@tanstack/react-router";
import { Droplets, Wrench, ShieldCheck, Clock, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SITE, buildWhatsAppLink } from "@/lib/site";

const TITLE = "RO Water Purifier Maintenance: When to Change Your Filters";
const DESCRIPTION =
  "Complete RO filter change schedule for Kent, Aquaguard & other purifiers — sediment, carbon & RO membrane lifespans plus maintenance tips.";
const URL = "https://shreekanharo.lovable.app/ro-maintenance-guide";

const FILTERS = [
  {
    name: "Sediment (Pre-) Filter",
    life: "Every 3–6 months",
    job: "Removes sand, mud, rust & visible particles before water enters the RO membrane.",
    sign: "Slow water flow, cloudy water, visible dirt in the housing.",
  },
  {
    name: "Pre-Carbon Filter",
    life: "Every 6–8 months",
    job: "Absorbs chlorine, pesticides & organic chemicals — protects the RO membrane from oxidation.",
    sign: "Chlorine smell or taste returning in purified water.",
  },
  {
    name: "RO Membrane",
    life: "Every 18–24 months (Jaipur hard water: 12–18 months)",
    job: "Rejects 90–99% of dissolved salts (TDS), heavy metals, bacteria & viruses.",
    sign: "TDS reading climbs above 80–100 ppm, water tastes salty, low purified output.",
  },
  {
    name: "Post-Carbon / Polisher Filter",
    life: "Every 12 months",
    job: "Final polish — removes residual odour and improves taste.",
    sign: "Slight off-taste in stored water.",
  },
  {
    name: "UV Lamp (if fitted)",
    life: "Every 12 months",
    job: "Kills bacteria & viruses that bypass the membrane.",
    sign: "Indicator light off or 'change UV' alert on the panel.",
  },
  {
    name: "UF Membrane (if fitted)",
    life: "Every 24 months",
    job: "Backup barrier against cysts and microorganisms.",
    sign: "Reduced flow even after pre-filter change.",
  },
];

const BRANDS = [
  { name: "Kent", note: "Grand, Supreme, Pearl & Maxx series — filter sets every 6,000 L or 1 year, whichever is earlier." },
  { name: "Aquaguard", note: "Geneus, Marvel NXT & Enhance — sediment + carbon every 6 months; RO membrane ~2 years." },
  { name: "Pureit", note: "Eco Water Saver, Ultima — Germkill Kit at 8,000 L; membrane every 18–24 months." },
  { name: "Livpure", note: "Glo, Zinger, Pep — pre-filters every 6 months; membrane 18 months in hard-water areas." },
  { name: "AO Smith / Blue Star / Havells", note: "Premium membranes last up to 24 months with timely pre-filter changes." },
];

const TIPS = [
  "Check TDS every 2–3 months with a pocket meter — purified TDS should stay between 40–80 ppm.",
  "Don't run the RO dry. Low input pressure damages the pump and membrane.",
  "Clean the storage tank every 6 months to prevent biofilm buildup.",
  "Use the auto-flush feature (if available) — it extends membrane life in Jaipur's hard water.",
  "Always use genuine or OEM-grade filters. Cheap filters clog faster and let chlorine through.",
  "Switch off the RO if going away for 3+ days, and flush 1–2 glasses on return.",
];

const FAQS = [
  { q: "How often should I change RO filters in Jaipur?", a: "Because Jaipur water has high TDS and hardness, sediment and carbon filters typically need a change every 4–6 months and the RO membrane every 12–18 months — earlier than the standard 24-month claim." },
  { q: "What is the ideal TDS for drinking water?", a: "BIS recommends below 500 ppm; 40–150 ppm is the sweet spot for taste and essential minerals. If your purified TDS is above 100 ppm, the membrane likely needs servicing." },
  { q: "Can I change RO filters myself?", a: "Pre-filters can be DIY if you have the right spanner. The RO membrane requires flushing, pressure checks and TDS calibration — best handled by a technician to avoid leaks and warranty issues." },
  { q: "What does an RO service include?", a: "A full service covers filter inspection/replacement, membrane flushing, tank sanitisation, pressure check, TDS test and leak check. We do this for Kent, Aquaguard, Pureit, Livpure and all major brands across Jaipur." },
  { q: "How much does a filter change cost?", a: "Sediment + carbon set: ₹799–₹1,200. RO membrane: ₹1,200–₹1,800. AMC plans starting ₹1,499/year cover all scheduled changes." },
];

export const Route = createFileRoute("/ro-maintenance-guide")({
  head: () => ({
    meta: [
      { title: "RO Water Purifier Maintenance: When to Change Your Filters" },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "RO filter change schedule, water purifier maintenance tips, RO membrane life, Kent filter change, Aquaguard service schedule, RO maintenance guide Jaipur" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          author: { "@type": "Organization", name: SITE.name },
          publisher: { "@type": "Organization", name: SITE.name },
          mainEntityOfPage: URL,
          about: ["RO water purifier maintenance", "RO filter change schedule", "Kent RO service", "Aquaguard service"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <div className="pt-20 pb-24">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-5 pt-10 pb-12">
        <p className="text-xs uppercase tracking-widest text-primary/80 mb-3">RO Maintenance Guide</p>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
          RO Water Purifier Maintenance: When to Change Your Filters
        </h1>
        <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl">
          A practical, brand-by-brand schedule for sediment, carbon and RO membrane changes —
          written for Jaipur homes with hard, high-TDS water.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/book-service">Book a Filter Change</Link>
          </Button>
          <Button variant="outline" asChild>
            <a href={buildWhatsAppLink("Hi, I need help with RO filter change.")} target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Us
            </a>
          </Button>
        </div>
      </section>

      {/* Why it matters */}
      <section className="max-w-4xl mx-auto px-5 py-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Why filter changes matter</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          An RO purifier is only as clean as its dirtiest filter. Skipping a filter change doesn't just
          worsen taste — it shortens the life of the expensive RO membrane and lets chlorine, sediment
          and bacteria slip into your drinking water. In Jaipur, where TDS often crosses 800–1,200 ppm,
          a disciplined schedule is the single biggest factor in how long your purifier lasts.
        </p>
        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          {[
            { icon: Droplets, t: "Cleaner Water", d: "Consistent TDS and taste month after month." },
            { icon: ShieldCheck, t: "Longer Membrane Life", d: "Pre-filters protect the costly RO membrane." },
            { icon: Wrench, t: "Fewer Breakdowns", d: "Catches small issues before pumps fail." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-white/5 bg-card p-5">
              <b.icon className="w-5 h-5 text-primary" />
              <p className="mt-3 font-medium">{b.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filter schedule */}
      <section className="max-w-4xl mx-auto px-5 py-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Filter-by-filter change schedule</h2>
        <p className="mt-3 text-muted-foreground">
          These intervals are tuned for Jaipur water quality. If your input TDS is below 500 ppm, you
          may safely extend each interval by 25–30%.
        </p>
        <div className="mt-6 space-y-4">
          {FILTERS.map((f) => (
            <div key={f.name} className="rounded-2xl border border-white/5 bg-card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold">{f.name}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                  <Clock className="w-3.5 h-3.5" /> {f.life}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground"><span className="text-foreground/90 font-medium">Job:</span> {f.job}</p>
              <p className="mt-1 text-sm text-muted-foreground"><span className="text-foreground/90 font-medium">Change when:</span> {f.sign}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand notes */}
      <section className="max-w-4xl mx-auto px-5 py-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Brand-specific notes</h2>
        <p className="mt-3 text-muted-foreground">
          We service every major brand in Jaipur. Here's what to expect from the most common ones:
        </p>
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {BRANDS.map((b) => (
            <div key={b.name} className="rounded-2xl border border-white/5 bg-card p-5">
              <p className="font-semibold">{b.name}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{b.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section className="max-w-4xl mx-auto px-5 py-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">6 maintenance tips that extend RO life</h2>
        <ul className="mt-6 space-y-3">
          {TIPS.map((t) => (
            <li key={t} className="flex gap-3 text-sm md:text-base">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-muted-foreground">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-5 py-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
        <Accordion type="single" collapsible className="mt-4">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-5 py-10">
        <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-primary/10 to-transparent p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Due for a filter change?</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Book a same-day visit anywhere in Jaipur — we carry filters for Kent, Aquaguard, Pureit,
            Livpure and more.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/book-service">Book Service</Link>
            </Button>
            <Button variant="outline" asChild>
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`}>
                <Phone className="w-4 h-4 mr-2" /> Call {SITE.phone}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
