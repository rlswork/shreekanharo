import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Wrench,
  Droplets,
  CheckCircle2,
  MessageCircle,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SITE, buildWhatsAppLink } from "@/lib/site";

const TITLE = "RO Service Near Me in Jaipur | Same-Day RO Repair & AMC";
const DESCRIPTION =
  "Looking for RO service near you in Jaipur? Book same-day RO repair, filter change, installation & AMC. All brands — Kent, Aquaguard, Pureit, Livpure. Call now.";
const URL = "https://shreekanharo.lovable.app/ro-service-near-me-jaipur";

const FAQS = [
  { q: "How quickly can you reach me?", a: "For most areas in Jaipur our technicians reach within 60–90 minutes. For outskirts (Sirsi Road, outer Ajmer Road) it may take up to 2 hours." },
  { q: "Do you service all RO brands?", a: "Yes — Kent, Aquaguard, Pureit, Livpure, Blue Star, AO Smith, Havells and unbranded/local RO systems. We carry universal filters and brand-specific membranes." },
  { q: "How much does RO service cost in Jaipur?", a: "General service starts at ₹399. Filter change packages start at ₹799. Membrane change ₹1,200–₹1,800 depending on brand. We share an exact quote on call before sending the technician." },
  { q: "Do you offer AMC (Annual Maintenance)?", a: "Yes. Our AMC covers 3 services in the year, all labour, and discounts on spares. Plans start at ₹1,499/year." },
  { q: "Is there a visit charge if I don't get the service done?", a: "A nominal ₹150 visit charge applies only if you choose not to proceed. If you book any service, the visit is free." },
];

export const Route = createFileRoute("/ro-service-near-me-jaipur")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "RO service near me, RO repair Jaipur, RO service Jaipur, water purifier service Jaipur, Kent RO service, Aquaguard service Jaipur" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE.name,
          telephone: SITE.phone,
          email: SITE.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: SITE.address,
            addressLocality: "Jaipur",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
          areaServed: "Jaipur",
          openingHours: "Mo-Su 07:00-22:00",
          url: URL,
          priceRange: "₹₹",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "350",
          },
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
  component: ROServiceNearMePage,
});

const SERVICE_TYPES = [
  "RO Repair (not working / leaking)",
  "RO Filter / Membrane Change",
  "RO Installation",
  "RO Annual Maintenance (AMC)",
  "Free Water Test & Survey",
] as const;

const AREAS = [
  "Vaishali Nagar",
  "Mansarovar",
  "Malviya Nagar",
  "Jagatpura",
  "C-Scheme",
  "Vidhyadhar Nagar",
  "Pratap Nagar",
  "Sanganer",
  "Jhotwara",
  "Hathoj / Manglam City",
  "Sirsi Road",
  "Ajmer Road",
  "Tonk Road",
  "Other / Outside listed areas",
] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  area: z.enum(AREAS, { message: "Select your area" }),
  address: z.string().trim().min(5, "Address / landmark is required").max(300),
  serviceType: z.enum(SERVICE_TYPES, { message: "Select a service" }),
  brand: z.string().trim().max(60).optional().or(z.literal("")),
  problem: z.string().trim().max(500).optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

