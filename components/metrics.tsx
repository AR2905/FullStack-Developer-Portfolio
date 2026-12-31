"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { metrics } from "@/content/portfolio";

function CountUp({
  value,
  decimals = 0,
  suffix,
}: {
  value: number;
  decimals?: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useHydratedReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  const shown = reduced ? value : display;
  const formatted = decimals ? shown.toFixed(decimals) : Math.round(shown).toString();

  return (
    <span ref={ref} className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
      {formatted}
      <span className="accent-text">{suffix}</span>
    </span>
  );
}

export function Metrics() {
  return (
    <section aria-label="Career in numbers" className="border-y border-line bg-surface/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-12">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className={`layer-${metric.layer} flex flex-col gap-1.5 border-line px-3 py-3 odd:border-r even:border-r-0 lg:border-r lg:last:border-r-0 lg:px-6`}
          >
            <CountUp value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
            <p className="text-sm font-semibold text-ink">{metric.label}</p>
            <p className="text-xs text-muted">{metric.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
