// ============================================
// LAYOUT — Footer
// ============================================
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.divider} />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoGold}>✦</span>
            <span className={styles.logoText}>Lumière</span>
            <span className={styles.logoGold}>✦</span>
          </div>
          <p className={styles.tagline}>
            Curated for the discerning. <br />
            Crafted for grand occasions.
          </p>
        </div>

        <div className={styles.links}>
          <h4 className={styles.linkTitle}>Collections</h4>
          <Link href="/search?category=beauty" className={styles.link}>Beauty</Link>
          <Link href="/search?category=fragrances" className={styles.link}>Fragrances</Link>
          <Link href="/search?category=jewellery" className={styles.link}>Jewellery</Link>
          <Link href="/search?category=mens-watches" className={styles.link}>Watches</Link>
        </div>

        <div className={styles.links}>
          <h4 className={styles.linkTitle}>Service</h4>
          <span className={styles.link}>Shipping Policy</span>
          <span className={styles.link}>Return Policy</span>
          <span className={styles.link}>Privacy Policy</span>
          <span className={styles.link}>Contact Us</span>
        </div>

        <div className={styles.links}>
          <h4 className={styles.linkTitle}>About</h4>
          <span className={styles.link}>Our Story</span>
          <span className={styles.link}>Sustainability</span>
          <span className={styles.link}>Press</span>
          <span className={styles.link}>Careers</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.divider} />
        <div className={styles.bottomInner}>
          <p>© {new Date().getFullYear()} Lumière Grand Emporium. All rights reserved.</p>
          <p className={styles.credits}>Built with ✦ passion ✦</p>
        </div>
      </div>
    </footer>
  );
}