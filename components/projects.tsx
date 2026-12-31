"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import Image from "next/image";
import { LuArrowUpRight, LuLayers } from "react-icons/lu";
import {
  featuredProjects,
  moreProjects,
  type CompactProject,
  type FeaturedProject,
} from "@/content/portfolio";
import { LayerPill, LinkButton, SectionHeader, TodoPill } from "@/components/ui";
import { TechIcon } from "@/components/tech-icon";
import { TransitionLink } from "@/components/transition-link";

function FeaturedCaseStudy({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const reduced = useHydratedReducedMotion();
  const reversed = index % 2 === 1;
  const imageOrder = reversed ? "lg:order-1" : "lg:order-2";
  const textOrder = reversed ? "lg:order-2" : "lg:order-1";

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`layer-${project.layer} surface-panel overflow-hidden rounded-2xl border-t-2 accent-border`}
    >
      <div className="grid lg:grid-cols-[1fr_1.05fr]">
        <TransitionLink
          href={`/projects/${project.slug}`}
          className={`group relative order-2 block overflow-hidden bg-[#0B0F19] p-3 sm:p-5 ${imageOrder}`}
          ariaLabel={`Open ${project.name} case study`}
        >
          <motion.div
            whileHover={reduced ? undefined : { scale: 1.035, rotate: reversed ? 0.6 : -0.6 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className="relative overflow-hidden rounded-xl"
          >
            <div data-shared-image className="relative aspect-[1200/760] w-full overflow-hidden rounded-xl">
              <Image
                src={project.preview}
                alt={`${project.name} interface preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex translate-y-2 items-center gap-1.5 rounded-lg bg-surface px-3 py-2 text-xs font-semibold text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              Open case study
              <LuArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </motion.div>
          {project.screenshot ? null : (
            <span className="absolute left-6 top-6 rounded border border-white/20 bg-black/60 px-2 py-1 font-code text-[10px] text-white/80 backdrop-blur">
              UI preview · screenshot TODO
            </span>
          )}
        </TransitionLink>

        <div className={`order-1 flex flex-col justify-between p-6 sm:p-8 ${textOrder} lg:p-10`}>
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-code text-xs font-bold tracking-[0.2em] accent-text">
                {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
              </span>
              <LayerPill layer={project.layer} label={project.subtitle} />
            </div>

            <h3 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              <TransitionLink
                href={`/projects/${project.slug}`}
                className="transition-opacity hover:opacity-80"
              >
                {project.name}
              </TransitionLink>
            </h3>

            <dl className="mt-7 space-y-5 text-sm leading-relaxed sm:text-[15px]">
              <div>
                <dt className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase accent-text">
                  Problem
                </dt>
                <dd className="mt-1.5 text-muted">{project.problem}</dd>
              </div>
              <div>
                <dt className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase text-ink">
                  My role
                </dt>
                <dd className="mt-1.5 text-muted">{project.myRole}</dd>
              </div>
              <div>
                <dt className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase text-ink">
                  Result
                </dt>
                <dd className="mt-1.5 text-ink">{project.result}</dd>
              </div>
            </dl>

            {project.metrics ? (
              <div className="mt-7 grid grid-cols-2 gap-3 border-y border-line py-4 sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-xl font-extrabold accent-text sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">{metric.label}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-7">
            <p className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase text-muted">
              Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-bg px-2 py-1 text-[11px] font-medium text-muted"
                >
                  <TechIcon label={tech} className="h-3.5 w-3.5 accent-text" size={14} />
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <TransitionLink
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 rounded-lg accent-bg px-4 py-2.5 text-sm font-semibold text-bg dark:text-[#0B0F19]"
              >
                Case study
                <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
              {project.links.map((link) => (
                <LinkButton key={link.label} item={link} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

const categories = ["All", "Web", "Commerce", "Security", "Chat", "Utility"] as const;
type Category = (typeof categories)[number];

function CompactRow({ project }: { project: CompactProject }) {
  const reduced = useHydratedReducedMotion();
  return (
    <motion.li
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col gap-3 border-b border-line py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        {project.image ? (
          <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md border border-line bg-bg">
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-bold text-ink transition-colors group-hover:text-frontend">
              {project.name}
            </h3>
            <span className="font-code text-[10px] text-muted">{project.category}</span>
          </div>
          <p className="mt-1 text-sm text-muted">{project.description}</p>
          {project.stack.length ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded bg-surface-2 px-1.5 py-0.5 font-code text-[10px] text-muted"
                >
                  <TechIcon label={tech} className="h-3 w-3" size={12} />
                  {tech}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {project.links.map((link) =>
          link.href ? (
            <LinkButton key={link.label} item={link} />
          ) : (
            <span
              key={link.label}
              aria-disabled="true"
              title={`${link.label} URL is TODO`}
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-muted opacity-75"
            >
              {link.label}
              <TodoPill />
            </span>
          )
        )}
      </div>
    </motion.li>
  );
}

export function Projects() {
  const [category, setCategory] = useState<Category>("All");
  const reduced = useHydratedReducedMotion();
  const filtered =
    category === "All"
      ? moreProjects
      : moreProjects.filter((project) => project.category === category);

  return (
    <>
      <section id="projects" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            eyebrow="Featured work / Full lifecycle"
            title="One request, built end to end."
            description="Five case studies across SaaS, learning platforms, recruitment and streaming."
            layer="backend"
          />

          <div className="space-y-8 sm:space-y-12">
            {featuredProjects.map((project, index) => (
              <FeaturedCaseStudy key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section id="more" className="border-t border-line bg-surface/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            eyebrow="More projects / Archive"
            title="Smaller builds, same end-to-end habit."
            description="Live client sites link out directly. Remaining demo and repository URLs are marked TODO."
            layer="database"
          />

          <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter more projects">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === item
                    ? "border-database/50 bg-database/10 text-database"
                    : "border-line bg-surface text-muted hover:text-ink"
                }`}
              >
                {item}
              </button>
            ))}
            <span className="ml-auto inline-flex items-center gap-1.5 font-code text-[11px] text-muted">
              <LuLayers className="h-3.5 w-3.5" aria-hidden="true" />
              {filtered.length} projects
            </span>
          </div>

          <div className="surface-panel rounded-2xl px-5 sm:px-7">
            <motion.ul layout={!reduced}>
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <CompactRow key={project.name} project={project} />
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        </div>
      </section>
    </>
  );
}
