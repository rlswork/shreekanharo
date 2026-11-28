import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, MessageCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export const Route = createFileRoute("/book-service")({
  validateSearch: z.object({ serviceType: z.string().optional() }),
  head: () => ({
    meta: [
      { title: `Book RO or CCTV Service Online in ${SITE.city}` },
      { name: "description", content: `Book your RO water purifier or CCTV camera service online in ${SITE.city}. Instant WhatsApp confirmation. Same-day service available.` },
      { property: "og:title", content: `Book a Service | ${SITE.name}` },
      { property: "og:description", content: "Book online and get instant WhatsApp confirmation." },
      { property: "og:url", content: "https://shreekanharo.lovable.app/book-service" },
    ],
    links: [{ rel: "canonical", href: "https://shreekanharo.lovable.app/book-service" }],
  }),
  component: BookServicePage,
});

const SERVICE_TYPES = [
  "RO Installation",
  "RO Repair",
  "RO Service / Filter Change",
  "RO Annual Maintenance Contract (AMC)",
  "CCTV Camera Installation",
  "CCTV Camera Repair",
  "DVR/NVR Setup",
  "CCTV AMC",
  "Geyser Installation",
  "Geyser Repair & Service",
  "Plumbing Installation (Tap, Sink, Pipe)",
  "Plumbing Repair (Leakage, Blockage)",
  "Bathroom Fittings Installation",
  "Water Tank Cleaning",
  "Free Site Survey",
] as const;

const TIME_SLOTS = ["Morning (9AM–12PM)", "Afternoon (12PM–3PM)", "Evening (3PM–6PM)"] as const;

const today = new Date();
today.setHours(0, 0, 0, 0);

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Invalid email").max(255).optional().or(z.literal("")),
  city: z.string().trim().min(2, "City is required").max(80),
  address: z.string().trim().min(5, "Address is required").max(300),
  serviceType: z.enum(SERVICE_TYPES, { message: "Select a service" }),
  brand: z.string().trim().max(60).optional().or(z.literal("")),
  date: z.date({ message: "Pick a preferred date" }).refine((d) => d >= today, "Date must be today or in the future"),
  timeSlot: z.enum(TIME_SLOTS, { message: "Select a time slot" }),
  problem: z.string().trim().max(500).optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

