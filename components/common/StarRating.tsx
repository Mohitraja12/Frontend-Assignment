// ============================================
// COMMON — StarRating
// ============================================
import styles from "./StarRating.module.css";

interface StarRatingProps {
  rating: number;
  max?: number;
  showNumber?: boolean;
}

export default function StarRating({ rating, max = 5, showNumber = false }: StarRatingProps) {
  return (
    <span className={styles.stars}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <span
            key={i}
            className={`${styles.star} ${filled ? styles.filled : ""} ${partial ? styles.partial : ""}`}
            aria-hidden="true"
          >
            ★
          </span>
        );
      })}
      {showNumber && (
        <span className={styles.number}>{rating.toFixed(1)}</span>
      )}
    </span>
  );
}