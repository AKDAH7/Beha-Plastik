import { defineRouting } from 'next-intl/routing';

// Central locale registry — every route under src/app/[locale] is generated
// from this list (see generateStaticParams in layout.tsx), and every locale
// listed here must have a matching messages/<locale>.json file or requests
// will 404 at runtime when next-intl tries to load messages for it.
export const routing = defineRouting({
  locales: ['tr', 'en', 'ar', 'es', 'fr'],
  // TR is default because Beha Plastik is a Turkish manufacturer; unprefixed
  // "/" requests redirect here (see proxy.ts).
  defaultLocale: 'tr',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];
