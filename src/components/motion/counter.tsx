"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";

// Splits a stat like "500+" into a numeric run (animated count-up) plus a
// trailing suffix. Only matches when the value *starts* with the number, so
// labels like "ISO 9001" (a code, not a count) are left as static text.
function parseValue(raw: string) {
  const match = raw.match(/^\d[\d,]*/);
  if (!match) return { prefix: "", number: null as number | null, suffix: raw };
  const number = parseInt(match[0].replace(/,/g, ""), 10);
  return {
    prefix: "",
    number,
    suffix: raw.slice(match[0].length),
  };
}

export function Counter({ value, className }: { value: string; className?: string }) {
  const { prefix, number, suffix } = parseValue(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const displayRef = useRef<HTMLSpanElement>(null);

  useMotionValueEvent(motionValue, "change", (latest) => {
    if (displayRef.current) {
      displayRef.current.textContent = Math.round(latest).toLocaleString();
    }
  });

  useEffect(() => {
    if (!inView || number === null) return;
    const controls = animate(motionValue, number, {
      duration: 2.2,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [inView, number, motionValue]);

  if (number === null) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span ref={displayRef}>0</span>
      {suffix}
    </span>
  );
}
