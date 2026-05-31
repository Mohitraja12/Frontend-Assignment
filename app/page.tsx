// ============================================
// PAGE — Home (Landing Page) - Enhanced
// ============================================
import type { Metadata } from "next";
import Link from "next/link";
import { fetchProducts, fetchCategories, formatCategoryLabel } from "@/lib/api";
import ProductGrid from "@/components/product/ProductGrid";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Lumière Grand Emporium — Curated for Grand Occasions",
  description:
    "Discover luxury beauty, fragrances, and jewellery. Curated for grand occasions, delivered with timeless elegance.",
};

export default async function HomePage() {
  const [featuredData, categories] = await Promise.all([
    fetchProducts(0, 8),
    fetchCategories(),
  ]);

  const showcaseCategories = categories.slice(0, 6);
  const heroCategories = categories.slice(0, 3);

  return (
    <div className={styles.page}>
      {/* ── HERO SECTION ── */}
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.heroBg} />
        <div className={styles.heroPattern} aria-hidden="true" />
        
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <span className={styles.heroBadge}>✦ Est. 2024 ✦</span>
          </div>
          
          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleLine}>Curated for</span>
            <span className={styles.heroTitleHighlight}>Grand Occasions</span>
          </h1>
          
          <p className={styles.heroDesc}>
            A treasury of exceptional products — beauty, fragrance, jewellery, and beyond.
            Sourced from the world&apos;s finest houses. Delivered with ceremony.
          </p>
          
          <div className={styles.heroCta}>
            <Link href="/search" className={styles.ctaPrimary}>
              Explore the Collection
              <span className={styles.ctaArrow}>→</span>
            </Link>
            <Link href="/search?category=beauty" className={styles.ctaSecondary}>
              View Beauty ✦
            </Link>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Luxury Products</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Premium Brands</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Authentic</span>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className={`${styles.corner} ${styles.topLeft}`}>◈</div>
        <div className={`${styles.corner} ${styles.topRight}`}>◈</div>
        <div className={`${styles.corner} ${styles.bottomLeft}`}>◈</div>
        <div className={`${styles.corner} ${styles.bottomRight}`}>◈</div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div className={styles.marqueeStrip} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className={styles.marqueeContent}>
              <span>✦ Free Shipping on Orders Over $99</span>
              <span className={styles.marqueeDot}>◈</span>
              <span>New Season Arrivals</span>
              <span className={styles.marqueeDot}>◈</span>
              <span>Curated for the Discerning</span>
              <span className={styles.marqueeDot}>◈</span>
              <span>Luxury Delivered</span>
              <span className={styles.marqueeDot}>◈</span>
              <span>Grand Occasion Selections</span>
              <span className={styles.marqueeDot}>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES SECTION ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionOrnament}>◈</span>
            <p className={styles.sectionPre}>Shop by Category</p>
            <h2 className={styles.sectionTitle}>The Curated Houses</h2>
            <div className={styles.sectionDivider} />
          </div>

          <div className={styles.categoryGrid}>
            {showcaseCategories.map((cat, i) => (
              <Link
                key={cat}
                href={`/search?category=${cat}`}
                className={`${styles.categoryCard} ${i === 0 ? styles.categoryFeatured : ""}`}
              >
                <div className={styles.categoryIcon}>
                  {getCategoryIcon(cat)}
                </div>
                <div className={styles.categoryInfo}>
                  <h3 className={styles.categoryName}>{formatCategoryLabel(cat)}</h3>
                  <p className={styles.categoryCount}>View Collection →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionOrnament}>✦</span>
            <p className={styles.sectionPre}>Hand-Picked Selection</p>
            <h2 className={styles.sectionTitle}>Featured Collection</h2>
            <div className={styles.sectionDivider} />
          </div>

          <ProductGrid products={featuredData.products} />

          <div className={styles.viewAll}>
            <Link href="/search" className={styles.ctaOutline}>
              View All {featuredData.total}+ Products
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── USP STRIP ── */}
      <section className={styles.uspSection}>
        <div className={styles.container}>
          <div className={styles.uspGrid}>
            {[
              { icon: "✦", title: "Curated Quality", desc: "Every product hand-selected for excellence", color: "gold" },
              { icon: "◈", title: "Secure Delivery", desc: "Ships in 3–5 business days, fully tracked", color: "rose" },
              { icon: "⬟", title: "Easy Returns", desc: "Hassle-free returns within 30 days", color: "gold" },
              { icon: "✧", title: "Expert Curation", desc: "Guided by luxury specialists worldwide", color: "rose" },
            ].map((usp, i) => (
              <div key={usp.title} className={`${styles.usp} ${styles[`usp${i + 1}`]}`}>
                <div className={styles.uspIconWrapper}>
                  <span className={styles.uspIcon}>{usp.icon}</span>
                </div>
                <h4 className={styles.uspTitle}>{usp.title}</h4>
                <p className={styles.uspDesc}>{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER SECTION ── */}
      <section className={styles.newsletter}>
        <div className={styles.container}>
          <div className={styles.newsletterInner}>
            <span className={styles.newsletterOrnament}>✦</span>
            <h3 className={styles.newsletterTitle}>Join the Lumière Circle</h3>
            <p className={styles.newsletterDesc}>
              Receive exclusive access to new collections, private sales, and curated guides.
            </p>
            <form className={styles.newsletterForm}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className={styles.newsletterInput}
                aria-label="Email for newsletter"
              />
              <button type="submit" className={styles.newsletterBtn}>
                Subscribe
                <span className={styles.newsletterBtnArrow}>→</span>
              </button>
            </form>
            <p className={styles.newsletterNote}>
              By subscribing, you agree to our Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    beauty: "💄",
    fragrances: "🌸",
    furniture: "🛋️",
    groceries: "🍽️",
    "home-decoration": "🏠",
    "kitchen-accessories": "🍳",
    "mens-shirts": "👔",
    "mens-shoes": "👞",
    "mens-watches": "⌚",
    "sports-accessories": "⚽",
    "sunglasses": "🕶️",
    "tablets": "📱",
    "tops": "👕",
    "vehicle": "🚗",
    "womens-bags": "👜",
    "womens-dresses": "👗",
    "womens-jewellery": "💎",
    "womens-shoes": "👠",
    "womens-watches": "⌚",
  };
  return icons[category] || "✨";
}