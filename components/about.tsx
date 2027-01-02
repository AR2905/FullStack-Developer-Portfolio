"use client";

import {
  LuArrowRight,
  LuArrowUpRight,
  LuBoxes,
  LuBriefcase,
  LuCompass,
  LuDownload,
  LuGraduationCap,
  LuLayers,
  LuUsers,
} from "react-icons/lu";
import { about, profile } from "@/content/portfolio";
import { ExternalLink, Reveal, SectionHeader } from "@/components/ui";

const tagline = "I build the whole path, not just the screen.";

const facts = [
  { value: "2.5+ yrs", label: "Experience", layer: "layer-frontend", Icon: LuBriefcase },
  { value: "10+", label: "Products worked on", layer: "layer-backend", Icon: LuBoxes },
  { value: "B.Tech CSE", label: "Degree", layer: "layer-database", Icon: LuGraduationCap },
  { value: "3", label: "Devs mentored", layer: "layer-other", Icon: LuUsers },
];

const lifecycle = ["Analyze", "Plan", "Build", "Test", "Deploy", "Maintain"];

const flowLayerClass: Record<string, string> = {
  frontend: "layer-frontend",
  backend: "layer-backend",
  database: "layer-database",
  testing: "layer-other",
  deployment: "layer-backend",
};

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={tagline}
          description={about.intro}
          layer="frontend"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal className="flex flex-col gap-5">
            <div className="layer-frontend flex flex-1 flex-col rounded-2xl border border-line border-t-2 accent-border bg-surface p-5 sm:p-7">
              {/* <div className="flex items-center gap-4">
                <div className="accent-soft accent-border flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border font-display text-lg font-bold accent-text">
                  {profile.monogram}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold text-ink">{profile.name}</p>
                  <p className="text-sm font-medium text-muted">{profile.title}</p>
                </div>
                <div>
                  <span className="hidden rounded-full border border-line bg-bg px-3 py-1 font-code text-[11px] text-muted sm:inline-flex">
                    MERN Stack
                  </span>
                  <span className="hidden rounded-full border border-line bg-bg px-3 py-1 font-code text-[11px] text-muted sm:inline-flex">
                    Next.js
                  </span>
                </div>

              </div> */}

              <h3 className="font-display mt-6 text-xl font-bold leading-snug text-ink sm:text-2xl">
                {tagline}
              </h3>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <div className="grid grid-cols-2 gap-3">
                  {facts.map(({ value, label, layer, Icon }) => (
                    <div key={label} className={`${layer} rounded-xl border border-line bg-bg p-3.5`}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 accent-text" aria-hidden="true" />
                        <span className="font-code text-[10px] tracking-wider uppercase text-muted">
                          {label}
                        </span>
                      </div>
                      <p className="font-display mt-1.5 text-lg font-bold text-ink">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold text-bg transition-opacity hover:opacity-90 sm:text-sm"
                  >
                    View projects
                    <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <ExternalLink
                    href={profile.resumeHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-2 sm:text-sm"
                  >
                    <LuDownload className="h-4 w-4" aria-hidden="true" />
                    Resume
                  </ExternalLink>
                </div>
              </div>
            </div>

            <div className="layer-frontend accent-soft accent-border rounded-2xl border p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface accent-text">
                  <LuCompass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                    Development Approach
                  </p>
                  <h3 className="font-display text-base font-bold text-ink">
                    Ownership from idea to production
                  </h3>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-ink">{about.summary}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2">
                {lifecycle.map((step, index) => (
                  <span key={step} className="inline-flex items-center gap-1.5">
                    {index > 0 ? (
                      <LuArrowRight className="h-3 w-3 text-muted" aria-hidden="true" />
                    ) : null}
                    <span className="rounded-md border border-line bg-surface px-2 py-1 font-code text-[10px] font-medium text-ink">
                      {step}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="layer-frontend h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line border-t-2 accent-border bg-surface p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex items-center gap-3">
                  <span className="accent-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-xl accent-text">
                    <LuLayers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-code text-[11px] font-semibold tracking-[0.14em] uppercase text-muted">
                      What I work on
                    </p>
                    <h3 className="font-display text-lg font-bold text-ink">End-to-end stack</h3>
                  </div>
                </div>
                <span className="accent-soft shrink-0 rounded-full px-3 py-1 font-code text-[11px] font-medium accent-text">
                  05 layers
                </span>
              </div>

              <ol className="relative flex flex-1 flex-col justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-[19px] top-5 w-px bg-line"
                />

                {about.flow.map((item) => (
                  <li
                    key={item.step}
                    className={`${flowLayerClass[item.layer] ?? "layer-other"} relative flex gap-3.5`}
                  >
                    <span
                      className="accent-border relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-code text-xs font-bold accent-text"
                      style={{
                        background: "color-mix(in srgb, var(--accent) 12%, var(--surface))",
                      }}
                    >
                      {item.step}
                    </span>

                    <div className="min-w-0 flex-1 rounded-xl border border-line bg-bg p-3.5 transition-colors hover:border-line-strong sm:p-4">
                      <h4 className="font-display text-sm font-bold text-ink sm:text-base">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {item.text}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line bg-surface px-2 py-0.5 font-code text-[10px] text-muted sm:text-[11px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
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
