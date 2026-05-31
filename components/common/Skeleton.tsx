// ============================================
// COMMON — Skeleton loader
// ============================================
import styles from "./Skeleton.module.css";

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

export function Skeleton({ width = "100%", height = "16px", borderRadius = "2px", className = "" }: SkeletonProps) {
  return (
    <span
      className={`${styles.skeleton} ${className}`}
      style={{ width, height, borderRadius }}
      aria-hidden="true"
    />
  );
}

// Product card skeleton
export function ProductCardSkeleton() {
  return (
    <article className={styles.card}>
      <div className={styles.image} />
      <div className={styles.body}>
        <Skeleton width="60%" height="11px" />
        <Skeleton width="85%" height="20px" />
        <Skeleton width="100%" height="14px" />
        <Skeleton width="40%" height="24px" />
      </div>
    </article>
  );
}