import { cn } from "@/lib/utils";

// Decorative oversized "b" mark for section backgrounds. Geometric
// approximation of the wordmark's icon (stem + bowl) — swap the <path> for
// the real brand vector if one becomes available; consumers only rely on
// this rendering as a square, low-opacity watermark via `.brand-watermark`.
export function WatermarkLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={cn("brand-watermark", className)}
    >
      <rect x="30" y="8" width="14" height="84" rx="7" fill="currentColor" />
      <circle cx="52" cy="66" r="26" fill="none" stroke="currentColor" strokeWidth="14" />
    </svg>
  );
}
