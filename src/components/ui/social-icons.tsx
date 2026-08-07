import type { SVGProps } from "react";

// lucide-react no longer ships brand/logo marks (trademark reasons), so the
// footer's social row uses these minimal inline glyphs instead. Single-path,
// currentColor fill — sized and colored the same way lucide icons are.
type IconProps = SVGProps<SVGSVGElement>;

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.25-1.5 1.55-1.5H16.5V4.3c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.91 1.42-3.91 4.02V10.5H8v3h2.25V21h3.25Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TwitterIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4 4l7.2 9.6L4.4 20h1.9l6-6.5 4.6 6.5H20l-7.5-10.3L19.6 4h-1.9l-5.5 6-4.3-6H4Z" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 8.5H4.2V20h2.74V8.5ZM5.57 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20 20v-6.35c0-3.4-1.82-4.98-4.24-4.98-1.96 0-2.83 1.08-3.32 1.84V8.5H9.7c.04.8 0 11.5 0 11.5h2.74v-6.42c0-.35.02-.7.13-.94.28-.7.92-1.43 2-1.43 1.42 0 1.99 1.08 1.99 2.66V20H20Z" />
    </svg>
  );
}
