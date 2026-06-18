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
  Camera,
  Video,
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

const TITLE = "CCTV Installation in Jaipur | Same-Day Setup & Repair";
const DESCRIPTION =
  "CCTV installation in Jaipur — Hikvision, CP Plus, Dahua. Free site survey, same-day setup. HD/4K cameras, DVR/NVR, mobile view. Book now.";
const URL = "https://shreekanharo.lovable.app/cctv-installation-jaipur";

const FAQS = [
  { q: "How much does CCTV installation cost in Jaipur?", a: "A complete 2-camera HD setup with DVR & 500GB storage starts at ₹8,999 (all inclusive). A 4-camera home package starts at ₹15,999. We share an exact quote after a free site survey." },
  { q: "Which brand of CCTV is best — Hikvision, CP Plus or Dahua?", a: "All three are reliable. Hikvision and Dahua have stronger image quality at the higher end (4MP/4K). CP Plus offers excellent value for budget HD setups. We recommend based on your location, lighting, and budget." },
  { q: "Can I view the cameras on my mobile phone?", a: "Yes — every installation includes mobile app setup (Hik-Connect, gCMOB, iVMS) so you can view live and recorded footage from anywhere. Cloud backup is also available." },
  { q: "Do you provide a warranty?", a: "Yes. All cameras and DVR/NVR carry the manufacturer's 1–2 year warranty. We also offer service warranty on installation and free first-year support on most packages." },
  { q: "How long does installation take?", a: "A 2–4 camera setup is usually completed the same day (3–5 hours). Larger 8+ camera commercial setups may take 1–2 days." },
  { q: "Do you do CCTV repair for existing systems?", a: "Yes — we repair all brands and models, including DVR/NVR issues, camera replacement, hard disk recovery, and mobile-view reconfiguration." },
];

export const Route = createFileRoute("/cctv-installation-jaipur")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "CCTV installation Jaipur, CCTV camera installation, Hikvision dealer Jaipur, CP Plus installation, security camera setup, CCTV repair near me" },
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
            reviewCount: "280",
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
  component: CCTVInstallationPage,
});

const SERVICE_TYPES = [
  "New CCTV Installation (Home)",
  "New CCTV Installation (Shop / Office)",
  "Add More Cameras to Existing Setup",
  "CCTV Repair / Not Working",
  "DVR/NVR Setup & Mobile View Configuration",
  "Annual Maintenance (AMC)",
  "Free Site Survey & Quote",
] as const;

const CAMERA_COUNT = ["1–2 cameras", "3–4 cameras", "5–8 cameras", "8+ cameras", "Not sure — need advice"] as const;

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
  cameras: z.enum(CAMERA_COUNT, { message: "Select camera count" }),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

