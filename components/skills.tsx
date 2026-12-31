"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { skillGroups, type Layer } from "@/content/portfolio";
import { TechIcon } from "@/components/tech-icon";
import { LayerPill, SectionHeader } from "@/components/ui";

type Filter = "all" | Layer;

const filters: { id: Filter; label: string; layer?: Layer }[] = [
  { id: "all", label: "All layers" },
  { id: "frontend", label: "Frontend", layer: "frontend" },
  { id: "backend", label: "Backend", layer: "backend" },
  { id: "database", label: "Database", layer: "database" },
  { id: "other", label: "Other", layer: "other" },
];

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduced = useHydratedReducedMotion();

  useEffect(() => {
    const onSelect = (event: Event) => {
      const layer = (event as CustomEvent<Filter>).detail;
      if (layer === "all" || skillGroups.some((group) => group.id === layer)) {
        setFilter(layer);
      }
    };
    window.addEventListener("portfolio:skill-filter", onSelect);
    return () => window.removeEventListener("portfolio:skill-filter", onSelect);
  }, []);
  const visible = filter === "all" ? skillGroups : skillGroups.filter((group) => group.id === filter);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Skills / Cached & stored"
          title="Every layer, one toolkit."
          description="Filter the stack by the part of the request it powers."
          layer="database"
        />

        <div
          role="group"
          aria-label="Filter skills by layer"
          className="mb-8 flex flex-wrap gap-2"
        >
          {filters.map((item) => {
            const selected = filter === item.id;
            const layerClass = item.layer ? `layer-${item.layer}` : "layer-frontend";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={selected}
                className={`${layerClass} relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? "accent-soft accent-border accent-text"
                    : "border-line bg-surface text-muted hover:text-ink"
                }`}
              >
                {selected && !reduced ? (
                  <motion.span
                    layoutId="skill-filter"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="accent-bg absolute inset-x-4 bottom-0 h-[2px] rounded-full"
                  />
                ) : null}
                {item.label}
              </button>
            );
          })}
        </div>

        <motion.div
          layout={!reduced}
          className="grid gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((group) => (
              <motion.div
                key={group.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className={`layer-${group.id} surface-panel rounded-2xl p-5 sm:p-6 ${
                  filter === "all" && group.id === "database" ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{group.label}</h3>
                    <p className="mt-1 text-sm text-muted">{group.description}</p>
                  </div>
                  <LayerPill layer={group.id} label={`${group.items.length} tools`} />
                </div>

                <motion.ul layout={!reduced} className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      layout={!reduced}
                      className="accent-soft accent-border flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-ink sm:text-sm"
                    >
                      <span className="accent-text flex h-4 w-4 items-center justify-center">
                        <TechIcon label={item} className="h-4 w-4" />
                      </span>
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
