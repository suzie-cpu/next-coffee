/**
 * NEXT COFFEE — FOOTER COMPONENT
 * Design: Dark forest green luxury | Cream text | Gold hover accents
 * Four-column layout: Logo+tagline | Quick Links | Trading Hours | Contact
 */
import { Link } from "wouter";

const LOGO_URL = "/manus-storage/next-coffee-logo_71e859cb.webp";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "oklch(0.15 0.06 160)",
        borderTop: "1px solid oklch(0.72 0.09 65 / 0.2)",
      }}
    >
      {/* Gold top rule */}
      <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, oklch(0.72 0.09 65), transparent)" }} />

      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1: Logo + Tagline + Social */}
          <div className="lg:col-span-1">
            <a
              href="https://www.nextcoffee.co.za/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mb-5"
            >
              <img src={LOGO_URL} alt="Next Coffee" className="h-20 w-auto object-contain" />
            </a>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
            >
              By Caffeine &amp; Culture.<br />
              Where every cup tells a story.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/nextcoffee_pmb?igsh=MTh5czlqamp3YWQxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/share/1BPAZJrqKu/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.tiktok.com/@nextcoffee_pmb?_r=1&_t=ZS-97QsuyhGolw"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              className="mb-5 text-xs font-medium tracking-widest uppercase"
              style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Quick Links
            </h4>
            <div className="gold-rule-left mb-5" />
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Menu", href: "/menu" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm transition-colors duration-200 hover:text-[oklch(0.72_0.09_65)]"
                      style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Trading Hours */}
          <div>
            <h4
              className="mb-5 text-xs font-medium tracking-widest uppercase"
              style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Trading Hours
            </h4>
            <div className="gold-rule-left mb-5" />
            <ul className="space-y-2.5">
              {[
                { day: "Mon – Thu", hours: "6:30am – 6:00pm" },
                { day: "Fri – Sat", hours: "6:30am – 10:00pm" },
                { day: "Sunday", hours: "7:00am – 6:00pm" },
              ].map((item) => (
                <li key={item.day} className="flex justify-between gap-4">
                  <span
                    className="text-sm"
                    style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.day}
                  </span>
                  <span
                    className="text-sm text-right"
                    style={{ color: "oklch(0.90 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4
              className="mb-5 text-xs font-medium tracking-widest uppercase"
              style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Find Us
            </h4>
            <div className="gold-rule-left mb-5" />
            <ul className="space-y-3">
              <li
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
              >
                122 Town Bush Rd<br />
                Northern Park<br />
                Pietermaritzburg, 3201
              </li>
              <li>
                <a
                  href="tel:0638735467"
                  className="text-sm transition-colors duration-200 hover:text-[oklch(0.72_0.09_65)]"
                  style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  063 873 5467
                </a>
              </li>
              <li>
                <a
                  href="mailto:nextcoffeeinfo@gmail.com"
                  className="text-sm transition-colors duration-200 hover:text-[oklch(0.72_0.09_65)]"
                  style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  nextcoffeeinfo@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid oklch(0.72 0.09 65 / 0.15)" }}
        >
          <p
            className="text-xs tracking-wide"
            style={{ color: "oklch(0.55 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
          >
            © {currentYear} Next Coffee. All rights reserved.
          </p>
          <p
            className="text-xs tracking-wide"
            style={{ color: "oklch(0.55 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
          >
            By Caffeine &amp; Culture — Pietermaritzburg
          </p>
        </div>
      </div>
    </footer>
  );
}
