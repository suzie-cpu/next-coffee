/**
 * NEXT COFFEE — MENU PAGE
 * Design: Botanical Luxury | Category tabs | Clean grid layout
 * Sections: Breakfast, Appetisers, Sandwiches, Wraps, Pasta, Pizza, Grills, Cakes, Drinks
 */
import { useState } from "react";
import { MENU_DATA, MenuCategory } from "../lib/menuData";

const FOOD_SPREAD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663788214955/8zcNd6Xp84bS4bm2T65hWh/food-spread-FTuVDKNEbsPZ63GhKimxha.webp";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Breakfast");

  const categories = Object.keys(MENU_DATA) as MenuCategory[];
  const items = MENU_DATA[activeCategory];

  return (
    <main style={{ paddingTop: "80px" }}>
      {/* ── PAGE HERO ── */}
      <section
        className="relative py-24 md:py-32"
        style={{ background: "oklch(0.20 0.07 160)" }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url(${FOOD_SPREAD_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div className="absolute inset-0" style={{ background: "oklch(0.15 0.06 160 / 0.80)" }} />
        <div className="container relative z-10 text-center">
          <p className="section-label mb-4">Crafted with Care</p>
          <div className="gold-rule mb-6" />
          <h1
            className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold"
            style={{ color: "oklch(0.95 0.025 80)" }}
          >
            Our Menu
          </h1>
          <p
            className="mt-5 text-lg max-w-xl mx-auto leading-relaxed"
            style={{ color: "oklch(0.75 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
          >
            From morning coffee to evening grills — there's something for every appetite and every occasion.
          </p>
        </div>
      </section>

      {/* ── MENU SECTION ── */}
      <section
        className="py-12 md:py-16"
        style={{ background: "oklch(0.97 0.015 80)" }}
      >
        <div className="container">
          {/* Category Tabs — scrollable on mobile */}
          <div
            className="overflow-x-auto mb-10 -mx-4 px-4"
            style={{ scrollbarWidth: "none" }}
          >
            <div
              className="flex gap-0 min-w-max border-b"
              style={{ borderColor: "oklch(0.88 0.02 80)" }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`menu-tab ${activeCategory === cat ? "active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Category Title */}
          <div className="mb-8">
            <h2
              className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold"
              style={{ color: "oklch(0.20 0.07 160)" }}
            >
              {activeCategory}
            </h2>
            <div className="gold-rule-left mt-3" />
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-4 p-5 rounded-sm transition-all duration-200 hover:shadow-md group"
                style={{
                  background: "oklch(1 0 0)",
                  border: "1px solid oklch(0.92 0.015 80)",
                }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 mb-1">
                    <h3
                      className="font-['Playfair_Display'] text-base font-semibold leading-snug"
                      style={{ color: "oklch(0.20 0.07 160)" }}
                    >
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span
                        className="shrink-0 text-xs px-2 py-0.5 rounded-full font-['DM_Sans'] font-medium"
                        style={{
                          background: "oklch(0.72 0.09 65 / 0.15)",
                          color: "oklch(0.50 0.07 65)",
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "oklch(0.55 0.03 80)", fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
                {item.price && (
                  <div className="shrink-0 text-right">
                    <span
                      className="font-['Playfair_Display'] text-base font-semibold"
                      style={{ color: "oklch(0.72 0.09 65)" }}
                    >
                      {item.price}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Note */}
          <div
            className="text-center py-6 px-8 rounded-sm"
            style={{
              background: "oklch(0.30 0.08 160 / 0.06)",
              border: "1px solid oklch(0.30 0.08 160 / 0.12)",
            }}
          >
            <p
              className="text-sm leading-relaxed"
              style={{ color: "oklch(0.45 0.04 80)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Menu items and prices are subject to change. Please ask our staff for daily specials and allergen information. All prices include VAT.
            </p>
          </div>
        </div>
      </section>

      {/* ── DIETARY INFO BAR ── */}
      <section
        className="py-10"
        style={{ background: "oklch(0.20 0.07 160)" }}
      >
        <div className="container">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {[
              { label: "Vegetarian Options", icon: "🌿" },
              { label: "Gluten-Free Available", icon: "🌾" },
              { label: "Halaal Friendly", icon: "✓" },
              { label: "Kids Menu Available", icon: "👶" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span
                  className="text-sm font-medium tracking-wide"
                  style={{ color: "oklch(0.80 0.02 80)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
