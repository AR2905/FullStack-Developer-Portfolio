"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import type { Layer } from "@/content/portfolio";

const stops: { id: string; layer: Layer; label: string }[] = [
  { id: "top", layer: "frontend", label: "Start" },
  { id: "about", layer: "frontend", label: "UI" },
  { id: "experience", layer: "backend", label: "API" },
  { id: "skills", layer: "database", label: "DB" },
  { id: "projects", layer: "backend", label: "Case studies" },
  { id: "more", layer: "database", label: "Archive" },
  { id: "certificates", layer: "other", label: "Proof" },
  { id: "contact", layer: "frontend", label: "Contact" },
];

export function ScrollLine() {
  const { scrollYProgress } = useScroll();
  const reduced = useHydratedReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.25 });
  const progress = reduced ? scrollYProgress : smooth;
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const sections = stops
      .map((stop) => document.getElementById(stop.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const activeLayer = stops.find((stop) => stop.id === activeId)?.layer ?? "frontend";
  const activeLabel = stops.find((stop) => stop.id === activeId)?.label ?? "UI";

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress, backgroundColor: `var(--layer-${activeLayer})` }}
        className="fixed inset-x-0 top-16 z-40 h-[2px] origin-left xl:hidden"
      />
      <aside
        aria-label="Page progress by layer"
        className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
      >
        <div className="flex flex-col items-center gap-3">
          <span
            style={{ color: `var(--layer-${activeLayer})` }}
            className="font-code text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors"
          >
            {activeLabel}
          </span>
          <div className="relative h-64 w-px bg-line">
            {stops.map((stop, index) => (
              <span
                key={stop.id}
                aria-hidden="true"
                style={{
                  top: `${(index / (stops.length - 1)) * 100}%`,
                  backgroundColor: `var(--layer-${stop.layer})`,
                }}
                className={`absolute left-1/2 h-6 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity ${
                  activeId === stop.id ? "opacity-100" : "opacity-30"
                }`}
              />
            ))}
            <motion.span
              aria-hidden="true"
              style={{
                scaleY: progress,
                backgroundColor: `var(--layer-${activeLayer})`,
              }}
              className="absolute inset-x-0 top-0 origin-top rounded-full"
            />
          </div>
          <span className="font-code text-[10px] text-muted">01/08</span>
        </div>
      </aside>
    </>
  );
}
