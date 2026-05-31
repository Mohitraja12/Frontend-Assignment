// ============================================
// PRODUCT — SearchFilters
// Client component: manages URL-based filter state
// ============================================
"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { formatCategoryLabel } from "@/lib/api";
import type { SortOption } from "@/types/product";
import styles from "./SearchFilters.module.css";

interface SearchFiltersProps {
  categories: string[];
  totalResults?: number;
  currentQuery?: string;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "name", label: "Name A–Z" },
];

export default function SearchFilters({
  categories,
  totalResults,
  currentQuery,
}: SearchFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") ?? "";
  const currentSort = (searchParams.get("sort") as SortOption) ?? "default";

  // Helper: update a single URL param without losing others
  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      // Reset to page 1 when filters change
      params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  function handleCategoryChange(category: string) {
    updateParam("category", category);
  }

  function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
    updateParam("sort", e.target.value);
  }

  function handleClearAll() {
    const params = new URLSearchParams();
    const q = searchParams.get("q");
    if (q) params.set("q", q);
    router.push(`${pathname}?${params.toString()}`);
  }

  const hasActiveFilters = currentCategory || currentSort !== "default";

  return (
    <aside className={styles.filters}>
      {/* Results count */}
      <div className={styles.resultsRow}>
        {totalResults !== undefined && (
          <p className={styles.count}>
            {totalResults === 0 ? "No results" : `${totalResults} items`}
            {currentQuery && (
              <span className={styles.queryLabel}> for &ldquo;{currentQuery}&rdquo;</span>
            )}
          </p>
        )}
        {hasActiveFilters && (
          <button className={styles.clearBtn} onClick={handleClearAll}>
            ✕ Clear filters
          </button>
        )}
      </div>

      {/* Sort */}
      <div className={styles.group}>
        <label className={styles.label} htmlFor="sort-select">Sort By</label>
        <div className={styles.selectWrapper}>
          <select
            id="sort-select"
            className={styles.select}
            value={currentSort}
            onChange={handleSortChange}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <span className={styles.selectArrow}>▾</span>
        </div>
      </div>
   

   
      {/* Category pills */}
      <div className={styles.group}>
        <p className={styles.label}>Category</p>
        <div className={styles.pills}>
          <button
            className={`${styles.pill} ${currentCategory === "" ? styles.pillActive : ""}`}
            onClick={() => handleCategoryChange("")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.pill} ${currentCategory === cat ? styles.pillActive : ""}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {formatCategoryLabel(cat)}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}