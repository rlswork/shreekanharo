import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/assets/logo.jpg";


const links = [
  { to: "/", label: "Home", search: undefined as undefined | { category: "ro" | "cctv" | "plumbing" | "all" } },
  { to: "/services", label: "RO", search: { category: "ro" as const } },
  { to: "/services", label: "CCTV", search: { category: "cctv" as const } },
  { to: "/services", label: "Plumbing", search: { category: "plumbing" as const } },
  { to: "/services", label: "Services", search: { category: "all" as const } },
  { to: "/troubleshooting", label: "Troubleshooting", search: undefined },
  { to: "/about", label: "About", search: undefined },
  { to: "/contact", label: "Contact", search: undefined },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-nav border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 h-12 md:h-14">
        <Link to="/" className="flex items-center gap-2.5 group min-w-0">
          <img
            src={logo}
            alt={`${SITE.name} logo`}
            className="w-7 h-7 rounded-md object-cover opacity-95 shrink-0"
          />
          <span className="font-semibold tracking-tight truncate text-[12px] sm:text-[13px] md:text-[14px] leading-tight">
            Shree Kanha RO Sale and Service
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              search={l.search as any}
              className="px-3 py-1.5 text-[12.5px] font-normal text-foreground/70 hover:text-foreground rounded-full transition-colors"
              activeProps={{ className: "px-3 py-1.5 text-[12.5px] text-foreground rounded-full" }}
              activeOptions={{ exact: true, includeSearch: !!l.search }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/book-service"
            className="text-[12.5px] font-medium text-primary hover:text-primary/80 px-3 py-1.5 transition-colors"
          >
            Book Service →
          </Link>
        </div>


        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass-nav border-t border-border animate-fade-in">
          <nav className="max-w-6xl mx-auto flex flex-col p-4 gap-1">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                search={l.search as any}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-[15px] font-medium text-foreground/85 hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[15px] font-medium text-foreground/85">Appearance</span>
              <ThemeToggle />
            </div>
            <Link
              to="/book-service"
              onClick={() => setOpen(false)}
              className="mt-2 px-4 py-3 rounded-full bg-primary text-primary-foreground text-center text-sm font-medium"
            >
              Book a Service
            </Link>
          </nav>
        </div>
      )}

    </header>
  );
}
