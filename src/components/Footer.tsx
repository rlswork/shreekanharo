import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { SITE } from "@/lib/site";
import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 mt-20">
      <div className="container mx-auto px-4 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <img src={logo} alt={`${SITE.name} logo`} className="w-10 h-10 rounded-lg object-cover" />
            <span className="font-bold text-lg">{SITE.name}</span>
          </Link>
          <p className="text-sm text-muted-foreground">{SITE.tagline}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Trusted RO & CCTV experts serving {SITE.city} for 7+ years.
          </p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
            className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#feda75] via-[#fa7e1e] via-40% to-[#d62976] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
              <Instagram className="w-5 h-5" />
            </span>
            <span>@{SITE.instagram}</span>
          </a>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/ro-water-purifier" className="hover:text-primary">RO Purifiers</Link></li>
            <li><Link to="/cctv-camera" className="hover:text-primary">CCTV Cameras</Link></li>
            <li><Link to="/plumbing" className="hover:text-primary">Plumbing</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link to="/book-service" className="hover:text-primary">Book a Service</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider">Services</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>RO Installation</li>
            <li>RO Repair & Service</li>
            <li>CCTV Installation</li>
            <li>CCTV Repair</li>
            <li>Geyser Installation & Repair</li>
            <li>Plumbing & Bathroom Fittings</li>
            <li>Annual Maintenance (AMC)</li>
            <li>Free Site Survey</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-primary" />{SITE.phone}</li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-primary" />{SITE.email}</li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary" />{SITE.address}</li>
            <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5 text-primary" />{SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-5 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. Made with ❤️ in India.
      </div>
    </footer>
  );
}
