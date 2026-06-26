/**
 * NEXT COFFEE — HOME PAGE
 * Design: Botanical Luxury | Hero with dark coffee aesthetic
 * Sections: Hero → Features → About Preview → Menu Preview → CTA
 */
import { Link } from "wouter";
import { ArrowRight, Coffee, Clock, MapPin } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/hero-coffee-dark-4DXXhsgwXZWhLKihbu7dJ3.webp";
const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/about-cafe-interior-F7FeyqZVAQ4ZBpC9ZKuLzT.webp";
const COFFEE_POUR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/coffee-pour-KTqDEQq8jn756mbaExDHkf.webp";
const FOOD_SPREAD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/food-spread-FTuVDKNEbsPZ63GhKimxha.webp";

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

export default function Home() {
  return (
    <main>
      {/* ── HERO SECTION ── */}
      <section
        className="relative min-h-screen flex items-center"
        style={{ paddingTop: "80px" }}
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMG}
            alt="Next Coffee hero"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(105deg, oklch(0.12 0.05 160 / 0.90) 0%, oklch(0.12 0.05 160 / 0.70) 50%, oklch(0.12 0.05 160 / 0.30) 100%)",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-xl">
            <p className="section-label animate-fade-up mb-5">
              Pietermaritzburg, South Africa
            </p>
            <h1
              className="animate-fade-up delay-100 font-['Playfair_Display'] text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-5"
              style={{ color: "oklch(0.97 0.015 80)" }}
            >
              Welcome to<br />
              <span style={{ color: "oklch(0.72 0.09 65)" }}>Next Coffee</span>
            </h1>
            <p
              className="animate-fade-up delay-200 font-['DM_Sans'] text-lg md:text-xl font-light mb-8 leading-relaxed"
              style={{ color: "oklch(0.88 0.02 80)" }}
            >
              Where every cup tells a story.
            </p>

            {/* CTA Buttons */}
            <div className="animate-fade-up delay-300 flex flex-wrap gap-3 mb-10">
              <Link href="/menu">
                <span className="btn-luxury-solid">
                  View Menu
                  <ArrowRight size={14} />
                </span>
              </Link>
              <Link href="/contact">
                <span className="btn-luxury">
                  Contact Us
                </span>
              </Link>
              <a
                href="https://www.instagram.com/nextcoffee_pmb?igsh=MTh5czlqamp3YWQxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury"
              >
                Follow Us
              </a>
            </div>

            {/* Social Icons */}
            <div className="animate-fade-up delay-400 flex items-center gap-4">
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
              >
                Follow
              </span>
              <div className="flex gap-3">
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
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in delay-600"
        >
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Scroll
          </span>
          <div
            className="w-px h-12"
            style={{ background: "linear-gradient(to bottom, oklch(0.72 0.09 65), transparent)" }}
          />
        </div>
      </section>

      {/* ── FEATURES BAR ── */}
      <section style={{ background: "oklch(0.20 0.07 160)" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
            style={{ borderColor: "oklch(0.72 0.09 65 / 0.15)" }}
          >
            {[
              {
                icon: <Coffee size={20} />,
                title: "Premium Coffee",
                desc: "Expertly sourced beans, crafted with precision and passion.",
              },
              {
                icon: <Clock size={20} />,
                title: "Open Daily",
                desc: "Mon–Thu 6:30am–6pm · Fri–Sat 6:30am–10pm · Sun 7am–6pm",
              },
              {
                icon: <MapPin size={20} />,
                title: "Find Us",
                desc: "122 Town Bush Rd, Northern Park, Pietermaritzburg",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 py-8 px-6 md:px-8"
              >
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center mt-0.5"
                  style={{ background: "oklch(0.72 0.09 65 / 0.15)", color: "oklch(0.72 0.09 65)" }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    className="font-['Playfair_Display'] text-base font-semibold mb-1"
                    style={{ color: "oklch(0.95 0.025 80)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.70 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.015 80)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl order-2 lg:order-1">
              <img
                src={ABOUT_IMG}
                alt="Next Coffee interior"
                className="w-full h-[400px] md:h-[520px] object-cover"
              />
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <p className="section-label mb-4">Our Story</p>
              <div className="gold-rule-left mb-6" />
              <h2
                className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold leading-tight mb-6"
                style={{ color: "oklch(0.20 0.07 160)" }}
              >
                More Than a<br />
                <em>Coffee Shop</em>
              </h2>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
              >
                Next Coffee was born from a shared passion between two brother-in-laws who believed that great coffee deserved an equally great space. Set in the heart of Pietermaritzburg, we created a place where conversations flow as freely as the coffee.
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
              >
                Whether you're here for a quick espresso, a long lunch, a working afternoon, or a family dinner — this is your place.
              </p>
              <Link href="/about">
                <span className="btn-luxury" style={{ borderColor: "oklch(0.30 0.08 160)", color: "oklch(0.30 0.08 160)" }}>
                  Our Full Story
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── MENU PREVIEW ── */}
      <section
        className="py-20 md:py-28"
        style={{ background: "oklch(0.95 0.025 80)" }}
      >
        <div className="container">
          <div className="text-center mb-14">
            <p className="section-label mb-4">What We Offer</p>
            <div className="gold-rule mb-6" />
            <h2
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold"
              style={{ color: "oklch(0.20 0.07 160)" }}
            >
              A Menu for Every Moment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Card 1 */}
            <div
              className="img-zoom relative rounded-sm overflow-hidden group"
              style={{ height: "320px" }}
            >
              <img
                src={COFFEE_POUR_IMG}
                alt="Coffee"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-8"
                style={{ background: "linear-gradient(to top, oklch(0.12 0.05 160 / 0.85) 0%, transparent 60%)" }}
              >
                <h3
                  className="font-['Playfair_Display'] text-2xl font-bold mb-2"
                  style={{ color: "oklch(0.97 0.015 80)" }}
                >
                  Coffee &amp; Drinks
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Espresso, Flat White, Latte, Cappuccino &amp; more
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="img-zoom relative rounded-sm overflow-hidden group"
              style={{ height: "320px" }}
            >
              <img
                src={FOOD_SPREAD_IMG}
                alt="Food"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-8"
                style={{ background: "linear-gradient(to top, oklch(0.12 0.05 160 / 0.85) 0%, transparent 60%)" }}
              >
                <h3
                  className="font-['Playfair_Display'] text-2xl font-bold mb-2"
                  style={{ color: "oklch(0.97 0.015 80)" }}
                >
                  Food &amp; Desserts
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Breakfast, Grills, Pasta, Pizza, Cakes &amp; more
                </p>
              </div>
            </div>
          </div>

          {/* Menu categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["Breakfast", "Appetisers", "Sandwiches", "Wraps", "Pasta", "Pizza", "Grills", "Cakes", "Drinks"].map((cat) => (
              <Link key={cat} href="/menu">
                <span
                  className="px-4 py-2 text-xs font-medium tracking-widest uppercase transition-all duration-200 hover:bg-[oklch(0.30_0.08_160)] hover:text-[oklch(0.95_0.025_80)]"
                  style={{
                    border: "1px solid oklch(0.30 0.08 160 / 0.3)",
                    color: "oklch(0.30 0.08 160)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {cat}
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/menu">
              <span className="btn-luxury-solid">
                Explore Full Menu
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ background: "oklch(0.20 0.07 160)" }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "oklch(0.72 0.09 65)" }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full opacity-10"
          style={{ background: "oklch(0.72 0.09 65)" }}
        />

        <div className="container relative z-10 text-center">
          <p className="section-label mb-4">Visit Us Today</p>
          <div className="gold-rule mb-6" />
          <h2
            className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold mb-5"
            style={{ color: "oklch(0.95 0.025 80)" }}
          >
            Your Table is Waiting
          </h2>
          <p
            className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Come as you are. Stay as long as you like. Every visit is a new chapter in your story.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <span className="btn-luxury-solid">
                Get Directions
                <ArrowRight size={14} />
              </span>
            </Link>
            <a
              href="tel:0638735467"
              className="btn-luxury"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
