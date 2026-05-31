// ============================================
// PRODUCT — ProductGrid
// ============================================
import type { Product } from "@/types/product";

import { ProductCardSkeleton } from "@/components/common/Skeleton";
import styles from "./ProductGrid.module.css";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products?: Product[];
  loading?: boolean;
  skeletonCount?: number;
}

export default function ProductGrid({
  products,
  loading = false,
  skeletonCount = 8,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className={styles.grid} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return null; // Parent handles empty state
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}