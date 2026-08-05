import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Droplets, Wrench, ShieldCheck, Camera, Video, Search, Flame, PipetteIcon, Bath } from "lucide-react";
import { SITE } from "@/lib/site";
import { z } from "zod";

type Category = "all" | "ro" | "cctv" | "plumbing";

const searchSchema = z.object({
  category: z.enum(["all", "ro", "cctv", "plumbing"]).optional().catch("all"),
});

export const Route = createFileRoute("/services")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: `RO, CCTV & Plumbing Services in ${SITE.city}` },
      { name: "description", content: `Complete RO water purifier, CCTV camera and plumbing services in ${SITE.city} — installation, repair, AMC, geyser fitting and free site survey.` },
      { property: "og:title", content: `RO, CCTV & Plumbing Services in ${SITE.city}` },
      { property: "og:description", content: "Installation, repair, AMC, plumbing and free site survey." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/services" },
    ],
    links: [{ rel: "canonical", href: "https://shreekanharo.lovable.app/services" }],
  }),
  component: ServicesPage,
});

const services: { num: string; icon: any; title: string; desc: string; category: Exclude<Category, "all"> | "other" }[] = [
  { num: "01", icon: Droplets, title: "RO Installation", desc: "Professional installation of all RO purifier brands at your home or office.", category: "ro" },
  { num: "02", icon: Wrench, title: "RO Repair & Service", desc: "Fast and reliable repair service for all makes and models of RO water purifiers.", category: "ro" },
  { num: "03", icon: ShieldCheck, title: "RO AMC Plan", desc: "Affordable Annual Maintenance Contracts to keep your purifier running perfectly.", category: "ro" },
  { num: "04", icon: Camera, title: "CCTV Installation", desc: "Complete CCTV camera setup for homes, shops, offices, and warehouses.", category: "cctv" },
  { num: "05", icon: Video, title: "CCTV Repair & Maintenance", desc: "Expert repair and maintenance for all CCTV brands and DVR/NVR systems.", category: "cctv" },
  { num: "06", icon: Flame, title: "Geyser Installation & Repair", desc: "Safe installation, servicing and repair of all electric and gas geysers.", category: "plumbing" },
  { num: "07", icon: PipetteIcon, title: "Plumbing Repair", desc: "Tap, pipe leakage, drain blockage and water line repairs by expert plumbers.", category: "plumbing" },
  { num: "08", icon: Bath, title: "Bathroom Fittings & Tank Cleaning", desc: "Bathroom fittings, sink installation and water tank cleaning services.", category: "plumbing" },
  { num: "09", icon: Search, title: "Free Site Survey", desc: "Book a free site inspection before installation — no hidden charges.", category: "other" },
];

const filters: { value: Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ro", label: "RO" },
  { value: "cctv", label: "CCTV" },
  { value: "plumbing", label: "Plumbing" },
];

function ServicesPage() {
  const { category = "all" } = Route.useSearch();
  const visible = services.filter((s) =>
    category === "all" ? true : s.category === category
  );

  return (
    <div className="pt-20">
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          RO, CCTV &amp; <span className="text-gradient">Plumbing Services</span> in {SITE.city}
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
          Complete solutions for water purification and security surveillance in {SITE.city}.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-14">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-center mb-6">
          What we offer
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map((f) => {
            const active = category === f.value;
            return (
              <Link
                key={f.value}
                to="/services"
                search={{ category: f.value }}
                replace
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"

                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((s) => (
            <article
              key={s.num}
              style={{ animationDuration: "350ms" }}
              className="glass-card rounded-2xl p-7 hover:border-primary/60 transition-all hover:-translate-y-1 group animate-fade-in"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <s.icon className="w-6 h-6" />
                </div>
                <span className="text-3xl font-bold text-primary/30">{s.num}</span>
              </div>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-muted-foreground mt-2">{s.desc}</p>
              <Link to="/book-service" className="inline-block mt-4 text-primary text-sm font-semibold hover:underline">
                Book Now →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="hero">
            <Link to="/book-service">Book a Service Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
