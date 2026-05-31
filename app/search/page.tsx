// ============================================
// PAGE — Search / Collections
// ============================================
import type { Metadata } from "next";
import { Suspense } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
  fetchCategories,
  sortProducts,
} from "@/lib/api";
import type { SortOption } from "@/types/product";
import SearchFilters from "@/components/product/SearchFilters";
import ProductGrid from "@/components/product/ProductGrid";
import Pagination from "@/components/common/Pagination";
import { ProductCardSkeleton } from "@/components/common/Skeleton";
import styles from "./page.module.css";

const PAGE_SIZE = 20;

interface SearchPageProps {
  searchParams: {
    q?: string;
    category?: string;
    sort?: string;
    page?: string;
  };
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = searchParams.q;
  const category = searchParams.category;
  const title = query
    ? `Search: "${query}"`
    : category
    ? `${category.replace(/-/g, " ")} Collection`
    : "All Collections";
  return {
    title,
    description: `Browse ${title} at Lumière Grand Emporium — luxury products curated for grand occasions.`,
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query    = searchParams.q ?? "";
  const category = searchParams.category ?? "";
  const sort     = (searchParams.sort as SortOption) ?? "default";
  const page     = Math.max(1, parseInt(searchParams.page ?? "1", 10));
  const skip     = (page - 1) * PAGE_SIZE;

  const [categoriesList, rawData] = await Promise.all([
    fetchCategories(),
    query
      ? searchProducts(query, skip, PAGE_SIZE)
      : category
      ? fetchProductsByCategory(category, skip, PAGE_SIZE)
      : fetchProducts(skip, PAGE_SIZE),
  ]);

  const sortedProducts = sortProducts(rawData.products, sort);
  const hasResults = sortedProducts.length > 0;

  const pageTitle = query
    ? `Results for "${query}"`
    : category
    ? `${category.split("-").map((w: string) => w[0].toUpperCase() + w.slice(1)).join(" ")} Collection`
    : "All Collections";

  return (
    <div className={styles.page}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <p className={styles.breadcrumb}>
            <a href="/">Home</a>
            <span className={styles.sep}>✦</span>
            <span>Collections</span>
            {category && (
              <>
                <span className={styles.sep}>✦</span>
                <span>{category}</span>
              </>
            )}
          </p>
          <h1 className={styles.pageTitle}>{pageTitle}</h1>
          <div className={styles.divider} />
        </div>
      </div>

      <div className={styles.container}>
        {/* Filters row */}
        <div className={styles.filtersRow}>
          <Suspense fallback={<div className={styles.filtersSkeleton} />}>
            <SearchFilters
              categories={categoriesList}
              totalResults={rawData.total}
              currentQuery={query}
            />
          </Suspense>
        </div>

        {/* Results */}
        {!hasResults ? (
          /* Empty state */
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>◇</span>
            <h2 className={styles.emptyTitle}>No Results Found</h2>
            <p className={styles.emptyDesc}>
              {query
                ? `We could not find products matching "${query}". Try a different search term or browse our collections.`
                : "No products found in this category. Explore our other collections."}
            </p>
            <a href="/search" className={styles.emptyLink}>Browse All Collections →</a>
          </div>
        ) : (
          <>
            <ProductGrid products={sortedProducts} />
            <Suspense fallback={null}>
              <Pagination
                total={rawData.total}
                pageSize={PAGE_SIZE}
                currentPage={page}
              />
            </Suspense>
          </>
        )}
      </div>
    </div>
  );
}