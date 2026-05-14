import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram } from "lucide-react";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact RO & CCTV Service in ${SITE.city}` },
      { name: "description", content: `Contact ${SITE.name} for RO water purifier and CCTV camera service in ${SITE.city}. Call, email or WhatsApp now.` },
      { property: "og:title", content: `Contact ${SITE.name}` },
      { property: "og:description", content: "Call, WhatsApp or visit our shop in your city." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://shreekanharo.lovable.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const items = [
    { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: SITE.phone, href: buildWhatsAppLink("Hi! I need help with RO/CCTV service.") },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Address", value: SITE.address },
    { icon: Clock, label: "Hours", value: SITE.hours },
    { icon: Instagram, label: "Instagram", value: `@${SITE.instagram}`, href: SITE.instagramUrl },
  ];
  return (
    <div className="pt-24">
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Contact <span className="text-gradient">RO &amp; CCTV Service</span> in {SITE.city}
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
          Have questions? Want a free site survey? Call, WhatsApp, or visit our shop in {SITE.city}.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {items.map((i) => {
            const content = (
              <>
                <div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center text-primary mb-4">
                  <i.icon className="w-5 h-5" />
                </div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{i.label}</div>
                <div className="font-semibold mt-1">{i.value}</div>
              </>
            );
            return i.href ? (
              <a key={i.label} href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="glass-card rounded-2xl p-6 hover:border-primary/60 transition">
                {content}
              </a>
            ) : (
              <div key={i.label} className="glass-card rounded-2xl p-6">{content}</div>
            );
          })}
        </div>

        <div className="mt-12 text-center flex flex-wrap gap-3 justify-center">
          <Button asChild variant="hero" size="lg"><Link to="/book-service">Book a Service</Link></Button>
          <Button asChild variant="whatsapp" size="lg">
            <a href={buildWhatsAppLink("Hi! I need help with RO/CCTV service.")} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
