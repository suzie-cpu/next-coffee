/**
 * NEXT COFFEE — ABOUT US PAGE
 * Design: Botanical Luxury | Warm story | Split layouts | Gold accents
 */
import { Link } from "wouter";
import { ArrowRight, Heart, Users, Coffee, Star } from "lucide-react";

const INTERIOR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/about-cafe-interior-F7FeyqZVAQ4ZBpC9ZKuLzT.webp";
const COFFEE_POUR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/coffee-pour-KTqDEQq8jn756mbaExDHkf.webp";
const BUILDING_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/building-exterior-XeCwRMaBnSi7EbNrPqs6gk.webp";

const values = [
  {
    icon: <Coffee size={22} />,
    title: "Exceptional Coffee",
    desc: "Every cup is a craft. We source premium beans and train our baristas to bring out the very best in every brew.",
  },
  {
    icon: <Heart size={22} />,
    title: "Made with Love",
    desc: "From the kitchen to the counter, everything we serve is prepared with genuine care and attention to detail.",
  },
  {
    icon: <Users size={22} />,
    title: "Community First",
    desc: "We built Next Coffee as a gathering place — for families, friends, colleagues, and strangers who become regulars.",
  },
  {
    icon: <Star size={22} />,
    title: "Unforgettable Moments",
    desc: "Whether it's a first date, a business meeting, or a quiet morning alone — we want every visit to be memorable.",
  },
];

export default function About() {
  return (
    <main style={{ paddingTop: "80px" }}>
      {/* ── PAGE HERO ── */}
      <section
        className="relative py-24 md:py-32 flex items-center"
        style={{ background: "oklch(0.20 0.07 160)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${INTERIOR_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0" style={{ background: "oklch(0.15 0.06 160 / 0.75)" }} />
        <div className="container relative z-10 text-center">
          <p className="section-label mb-4">Our Story</p>
          <div className="gold-rule mb-6" />
          <h1
            className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold"
            style={{ color: "oklch(0.95 0.025 80)" }}
          >
            About Next Coffee
          </h1>
          <p
            className="mt-5 text-lg max-w-xl mx-auto leading-relaxed"
            style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
          >
            A place born from passion, built for people.
          </p>
        </div>
      </section>

      {/* ── FOUNDERS STORY ── */}
      <section
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.015 80)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div>
              <p className="section-label mb-4">How It All Began</p>
              <div className="gold-rule-left mb-6" />
              <h2
                className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold leading-tight mb-6"
                style={{ color: "oklch(0.20 0.07 160)" }}
              >
                Two Brothers,<br />
                <em>One Dream</em>
              </h2>
              <div
                className="space-y-4 text-base leading-relaxed"
                style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
              >
                <p>
                  Next Coffee was founded by two brother-in-laws who shared more than just family ties — they shared a deep, unshakeable passion for coffee, food, and the kind of spaces that make people feel genuinely welcome.
                </p>
                <p>
                  For years, they dreamed of creating something that Pietermaritzburg was missing: a café that felt like a second home. A place where the coffee was exceptional, the food was crafted with care, and the atmosphere invited you to stay a little longer.
                </p>
                <p>
                  In 2022, that dream became a reality at 122 Town Bush Road. What started as a passion project quickly grew into one of Pietermaritzburg's most beloved gathering spots — a testament to what happens when genuine love for hospitality meets a community hungry for connection.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src={INTERIOR_IMG}
                alt="Next Coffee interior"
                className="w-full h-[480px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── QUOTE BANNER ── */}
      <section
        className="py-16 md:py-20"
        style={{ background: "oklch(0.30 0.08 160)" }}
      >
        <div className="container text-center">
          <div
            className="text-5xl mb-6 font-['Playfair_Display'] italic"
            style={{ color: "oklch(0.72 0.09 65)" }}
          >
            "
          </div>
          <blockquote
            className="font-['Playfair_Display'] text-2xl md:text-3xl font-medium italic max-w-3xl mx-auto leading-relaxed"
            style={{ color: "oklch(0.95 0.025 80)" }}
          >
            We didn't just open a coffee shop. We created a place for connection, conversations, work, family, desserts, good meals, and unforgettable moments.
          </blockquote>
          <p
            className="mt-6 text-sm tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.09 65)", fontFamily: "'DM Sans', sans-serif" }}
          >
            — The Founders, Next Coffee
          </p>
        </div>
      </section>

      {/* ── WHAT WE STAND FOR ── */}
      <section
        className="py-20 md:py-28"
        style={{ background: "oklch(0.95 0.025 80)" }}
      >
        <div className="container">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Our Values</p>
            <div className="gold-rule mb-6" />
            <h2
              className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold"
              style={{ color: "oklch(0.20 0.07 160)" }}
            >
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((val, i) => (
              <div
                key={i}
                className="flex gap-5 p-7 rounded-sm transition-all duration-300 hover:shadow-lg"
                style={{
                  background: "oklch(0.97 0.015 80)",
                  border: "1px solid oklch(0.88 0.02 80)",
                }}
              >
                <div
                  className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.30 0.08 160 / 0.1)", color: "oklch(0.30 0.08 160)" }}
                >
                  {val.icon}
                </div>
                <div>
                  <h3
                    className="font-['Playfair_Display'] text-xl font-semibold mb-2"
                    style={{ color: "oklch(0.20 0.07 160)" }}
                  >
                    {val.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.45 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {val.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPLIT IMAGE SECTION ── */}
      <section
        className="py-20 md:py-28"
        style={{ background: "oklch(0.97 0.015 80)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src={BUILDING_IMG}
                alt="Next Coffee building"
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Text */}
            <div>
              <p className="section-label mb-4">Our Space</p>
              <div className="gold-rule-left mb-6" />
              <h2
                className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold leading-tight mb-6"
                style={{ color: "oklch(0.20 0.07 160)" }}
              >
                A Place to<br />
                <em>Call Your Own</em>
              </h2>
              <div
                className="space-y-4 text-base leading-relaxed mb-8"
                style={{ color: "oklch(0.35 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
              >
                <p>
                  Nestled in Northern Park, Pietermaritzburg, Next Coffee is designed to be more than a pit stop. It's a destination. A space where the morning rush gives way to quiet afternoons, and where weekday lunches turn into weekend celebrations.
                </p>
                <p>
                  From our carefully curated menu of breakfasts, grills, pastas, pizzas, and indulgent cakes, to our signature coffee programme — every element of Next Coffee has been thoughtfully designed to create an experience worth returning to.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/menu">
                  <span
                    className="btn-luxury"
                    style={{ borderColor: "oklch(0.30 0.08 160)", color: "oklch(0.30 0.08 160)" }}
                  >
                    View Our Menu
                    <ArrowRight size={14} />
                  </span>
                </Link>
                <Link href="/contact">
                  <span className="btn-luxury-solid">
                    Visit Us
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COFFEE POUR FULL WIDTH ── */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={COFFEE_POUR_IMG}
          alt="Latte art"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "oklch(0.15 0.06 160 / 0.65)" }}
        >
          <div className="text-center">
            <p
              className="font-['Playfair_Display'] text-2xl md:text-3xl italic font-medium"
              style={{ color: "oklch(0.95 0.025 80)" }}
            >
              Crafted with care. Served with heart.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
