// ============================================
// PRODUCT — ProductCard
// ============================================
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice, getDiscountedPrice, formatCategoryLabel } from "@/lib/api";
import StarRating from "@/components/common/StarRating";
import Badge from "@/components/common/Badge";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);
  const hasDiscount = product.discountPercentage > 0.5;
  const isLowStock = product.stock > 0 && product.stock <= 10;
  const isOutOfStock = product.stock === 0;

  return (
    <article className={styles.card}>
      <Link href={`/search?q=${encodeURIComponent(product.title)}`} className={styles.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={styles.image}
        />
        {/* Overlay badges */}
        <div className={styles.overlayBadges}>
          {hasDiscount && (
            <Badge variant="crimson">−{Math.round(product.discountPercentage)}%</Badge>
          )}
          {isLowStock && !isOutOfStock && (
            <Badge variant="gold">Only {product.stock} left</Badge>
          )}
          {isOutOfStock && (
            <Badge variant="muted">Sold Out</Badge>
          )}
        </div>

        {/* Quick view ornament */}
        <div className={styles.hoverOverlay}>
          <span className={styles.viewText}>View Details</span>
        </div>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.category}>{formatCategoryLabel(product.category)}</span>
          <StarRating rating={product.rating} showNumber />
        </div>

        <h3 className={styles.title} title={product.title}>
          {product.title}
        </h3>

        {product.brand && (
          <p className={styles.brand}>{product.brand}</p>
        )}

        <div className={styles.pricing}>
          <span className={styles.price}>{formatPrice(discountedPrice)}</span>
          {hasDiscount && (
            <span className={styles.originalPrice}>{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </article>
  );
}