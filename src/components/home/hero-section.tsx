"use client";

import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/motion/counter";
import { WatermarkLogo } from "@/components/ui/watermark-logo";

type Stat = { value: string; label: string };

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.22, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
};

export function HeroSection() {
  const hero = useTranslations("hero");
  const stats = hero.raw("stats") as Stat[];

  return (
    <section className="relative overflow-hidden text-brand-light">
      {/* Looping background video */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <iframe
          className="absolute top-1/2 left-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
          src="https://www.youtube.com/embed/JjXgqv8vpDo?autoplay=1&mute=1&loop=1&playlist=JjXgqv8vpDo&controls=0&showinfo=0&rel=0&playsinline=1&modestbranding=1"
          title="Background video"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>

      {/* Solid dark industrial scrim — a fixed dark backdrop (not a tinted
          wash) so white text holds strong contrast against any frame of the
          video, independent of the site's light/dark mode. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-brand-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/75 to-brand-charcoal/40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-brand-charcoal" />
        <WatermarkLogo className="absolute -right-16 -bottom-16 size-[26rem] text-brand-blue opacity-[0.12] rotate-6" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-24 sm:py-28 lg:py-32">
        <motion.div initial="hidden" animate="visible" variants={container} className="flex flex-col items-start gap-6">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/40 bg-brand-blue/10 px-3 py-1 text-xs font-medium text-white"
          >
            <ShieldCheck className="size-3.5" />
            {hero("badge")}
          </motion.span>

          <motion.h1
            variants={item}
            className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {hero("title")}
          </motion.h1>

          <motion.p variants={item} className="max-w-xl text-lg text-white/70">
            {hero("subtitle")}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              nativeButton={false}
              className="group relative overflow-hidden px-6 shadow-lg shadow-black/30 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-xl"
              render={<Link href="/products" />}
            >
              <span className="relative z-10">{hero("cta")}</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="border-white/30 bg-transparent text-white transition-[transform,background-color] duration-500 ease-out hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 hover:text-white"
              render={<Link href="/about" />}
            >
              {hero("secondaryCta")}
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 grid w-full grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <Counter
                  value={stat.value}
                  className="block text-2xl font-bold tracking-tight text-white sm:text-3xl"
                />
                <p className="mt-1 text-xs text-white/60 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