function CCTVInstallationPage() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", mobile: "", address: "", notes: "" },
  });

  const onSubmit = (data: FormData) => {
    const message =
      `📹 *CCTV Installation Request — Jaipur*\n` +
      `━━━━━━━━━━━━━━\n` +
      `👤 *Name:* ${data.name}\n` +
      `📞 *Mobile:* ${data.mobile}\n` +
      `📍 *Area:* ${data.area}\n` +
      `🏠 *Address:* ${data.address}\n` +
      `🔧 *Service:* ${data.serviceType}\n` +
      `🎥 *Cameras:* ${data.cameras}\n` +
      `📝 *Notes:* ${data.notes || "—"}\n` +
      `━━━━━━━━━━━━━━\n` +
      `Source: CCTV Installation Jaipur page`;

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    toast.success("Request sent!", {
      description: "Our team will call you within 15 minutes.",
    });
    setSubmitted(true);
    form.reset();
  };

  const errors = form.formState.errors;

  const features = [
    { icon: Clock, title: "Same-Day Installation", desc: "Most jobs completed the same day — survey, install, configure & mobile view." },
    { icon: ShieldCheck, title: "Genuine Brands", desc: "Authorised dealer for Hikvision, CP Plus, Dahua — full manufacturer warranty." },
    { icon: Camera, title: "HD to 4K Cameras", desc: "2MP, 4MP, 5MP & 8MP options. Bullet, Dome, PTZ & IP cameras." },
    { icon: Video, title: "Mobile + Cloud View", desc: "Watch live from anywhere on your phone. Cloud backup optional." },
  ];

  const packages = [
    { name: "Starter — 2 Cameras", price: "₹8,999", inc: "2× 2MP HD cameras + 4ch DVR + 500GB HDD + cabling + installation" },
    { name: "Home — 4 Cameras", price: "₹15,999", inc: "4× 2MP HD cameras + 4ch DVR + 1TB HDD + cabling + mobile view setup" },
    { name: "Shop / Office — 4 Cameras 4MP", price: "₹22,999", inc: "4× 4MP cameras + 4ch DVR + 1TB HDD + UPS-ready + mobile + cloud setup" },
    { name: "Premium — 8 Cameras 4K", price: "₹49,999", inc: "8× 4K IP cameras + 8ch NVR (PoE) + 2TB HDD + cloud backup + AMC" },
  ];

  return (
    <div className="pt-20 pb-14">
      {/* HERO */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" /> SERVING ALL OF JAIPUR
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              CCTV Installation in <span className="text-gradient">Jaipur</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Same-day CCTV camera installation, repair & AMC across Jaipur. Hikvision, CP Plus
              & Dahua — for homes, shops, offices and warehouses. Free on-site survey & quote.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild variant="hero" size="lg">
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                  <Phone className="w-4 h-4" /> Call {SITE.phone}
                </a>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsAppLink("Hi! I want a CCTV installation quote in Jaipur. Please call me.")}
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
              <span>4.9/5 · 280+ Google reviews · Open {SITE.hours}</span>
            </div>
          </div>

          {/* BOOKING FORM */}
          <div id="book" className="glass-card rounded-2xl p-6 md:p-7 border border-primary/20">
            <h2 className="text-xl font-semibold tracking-tight">
              Get a Free CCTV Quote — Callback in 15 Min
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Sent instantly to our team on WhatsApp. No spam.
            </p>

            {submitted && (
              <div className="mt-4 rounded-xl p-3 flex items-start gap-2 bg-whatsapp/10 border border-whatsapp/40">
                <CheckCircle2 className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" />
                <p className="text-sm">
                  Request received! Our team will call you shortly.
                </p>
              </div>
            )}

            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="c-name">Full Name *</Label>
                  <Input id="c-name" {...form.register("name")} placeholder="Your name" className="mt-1.5" />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="c-mobile">Mobile *</Label>
                  <Input
                    id="c-mobile"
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
                <Label htmlFor="c-area">Area in Jaipur *</Label>
                <Select
                  onValueChange={(v) =>
                    form.setValue("area", v as FormData["area"], { shouldValidate: true })
                  }
                >
                  <SelectTrigger id="c-area" className="mt-1.5">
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
                <Label htmlFor="c-addr">Address / Landmark *</Label>
                <Textarea
                  id="c-addr"
                  {...form.register("address")}
                  placeholder="House no., street, landmark"
                  rows={2}
                  className="mt-1.5"
                />
                {errors.address && <p className="text-xs text-destructive mt-1">{errors.address.message}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="c-svc">Service Needed *</Label>
                  <Select
                    onValueChange={(v) =>
                      form.setValue("serviceType", v as FormData["serviceType"], { shouldValidate: true })
                    }
                  >
                    <SelectTrigger id="c-svc" className="mt-1.5">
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
                  <Label htmlFor="c-cams">Number of Cameras *</Label>
                  <Select
                    onValueChange={(v) =>
                      form.setValue("cameras", v as FormData["cameras"], { shouldValidate: true })
                    }
                  >
                    <SelectTrigger id="c-cams" className="mt-1.5">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {CAMERA_COUNT.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.cameras && (
                    <p className="text-xs text-destructive mt-1">{errors.cameras.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="c-notes">Any specific requirements?</Label>
                <Textarea
                  id="c-notes"
                  {...form.register("notes")}
                  placeholder="e.g. need night vision, outdoor coverage, mobile app, cloud backup…"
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

      {/* PACKAGES */}
      <section className="container mx-auto px-4 max-w-6xl mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            CCTV Installation Packages
          </h2>
          <p className="mt-3 text-muted-foreground">
            Transparent, all-inclusive pricing. Cameras + DVR/NVR + storage + cabling + installation.
          </p>
        </div>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((p) => (
            <div key={p.name} className="glass-card rounded-2xl p-6 flex flex-col">
              <h3 className="font-semibold">{p.name}</h3>
              <div className="mt-2 text-3xl font-bold text-gradient">{p.price}</div>
              <p className="text-sm text-muted-foreground mt-3 flex-1">{p.inc}</p>
              <Button asChild className="mt-4 w-full" variant="hero">
                <a href="#book">Get This Package</a>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* AREAS */}
      <section className="container mx-auto px-4 max-w-6xl mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            CCTV Installation Across Jaipur
          </h2>
          <p className="mt-3 text-muted-foreground">
            We cover every major locality — typical survey-to-install turnaround is 24 hours.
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
              q: "How much does CCTV installation cost in Jaipur?",
              a: "A complete 2-camera HD setup with DVR & 500GB storage starts at ₹8,999 (all inclusive). A 4-camera home package starts at ₹15,999. We share an exact quote after a free site survey.",
            },
            {
              q: "Which brand of CCTV is best — Hikvision, CP Plus or Dahua?",
              a: "All three are reliable. Hikvision and Dahua have stronger image quality at the higher end (4MP/4K). CP Plus offers excellent value for budget HD setups. We recommend based on your location, lighting, and budget.",
            },
            {
              q: "Can I view the cameras on my mobile phone?",
              a: "Yes — every installation includes mobile app setup (Hik-Connect, gCMOB, iVMS) so you can view live and recorded footage from anywhere. Cloud backup is also available.",
            },
            {
              q: "Do you provide a warranty?",
              a: "Yes. All cameras and DVR/NVR carry the manufacturer's 1–2 year warranty. We also offer service warranty on installation and free first-year support on most packages.",
            },
            {
              q: "How long does installation take?",
              a: "A 2–4 camera setup is usually completed the same day (3–5 hours). Larger 8+ camera commercial setups may take 1–2 days.",
            },
            {
              q: "Do you do CCTV repair for existing systems?",
              a: "Yes — we repair all brands and models, including DVR/NVR issues, camera replacement, hard disk recovery, and mobile-view reconfiguration.",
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
            Ready to Secure Your Property?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Free on-site survey & quote across Jaipur — no obligation.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="hero" size="lg">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                <Phone className="w-4 h-4" /> {SITE.phone}
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={buildWhatsAppLink("Hi! I want a CCTV installation quote in Jaipur. Please call me.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/cctv-camera">See CCTV Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
