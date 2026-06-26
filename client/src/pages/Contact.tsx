/**
 * NEXT COFFEE — CONTACT US PAGE
 * Design: Botanical Luxury | Map + contact info split layout
 * Includes: Google Maps, trading hours, call/email/directions buttons, social links
 */
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { MapView } from "@/components/Map";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

const NEXT_COFFEE_ADDRESS = "122 Town Bush Rd, Northern Park, Pietermaritzburg, 3201";
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(NEXT_COFFEE_ADDRESS)}`;
const MAPS_EMBED_URL = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3460.123456789!2d30.3868!3d-29.6006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef6f9b5e5b5b5b5%3A0x1ef6f9b5e5b5b5b5!2s122+Town+Bush+Rd%2C+Northern+Park%2C+Pietermaritzburg%2C+3201!5e0!3m2!1sen!2sza!4v1234567890`;

const tradingHours = [
  { days: "Monday – Thursday", hours: "6:30am – 6:00pm" },
  { days: "Friday – Saturday", hours: "6:30am – 10:00pm" },
  { days: "Sunday", hours: "7:00am – 6:00pm" },
];

export default function Contact() {
  return (
    <main style={{ paddingTop: "80px" }}>
      {/* ── PAGE HERO ── */}
      <section
        className="py-24 md:py-32"
        style={{ background: "oklch(0.20 0.07 160)" }}
      >
        <div className="container text-center">
          <p className="section-label mb-4">We'd Love to See You</p>
          <div className="gold-rule mb-6" />
          <h1
            className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold"
            style={{ color: "oklch(0.95 0.025 80)" }}
          >
            Contact Us
          </h1>
          <p
            className="mt-5 text-lg max-w-xl mx-auto leading-relaxed"
            style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Come visit us in Pietermaritzburg. We're open most days — and always happy to see you.
          </p>
        </div>
      </section>

      {/* ── ACTION BUTTONS ── */}
      <section
        className="py-10"
        style={{ background: "oklch(0.30 0.08 160)" }}
      >
        <div className="container">
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:0638735467"
              className="btn-luxury-solid flex items-center gap-2"
            >
              <Phone size={15} />
              Call Now
            </a>
            <a
              href="mailto:nextcoffeeinfo@gmail.com"
              className="btn-luxury flex items-center gap-2"
            >
              <Mail size={15} />
              Email Us
            </a>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury flex items-center gap-2"
            >
              <MapPin size={15} />
              Get Directions
            </a>
            <a
              href="https://www.instagram.com/nextcoffee_pmb?igsh=MTh5czlqamp3YWQxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury flex items-center gap-2"
            >
              <InstagramIcon />
              Instagram
            </a>
            <a
              href="https://www.facebook.com/share/1BPAZJrqKu/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury flex items-center gap-2"
            >
              <FacebookIcon />
              Facebook
            </a>
            <a
              href="https://www.tiktok.com/@nextcoffee_pmb?_r=1&_t=ZS-97QsuyhGolw"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury flex items-center gap-2"
            >
              <TikTokIcon />
              TikTok
            </a>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT: Info + Map ── */}
      <section
        className="py-16 md:py-24"
        style={{ background: "oklch(0.97 0.015 80)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Left: Contact Info */}
            <div>
              {/* Address */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.30 0.08 160 / 0.1)", color: "oklch(0.30 0.08 160)" }}
                  >
                    <MapPin size={18} />
                  </div>
                  <h3
                    className="font-['Playfair_Display'] text-xl font-semibold"
                    style={{ color: "oklch(0.20 0.07 160)" }}
                  >
                    Our Location
                  </h3>
                </div>
                <div className="pl-13" style={{ paddingLeft: "52px" }}>
                  <p
                    className="text-base leading-relaxed mb-3"
                    style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Next Coffee<br />
                    122 Town Bush Rd<br />
                    Northern Park<br />
                    Pietermaritzburg, 3201
                  </p>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium transition-colors duration-200 hover:underline"
                    style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.30 0.08 160 / 0.1)", color: "oklch(0.30 0.08 160)" }}
                  >
                    <Phone size={18} />
                  </div>
                  <h3
                    className="font-['Playfair_Display'] text-xl font-semibold"
                    style={{ color: "oklch(0.20 0.07 160)" }}
                  >
                    Phone
                  </h3>
                </div>
                <div style={{ paddingLeft: "52px" }}>
                  <a
                    href="tel:0638735467"
                    className="text-base transition-colors duration-200 hover:underline"
                    style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    063 873 5467
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.30 0.08 160 / 0.1)", color: "oklch(0.30 0.08 160)" }}
                  >
                    <Mail size={18} />
                  </div>
                  <h3
                    className="font-['Playfair_Display'] text-xl font-semibold"
                    style={{ color: "oklch(0.20 0.07 160)" }}
                  >
                    Email
                  </h3>
                </div>
                <div style={{ paddingLeft: "52px" }}>
                  <a
                    href="mailto:nextcoffeeinfo@gmail.com"
                    className="text-base transition-colors duration-200 hover:underline"
                    style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    nextcoffeeinfo@gmail.com
                  </a>
                </div>
              </div>

              {/* Trading Hours */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.30 0.08 160 / 0.1)", color: "oklch(0.30 0.08 160)" }}
                  >
                    <Clock size={18} />
                  </div>
                  <h3
                    className="font-['Playfair_Display'] text-xl font-semibold"
                    style={{ color: "oklch(0.20 0.07 160)" }}
                  >
                    Trading Hours
                  </h3>
                </div>
                <div style={{ paddingLeft: "52px" }}>
                  <div
                    className="rounded-sm overflow-hidden"
                    style={{ border: "1px solid oklch(0.88 0.02 80)" }}
                  >
                    {tradingHours.map((item, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center px-5 py-3.5"
                        style={{
                          borderBottom: i < tradingHours.length - 1 ? "1px solid oklch(0.92 0.015 80)" : "none",
                          background: i % 2 === 0 ? "oklch(1 0 0)" : "oklch(0.98 0.01 80)",
                        }}
                      >
                        <span
                          className="text-sm font-medium"
                          style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {item.days}
                        </span>
                        <span
                          className="text-sm font-semibold"
                          style={{ color: "oklch(0.30 0.08 160)", fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3
                  className="font-['Playfair_Display'] text-xl font-semibold mb-4"
                  style={{ color: "oklch(0.20 0.07 160)" }}
                >
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/nextcoffee_pmb?igsh=MTh5czlqamp3YWQxNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm font-medium transition-all duration-200"
                    style={{
                      border: "1px solid oklch(0.88 0.02 80)",
                      color: "oklch(0.35 0.03 80)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "oklch(0.30 0.08 160)";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.95 0.025 80)";
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.30 0.08 160)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.35 0.03 80)";
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.88 0.02 80)";
                    }}
                  >
                    <InstagramIcon />
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/share/1BPAZJrqKu/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm font-medium transition-all duration-200"
                    style={{
                      border: "1px solid oklch(0.88 0.02 80)",
                      color: "oklch(0.35 0.03 80)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "oklch(0.30 0.08 160)";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.95 0.025 80)";
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.30 0.08 160)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.35 0.03 80)";
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.88 0.02 80)";
                    }}
                  >
                    <FacebookIcon />
                    Facebook
                  </a>
                  <a
                    href="https://www.tiktok.com/@nextcoffee_pmb?_r=1&_t=ZS-97QsuyhGolw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm font-medium transition-all duration-200"
                    style={{
                      border: "1px solid oklch(0.88 0.02 80)",
                      color: "oklch(0.35 0.03 80)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "oklch(0.30 0.08 160)";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.95 0.025 80)";
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.30 0.08 160)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.35 0.03 80)";
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.88 0.02 80)";
                    }}
                  >
                    <TikTokIcon />
                    TikTok
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Google Map */}
            <div>
              <h3
                className="font-['Playfair_Display'] text-xl font-semibold mb-5"
                style={{ color: "oklch(0.20 0.07 160)" }}
              >
                Find Us on the Map
              </h3>
              <div
                className="rounded-sm overflow-hidden shadow-lg"
                style={{
                  height: "480px",
                  border: "1px solid oklch(0.88 0.02 80)",
                }}
              >
                <MapView
                  onMapReady={(map) => {
                    const geocoder = new google.maps.Geocoder();
                    geocoder.geocode(
                      { address: NEXT_COFFEE_ADDRESS },
                      (results, status) => {
                        if (status === "OK" && results && results[0]) {
                          const location = results[0].geometry.location;
                          map.setCenter(location);
                          map.setZoom(16);
                          new google.maps.Marker({
                            position: location,
                            map,
                            title: "Next Coffee",
                            icon: {
                              path: google.maps.SymbolPath.CIRCLE,
                              scale: 10,
                              fillColor: "#C9A96E",
                              fillOpacity: 1,
                              strokeColor: "#1E4D3B",
                              strokeWeight: 3,
                            },
                          });
                        }
                      }
                    );
                  }}
                />
              </div>
              <div className="mt-4 text-center">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-solid inline-flex items-center gap-2"
                >
                  <MapPin size={15} />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
