// ============================================
// LAYOUT — Header
// ============================================
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <header className={styles.header}>
      {/* Top announcement bar */}
      <div className={styles.topBar}>
        <span>✦ Free shipping on orders above $99 ✦ Curated for connoisseurs ✦ Grand Occasion Selections ✦</span>
      </div>

      <div className={styles.inner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span className={styles.logoOrnament}>✦</span>
          <span className={styles.logoText}>Lumière</span>
          <span className={styles.logoSub}>Grand Emporium</span>
        </Link>

        {/* Search bar */}
        <form onSubmit={handleSearch} className={styles.searchForm} role="search">
          <input
            type="search"
            placeholder="Search the collection…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Search products"
          />
          <button type="submit" className={styles.searchBtn} aria-label="Submit search">
            <SearchIcon />
          </button>
        </form>

        {/* Nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/search" className={styles.navLink}>Collections</Link>
          <Link href="/search?category=beauty" className={styles.navLink}>Beauty</Link>
          <Link href="/search?category=fragrances" className={styles.navLink}>Fragrance</Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <form onSubmit={handleSearch} className={styles.mobileSearch} role="search">
            <input
              type="search"
              placeholder="Search the collection…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.searchInput}
              aria-label="Search products"
            />
            <button type="submit" className={styles.searchBtn} aria-label="Submit search">
              <SearchIcon />
            </button>
          </form>
          <nav className={styles.mobileNav}>
            <Link href="/" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/search" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Collections</Link>
            <Link href="/search?category=beauty" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Beauty</Link>
            <Link href="/search?category=fragrances" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Fragrance</Link>
          </nav>
        </div>
      )}

      <div className={styles.borderLine} />
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" strokeLinecap="round" />
    </svg>
  );
}