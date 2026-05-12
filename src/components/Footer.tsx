import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Instagram, MessageCircle } from "lucide-react";
import { SITE, buildWhatsAppLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[oklch(0.10_0_0)] mt-8">
      <div className="max-w-6xl mx-auto px-5 py-12 md:py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <Link to="/" className="text-base font-semibold tracking-tight">
            {SITE.name}
          </Link>
          <p className="text-sm text-muted-foreground mt-3 max-w-sm leading-relaxed">
            {SITE.tagline}. Serving {SITE.city} for 7+ years with premium
            installation and dependable after-sales support.
          </p>
          <a
            href={buildWhatsAppLink("Hi! I need help with RO/CCTV service.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-whatsapp text-whatsapp-foreground text-sm font-medium hover:opacity-90 transition"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-foreground/60 mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-[13px] text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground transition">Contact</Link></li>
            <li><Link to="/book-service" className="hover:text-foreground transition">Book a Service</Link></li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition inline-flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5" /> Instagram
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-foreground/60 mb-4">Services</h3>
          <ul className="space-y-2.5 text-[13px] text-muted-foreground">
            <li><Link to="/ro-water-purifier" className="hover:text-foreground transition">RO Installation</Link></li>
            <li><Link to="/ro-water-purifier" className="hover:text-foreground transition">RO Repair & Service</Link></li>
            <li><Link to="/cctv-camera" className="hover:text-foreground transition">CCTV Installation</Link></li>
            <li><Link to="/cctv-camera" className="hover:text-foreground transition">CCTV Repair</Link></li>
            <li><Link to="/services" className="hover:text-foreground transition">Geyser Installation & Repair</Link></li>
            <li><Link to="/plumbing" className="hover:text-foreground transition">Plumbing & Bathroom Fittings</Link></li>
            <li><Link to="/services" className="hover:text-foreground transition">Annual Maintenance (AMC)</Link></li>
            <li><Link to="/book-service" className="hover:text-foreground transition">Free Site Survey</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-foreground/60 mb-4">Get in touch</h3>
          <ul className="space-y-3 text-[13px] text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-foreground/70" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-foreground">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-foreground/70" />
              <a href={`mailto:${SITE.email}`} className="hover:text-foreground break-all">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-foreground/70" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-foreground/70" />
              <span>{SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-5 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-muted-foreground">
          <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
          <div className="flex gap-5">
            <Link to="/contact" className="hover:text-foreground">Support</Link>
            <Link to="/about" className="hover:text-foreground">Company</Link>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
