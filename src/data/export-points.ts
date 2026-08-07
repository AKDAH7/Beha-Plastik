// Structural data only — country display names live in messages/*.json under
// `exportPoints.countries`, keyed by ISO 3166-1 alpha-2 code, so the list
// stays fully translatable. Flag emoji are derived from the code at render
// time (see toFlagEmoji in export-points.tsx).
export const EXPORT_COUNTRY_CODES = [
  "US", "GE", "LY", "GH", "TG", "LV", "BG", "DZ", "TN", "EG",
  "GR", "RS", "BE", "DE", "PL", "VN", "ML", "MA", "CA", "NG",
  "AZ", "MK", "IN", "HR", "HU", "CY", "XK", "IE", "GB", "GT",
  "HT", "BZ", "SN",
] as const;
