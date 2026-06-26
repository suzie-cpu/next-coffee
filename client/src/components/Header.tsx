/**
 * NEXT COFFEE — HEADER COMPONENT
 * Design: Botanical Luxury | Forest Green bg | Cream text | Gold hover
 * Sticky header with scroll-aware opacity, mobile hamburger menu
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const LOGO_URL = "/manus-storage/next-coffee-logo_71e859cb.webp";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "oklch(0.20 0.07 160 / 0.97)"
          : "oklch(0.20 0.07 160 / 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid oklch(0.72 0.09 65 / 0.15)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 32px oklch(0.10 0.04 160 / 0.4)" : "none",
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="https://www.nextcoffee.co.za/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src={LOGO_URL}
              alt="Next Coffee Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`nav-link ${location === link.href ? "active" : ""}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/menu">
              <span className="btn-luxury text-sm">View Menu</span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 text-[oklch(0.95_0.025_80)]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: mobileOpen ? "400px" : "0",
          background: "oklch(0.18 0.07 160 / 0.98)",
          borderTop: mobileOpen ? "1px solid oklch(0.72 0.09 65 / 0.2)" : "none",
        }}
      >
        <nav className="container py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className="block py-3 px-2 font-['DM_Sans'] text-sm font-medium tracking-widest uppercase transition-colors duration-200"
                style={{
                  color: location === link.href
                    ? "oklch(0.72 0.09 65)"
                    : "oklch(0.90 0.02 80)",
                  borderBottom: "1px solid oklch(0.72 0.09 65 / 0.1)",
                }}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <div className="pt-4">
            <Link href="/menu">
              <span className="btn-luxury-solid w-full justify-center text-sm">
                View Menu
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
