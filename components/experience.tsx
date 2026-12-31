"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { LuBriefcase, LuGraduationCap } from "react-icons/lu";
import { education, experience } from "@/content/portfolio";
import { Reveal, SectionHeader } from "@/components/ui";

export function Experience() {
  const container = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 80%", "end 55%"],
  });

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Experience / Through the API"
          title="Where the request gets handled."
          description="Production work across interfaces, APIs, data models, testing and delivery."
          layer="backend"
        />

        <div ref={container} className="relative pl-8 sm:pl-12">
          <div className="absolute bottom-0 left-[11px] top-2 w-[2px] bg-line sm:left-[17px]" aria-hidden="true">
            <motion.div
              style={{ scaleY: reduced ? 1 : scrollYProgress, transformOrigin: "top" }}
              className="h-full w-full bg-backend"
            />
          </div>

          <ol className="space-y-10 sm:space-y-12">
            {experience.map((item) => (
              <li key={item.company} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-backend/50 bg-surface text-backend sm:-left-12"
                >
                  <LuBriefcase className="h-3 w-3" />
                </span>
                <Reveal>
                  <article className="surface-panel rounded-2xl p-5 sm:p-7">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                          {item.company}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-backend">{item.role}</p>
                      </div>
                      <span className="font-code text-xs text-muted">{item.period}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-backend" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="relative mt-12">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-database/50 bg-surface text-database sm:-left-12"
            >
              <LuGraduationCap className="h-3 w-3" />
            </span>
            <Reveal>
              <article className="layer-database rounded-2xl border accent-border bg-surface p-5 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase accent-text">
                      Education
                    </p>
                    <h3 className="font-display mt-1 text-xl font-bold text-ink sm:text-2xl">
                      {education.institution}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-muted">{education.degree}</p>
                  </div>
                  <span className="font-code text-xs text-muted">{education.period}</span>
                </div>
                <p className="mt-4 font-code text-sm accent-text">{education.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-line bg-bg px-2.5 py-1 text-xs text-muted"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
