"use client";

import { motion } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { LuArrowRight } from "react-icons/lu";
import { about } from "@/content/portfolio";
import { Reveal, SectionHeader } from "@/components/ui";

export function About() {
  const reduced = useHydratedReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About / Request enters"
          title="I build the whole path, not just the screen."
          description={about.intro}
          layer="frontend"
        />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6">
              <p className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase text-frontend">
                How I work
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">{about.summary}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="layer-frontend">
            <div className="surface-panel rounded-2xl p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase text-muted">
                  Request path
                </span>
                <span className="font-code text-[11px] text-frontend">03 layers</span>
              </div>
              <ol className="relative space-y-4">
                {about.flow.map((item, index) => (
                  <li key={item.step} className={`layer-${item.layer} relative`}>
                    <div className="flex items-start gap-4 rounded-xl border border-line bg-bg p-4">
                      <span className="accent-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-code text-xs font-bold accent-text">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                      </div>
                    </div>
                    {index < about.flow.length - 1 ? (
                      <div className="ml-5 flex h-4 items-center justify-center" aria-hidden="true">
                        <motion.span
                          animate={reduced ? undefined : { y: [0, 3, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                          className="accent-text"
                        >
                          <LuArrowRight className="h-3.5 w-3.5 rotate-90" />
                        </motion.span>
                      </div>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