function BookServicePage() {
  const [submitted, setSubmitted] = useState(false);
  const { serviceType: requestedService } = Route.useSearch();
  const initialService = SERVICE_TYPES.find((service) => service === requestedService);
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      city: "",
      address: "",
      brand: "",
      problem: "",
      ...(initialService ? { serviceType: initialService } : {}),
    },
  });
  useEffect(() => {
    const queryService = new URLSearchParams(window.location.search).get("serviceType");
    const service = SERVICE_TYPES.find((option) => option === requestedService || option === queryService);
    if (service) form.setValue("serviceType", service, { shouldValidate: true });
  }, [form, requestedService]);

  const onSubmit = (data: FormData) => {
    const message =
      `🔔 *New Service Booking Alert!*\n` +
      `━━━━━━━━━━━━━━\n` +
      `👤 *Name:* ${data.name}\n` +
      `📞 *Mobile:* ${data.mobile}\n` +
      `📧 *Email:* ${data.email || "—"}\n` +
      `📍 *Address:* ${data.address}, ${data.city}\n` +
      `🔧 *Service:* ${data.serviceType}\n` +
      `🏷️ *Brand:* ${data.brand || "—"}\n` +
      `📅 *Date:* ${format(data.date, "PPP")}\n` +
      `⏰ *Time Slot:* ${data.timeSlot}\n` +
      `📝 *Issue:* ${data.problem || "—"}\n` +
      `━━━━━━━━━━━━━━\n` +
      `Please call back to confirm!`;

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    toast.success("Booking submitted!", {
      description: "Our team will contact you shortly to confirm.",
    });
    setSubmitted(true);
    form.reset();
  };

  const errors = form.formState.errors;

  return (
    <div className="pt-20 pb-14">
      <section className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
            BOOK A SERVICE
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Book Your <span className="text-gradient">Service Visit</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Fill the form — we'll send your booking instantly to our team via WhatsApp.
          </p>
        </div>

        {submitted && (
          <div className="glass-card rounded-2xl p-5 mb-6 flex items-start gap-3 border-whatsapp/40">
            <CheckCircle2 className="w-6 h-6 text-whatsapp shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Your service has been booked!</p>
              <p className="text-sm text-muted-foreground">
                Our team will contact you shortly to confirm. You can submit another booking below.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={form.handleSubmit(onSubmit)} className="glass-card rounded-2xl p-6 md:p-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="bs-name">Full Name *</Label>
              <Input id="bs-name" {...form.register("name")} placeholder="Your full name" className="mt-1.5" />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="bs-mobile">Mobile Number *</Label>
              <Input id="bs-mobile" {...form.register("mobile")} placeholder="10-digit mobile" inputMode="numeric" maxLength={10} className="mt-1.5" />
              {errors.mobile && <p className="text-xs text-destructive mt-1">{errors.mobile.message}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="bs-email">Email Address</Label>
              <Input id="bs-email" type="email" {...form.register("email")} placeholder="you@example.com" className="mt-1.5" />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <Label htmlFor="bs-city">City / Area *</Label>
              <Input id="bs-city" {...form.register("city")} placeholder="e.g. Jaipur" className="mt-1.5" />
              {errors.city && <p className="text-xs text-destructive mt-1">{errors.city.message}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="bs-address">Full Address *</Label>
            <Textarea id="bs-address" {...form.register("address")} placeholder="House / shop no., street, landmark" className="mt-1.5" rows={2} />
            {errors.address && <p className="text-xs text-destructive mt-1">{errors.address.message}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="bs-service">Service Type *</Label>
              <Select value={form.watch("serviceType")} onValueChange={(v) => form.setValue("serviceType", v as FormData["serviceType"], { shouldValidate: true })}>
                <SelectTrigger id="bs-service" className="mt-1.5"><SelectValue placeholder="Select service" /></SelectTrigger>
                <SelectContent>
                  {SERVICE_TYPES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.serviceType && <p className="text-xs text-destructive mt-1">{errors.serviceType.message}</p>}
            </div>
            <div>
              <Label htmlFor="bs-brand">Product Brand</Label>
              <Input id="bs-brand" {...form.register("brand")} placeholder="e.g. Kent, Hikvision" className="mt-1.5" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="flex flex-col">
              <Label htmlFor="bs-date">Preferred Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button id="bs-date" type="button" variant="outline" className={cn("mt-1.5 justify-start text-left font-normal", !form.watch("date") && "text-muted-foreground")}>
                    <CalendarIcon className="w-4 h-4" />
                    {form.watch("date") ? format(form.watch("date"), "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={form.watch("date")}
                    onSelect={(d) => d && form.setValue("date", d, { shouldValidate: true })}
                    disabled={(d) => d < today}
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
              {errors.date && <p className="text-xs text-destructive mt-1">{errors.date.message}</p>}
            </div>
            <div>
              <Label htmlFor="bs-time">Preferred Time Slot *</Label>
              <Select onValueChange={(v) => form.setValue("timeSlot", v as FormData["timeSlot"], { shouldValidate: true })}>
                <SelectTrigger id="bs-time" className="mt-1.5"><SelectValue placeholder="Select time slot" /></SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.timeSlot && <p className="text-xs text-destructive mt-1">{errors.timeSlot.message}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="bs-problem">Problem Description</Label>
            <Textarea id="bs-problem" {...form.register("problem")} placeholder="Briefly describe the issue" rows={3} className="mt-1.5" />
          </div>

          <Button type="submit" variant="hero" size="xl" className="w-full">
            Book My Service
          </Button>
        </form>

        <div className="mt-10 text-center glass-card rounded-2xl p-6">
          <p className="text-muted-foreground mb-3">Or contact us directly on WhatsApp</p>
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
