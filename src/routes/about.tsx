import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Award, Users, Clock, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About | Trusted RO & CCTV Experts in ${SITE.city}` },
      { name: "description", content: `${SITE.name} — 7+ years of trusted RO water purifier and CCTV camera service in ${SITE.city}. 500+ happy customers.` },
      { property: "og:title", content: `About ${SITE.name}` },
      { property: "og:description", content: "7+ years of trusted RO and CCTV expertise in your city." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://shreekanharo.lovable.app/about" }],
  }),
  component: AboutPage,
});

const stats = [
  { icon: Users, value: "500+", label: "Happy Customers" },
  { icon: Award, value: "7+", label: "Years Experience" },
  { icon: Clock, value: "24/7", label: "Support" },
  { icon: ShieldCheck, value: "100%", label: "Genuine Products" },
];

function AboutPage() {
  return (
    <div className="pt-20">
      <section className="container mx-auto px-4 py-16 text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          About <span className="text-gradient">{SITE.name}</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          For over a decade, {SITE.name} has been the trusted name in {SITE.city} for RO water purifier
          and CCTV security camera sales, installation, and service. We combine technical expertise with
          honest pricing to deliver complete peace of mind for homes, shops, and offices.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-2xl p-6 text-center">
              <s.icon className="w-7 h-7 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-gradient">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-14 grid md:grid-cols-2 gap-10">
        <div className="glass-card rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
          <p className="text-muted-foreground">
            To deliver pure water and reliable security to every home and business in {SITE.city}
            through honest service, genuine products, and certified expertise.
          </p>
        </div>
        <div className="glass-card rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3">Our Promise</h2>
          <p className="text-muted-foreground">
            Same-day service. Transparent pricing. Manufacturer-warrantied products.
            Certified technicians. No hidden charges. Ever.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-14 text-center">
        <Button asChild size="lg" variant="hero">
          <Link to="/book-service">Book a Service Now</Link>
        </Button>
      </section>
    </div>
  );
}
