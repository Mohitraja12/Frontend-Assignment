// ============================================
// COMMON — Badge (discount tag, stock status, etc.)
// ============================================
import styles from "./Badge.module.css";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "crimson" | "muted" | "success";
}

export default function Badge({ children, variant = "gold" }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {children}
    </span>
  );
}