function ROServiceNearMePage() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", mobile: "", address: "", brand: "", problem: "" },
  });

  const onSubmit = (data: FormData) => {
    const message =
      `🚰 *RO Service Request — Jaipur*\n` +
      `━━━━━━━━━━━━━━\n` +
      `👤 *Name:* ${data.name}\n` +
      `📞 *Mobile:* ${data.mobile}\n` +
      `📍 *Area:* ${data.area}\n` +
      `🏠 *Address:* ${data.address}\n` +
      `🔧 *Service:* ${data.serviceType}\n` +
      `🏷️ *Brand:* ${data.brand || "—"}\n` +
      `📝 *Issue:* ${data.problem || "—"}\n` +
      `━━━━━━━━━━━━━━\n` +
      `Source: RO Service Near Me page`;

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    toast.success("Request sent!", {
      description: "Our technician will call you within 15 minutes.",
    });
    setSubmitted(true);
    form.reset();
  };

  const errors = form.formState.errors;

  const features = [
    { icon: Clock, title: "Same-Day Service", desc: "Technician at your door within 60–90 mins in most Jaipur areas." },
    { icon: ShieldCheck, title: "All Brands Serviced", desc: "Kent, Aquaguard, Pureit, Livpure, Blue Star & more." },
    { icon: Wrench, title: "Genuine Spare Parts", desc: "Original filters & membranes with service warranty." },
    { icon: Droplets, title: "Transparent Pricing", desc: "Upfront quote on call — no hidden charges, ever." },
  ];

  return (
    <div className="pt-24 pb-20">
      {/* HERO */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" /> SERVING ALL OF JAIPUR
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              RO Service <span className="text-gradient">Near Me</span> in Jaipur
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Same-day RO water purifier repair, filter change, installation and AMC across
              Jaipur. Trusted by 5,000+ homes & offices. Book in 30 seconds — we'll call you
              back within 15 minutes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild variant="hero" size="lg">
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                  <Phone className="w-4 h-4" /> Call {SITE.phone}
                </a>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsAppLink("Hi! I need RO service in Jaipur. Please call me back.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Now
                </a>
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span>4.9/5 · 350+ Google reviews · Open {SITE.hours}</span>
            </div>
          </div>

          {/* BOOKING FORM */}
          <div id="book" className="glass-card rounded-2xl p-6 md:p-7 border border-primary/20">
            <h2 className="text-xl font-semibold tracking-tight">
              Book RO Service — Get Callback in 15 Min
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Sent instantly to our team on WhatsApp. No spam.
            </p>

            {submitted && (
              <div className="mt-4 rounded-xl p-3 flex items-start gap-2 bg-whatsapp/10 border border-whatsapp/40">
                <CheckCircle2 className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" />
                <p className="text-sm">
                  Request received! A technician will call you shortly.
                </p>
              </div>
            )}

            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ro-name">Full Name *</Label>
                  <Input id="ro-name" {...form.register("name")} placeholder="Your name" className="mt-1.5" />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="ro-mobile">Mobile *</Label>
                  <Input
                    id="ro-mobile"
                    {...form.register("mobile")}
                    placeholder="10-digit number"
                    inputMode="numeric"
                    maxLength={10}
                    className="mt-1.5"
                  />
                  {errors.mobile && <p className="text-xs text-destructive mt-1">{errors.mobile.message}</p>}
                </div>
              </div>

              <div>
                <Label htmlFor="ro-area">Area in Jaipur *</Label>
                <Select
                  onValueChange={(v) =>
                    form.setValue("area", v as FormData["area"], { shouldValidate: true })
                  }
                >
                  <SelectTrigger id="ro-area" className="mt-1.5">
                    <SelectValue placeholder="Select your area" />
                  </SelectTrigger>
                  <SelectContent>
                    {AREAS.map((a) => (
                      <SelectItem key={a} value={a}>
                        {a}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.area && <p className="text-xs text-destructive mt-1">{errors.area.message}</p>}
              </div>

              <div>
                <Label htmlFor="ro-addr">Address / Landmark *</Label>
                <Textarea
                  id="ro-addr"
                  {...form.register("address")}
                  placeholder="House no., street, landmark"
                  rows={2}
                  className="mt-1.5"
                />
                {errors.address && <p className="text-xs text-destructive mt-1">{errors.address.message}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ro-svc">Service Needed *</Label>
                  <Select
                    onValueChange={(v) =>
                      form.setValue("serviceType", v as FormData["serviceType"], { shouldValidate: true })
                    }
                  >
                    <SelectTrigger id="ro-svc" className="mt-1.5">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_TYPES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.serviceType && (
                    <p className="text-xs text-destructive mt-1">{errors.serviceType.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="ro-brand">RO Brand</Label>
                  <Input
                    id="ro-brand"
                    {...form.register("brand")}
                    placeholder="e.g. Kent, Aquaguard"
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="ro-problem">Briefly describe the issue</Label>
                <Textarea
                  id="ro-problem"
                  {...form.register("problem")}
                  placeholder="e.g. water tastes salty, no water output, leaking…"
                  rows={2}
                  className="mt-1.5"
                />
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full">
                <MessageCircle className="w-4 h-4" /> Send via WhatsApp
              </Button>
              <p className="text-[11px] text-muted-foreground text-center">
                By submitting, you agree to be contacted on WhatsApp & phone.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container mx-auto px-4 max-w-6xl mt-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-3">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AREAS SERVED */}
      <section className="container mx-auto px-4 max-w-6xl mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            RO Service in Every Corner of Jaipur
          </h2>
          <p className="mt-3 text-muted-foreground">
            Our technicians cover all major localities — usually reaching you within 60–90 minutes.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {AREAS.filter((a) => a !== "Other / Outside listed areas").map((a) => (
            <span
              key={a}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-foreground/85"
            >
              {a}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 max-w-3xl mt-20">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-4">
          {[
            {
              q: "How quickly can you reach me?",
              a: "For most areas in Jaipur our technicians reach within 60–90 minutes. For outskirts (Sirsi Road, outer Ajmer Road) it may take up to 2 hours.",
            },
            {
              q: "Do you service all RO brands?",
              a: "Yes — Kent, Aquaguard, Pureit, Livpure, Blue Star, AO Smith, Havells and unbranded/local RO systems. We carry universal filters and brand-specific membranes.",
            },
            {
              q: "How much does RO service cost in Jaipur?",
              a: "General service starts at ₹399. Filter change packages start at ₹799. Membrane change ₹1,200–₹1,800 depending on brand. We share an exact quote on call before sending the technician.",
            },
            {
              q: "Do you offer AMC (Annual Maintenance)?",
              a: "Yes. Our AMC covers 3 services in the year, all labour, and discounts on spares. Plans start at ₹1,499/year.",
            },
            {
              q: "Is there a visit charge if I don't get the service done?",
              a: "A nominal ₹150 visit charge applies only if you choose not to proceed. If you book any service, the visit is free.",
            },
          ].map((item) => (
            <div key={item.q} className="glass-card rounded-2xl p-5">
              <h3 className="font-semibold">{item.q}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 max-w-4xl mt-20">
        <div className="glass-card rounded-3xl p-8 md:p-12 text-center border border-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Need RO Service Right Now?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Call us or send a message — same-day technician dispatch across Jaipur.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="hero" size="lg">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                <Phone className="w-4 h-4" /> {SITE.phone}
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={buildWhatsAppLink("Hi! I need RO service in Jaipur. Please call me back.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/book-service">Full Booking Form</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
