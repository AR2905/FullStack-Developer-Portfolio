"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { LuArrowDown, LuArrowUpRight, LuFile, LuLayers } from "react-icons/lu";
import { externalPortfolios, featuredProjects, profile, skillGroups, type Layer } from "@/content/portfolio";
import { ExternalLink } from "@/components/ui";
import { TransitionLink } from "@/components/transition-link";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { TechIcon } from "@/components/tech-icon";

const skillColors: Record<Layer, string> = {
  frontend: "var(--layer-frontend)",
  backend: "var(--layer-backend)",
  database: "var(--layer-database)",
  other: "var(--layer-other)",
};

const miniLayers = [
  { key: "frontend", cy: 28, tag: "UI", color: "var(--layer-frontend)" },
  { key: "backend", cy: 60, tag: "API", color: "var(--layer-backend)" },
  { key: "database", cy: 92, tag: "DB", color: "var(--layer-database)" },
] as const;

const outerWire = "M 220 170 L 213 144 L 225 118 L 214 90 L 224 62 L 217 36 L 220 18";
const innerWire = "M 220 111 L 215 96 L 224 80 L 216 62 L 220 30";

function ThunderWire({ active, color, path, hubY }: { active: boolean; color: string; path: string; hubY: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 440 440"
      className={`thunder-wire${active ? " is-live" : ""}`}
      style={{ ["--wire" as string]: color }}
    >
      <path d={path} className="thunder-wire-base" />
      <path d={path} className="thunder-wire-surge" />
      <path d={path} className="thunder-wire-surge thunder-wire-surge--echo" />
      <circle cx="220" cy={hubY} r="2.5" className="thunder-wire-hub" />
    </svg>
  );
}

function MiniStack({ reduced }: { reduced: boolean }) {
  const cx = 70;
  const rx = 48;
  const ry = 21;
  const t = 8;

  return (
    <a
      href="#about"
      aria-label="Go to about section"
      className="group pointer-events-none absolute left-1/2 top-1/2 z-10 block -translate-x-1/2 -translate-y-1/2 rounded-2xl"
    >
      <svg viewBox="0 0 140 124" className="pointer-events-none h-[124px] w-[140px]" role="img" aria-label="Compact full stack: UI, API, database">
        <defs>
          <filter id="mini-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx={cx} cy="116" rx="46" ry="8" fill="var(--glow)" />
        {miniLayers.map((layer) => {
          const top = `${cx},${layer.cy - ry} ${cx + rx},${layer.cy} ${cx},${layer.cy + ry} ${cx - rx},${layer.cy}`;
          const left = `${cx - rx},${layer.cy} ${cx},${layer.cy + ry} ${cx},${layer.cy + ry + t} ${cx - rx},${layer.cy + t}`;
          const right = `${cx},${layer.cy + ry} ${cx + rx},${layer.cy} ${cx + rx},${layer.cy + t} ${cx},${layer.cy + ry + t}`;
          return (
            <g key={layer.key}>
              <polygon points={left} fill={layer.color} fillOpacity="0.22" stroke={layer.color} strokeOpacity="0.5" strokeWidth="0.8" />
              <polygon points={right} fill={layer.color} fillOpacity="0.12" stroke={layer.color} strokeOpacity="0.4" strokeWidth="0.8" />
              <polygon points={top} fill={layer.color} fillOpacity="0.16" stroke={layer.color} strokeOpacity="0.9" strokeWidth="1.4" />
              <circle cx={cx} cy={layer.cy} r="2.6" fill={layer.color} />
              <text x={cx + rx + 6} y={layer.cy + 3} fill={layer.color} fontFamily="var(--font-jetbrains), monospace" fontSize="9" fontWeight="700">
                {layer.tag}
              </text>
            </g>
          );
        })}
        {!reduced ? (
          <motion.circle
            cx={cx}
            cy="28"
            r="4"
            fill="var(--ink)"
            filter="url(#mini-glow)"
            animate={{ cy: [28, 60, 92, 60, 28], opacity: [0.3, 1, 1, 1, 0.3] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" }}
          />
        ) : null}
      </svg>
      <span aria-hidden="true" className="pointer-events-auto absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <span className="sr-only">About me</span>
    </a>
  );
}

function OrbitStage({ reduced }: { reduced: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced) return;

    const setSpeed = (rate: number) => {
      stage.querySelectorAll<HTMLElement>(".orbit-ring, .orbit-counter, .radar-sweep").forEach((el) => {
        el.getAnimations().forEach((animation) => {
          animation.playbackRate = rate;
        });
      });
    };

    const slow = () => setSpeed(0.22);
    const normal = () => setSpeed(1);
    stage.addEventListener("pointerenter", slow);
    stage.addEventListener("pointerleave", normal);
    stage.addEventListener("focusin", slow);
    stage.addEventListener("focusout", normal);
    return () => {
      stage.removeEventListener("pointerenter", slow);
      stage.removeEventListener("pointerleave", normal);
      stage.removeEventListener("focusin", slow);
      stage.removeEventListener("focusout", normal);
      normal();
    };
  }, [reduced]);

  const outerItems = [
    ...featuredProjects.map((project) => ({
      key: `case-${project.slug}`,
      name: project.name,
      href: `/projects/${project.slug}`,
      external: false,
      color: skillColors[project.layer],
    })),
    ...externalPortfolios.map((site, index) => ({
      key: `site-${index}`,
      name: site.name,
      href: site.url,
      external: true,
      color: site.color,
    })),
  ];

  return (
    <div
      ref={stageRef}
      className={`orbit-stage relative mx-auto aspect-square w-full max-w-[440px] select-none${activeKey ? " is-charged" : ""}`}
    >
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id="thunder-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div
        aria-hidden="true"
        className="radar-sweep pointer-events-none absolute inset-0 rounded-full opacity-60"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--layer-frontend) 14%, transparent) 32deg, transparent 70deg, transparent 360deg)",
        }}
      />
      {!reduced ? (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-[12%] rounded-full border border-line" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[27%] rounded-full border border-line" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line opacity-70"
            style={{ boxShadow: activeKey ? "0 0 24px color-mix(in srgb, var(--layer-frontend) 35%, transparent)" : "none" }}
          />
        </>
      ) : null}

      <div
        className={reduced ? "absolute inset-0" : "orbit-ring orbit-ring--outer"}
        style={{ animationDuration: "22s" }}
      >
        {outerItems.map((item, index) => {
          const angle = index * (360 / outerItems.length) - 90;
          const active = activeKey === item.key;
          const hoverProps = {
            onMouseEnter: () => setActiveKey(item.key),
            onMouseLeave: () => setActiveKey(null),
            onFocus: () => setActiveKey(item.key),
            onBlur: () => setActiveKey(null),
          };
          return (
            <div key={item.key} className="orbit-slot" style={{ transform: `rotate(${angle}deg)` }}>
              {!reduced ? <ThunderWire active={active} color={item.color} path={outerWire} hubY={170} /> : null}
              <div
                className={reduced ? "absolute left-1/2 top-0 -translate-x-1/2" : "orbit-counter"}
                style={{ animationDuration: "22s" }}
              >
                {item.external ? (
                  <ExternalLink
                    href={item.href}
                    ariaLabel={`Visit ${item.name} live site`}
                    {...hoverProps}
                    className="orbit-node surface-panel inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold text-ink shadow-sm transition-all hover:z-20 hover:scale-110"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                    <LuArrowUpRight className="h-3 w-3 text-muted" aria-hidden="true" />
                  </ExternalLink>
                ) : (
                  <TransitionLink
                    href={item.href}
                    ariaLabel={`Open ${item.name} case study`}
                    {...hoverProps}
                    className="orbit-node surface-panel inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold text-ink shadow-sm transition-all hover:z-20 hover:scale-110"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                    <LuArrowUpRight className="h-3 w-3 text-muted" aria-hidden="true" />
                  </TransitionLink>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={reduced ? "absolute inset-[27%]" : "orbit-ring orbit-ring--inner orbit-ring--reverse"}
        style={{ animationDuration: "28s" }}
      >
        {skillGroups.map((group, index) => {
          const angle = index * (360 / skillGroups.length) - 45;
          const color = skillColors[group.id];
          const key = `skill-${group.id}`;
          const active = activeKey === key;
          return (
            <div key={group.id} className="orbit-slot" style={{ transform: `rotate(${angle}deg)` }}>
              {!reduced ? <ThunderWire active={active} color={color} path={innerWire} hubY={111} /> : null}
              <div
                className={reduced ? "absolute left-1/2 top-0 -translate-x-1/2" : "orbit-counter orbit-counter--reverse"}
                style={{ animationDuration: "28s" }}
              >
                <a
                  href="#skills"
                  onClick={() => window.dispatchEvent(new CustomEvent<Layer>("portfolio:skill-filter", { detail: group.id }))}
                  onMouseEnter={() => setActiveKey(key)}
                  onMouseLeave={() => setActiveKey(null)}
                  onFocus={() => setActiveKey(key)}
                  onBlur={() => setActiveKey(null)}
                  className="orbit-node inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 font-code text-[10px] font-bold tracking-[0.1em] uppercase transition-transform hover:z-20 hover:scale-110"
                  style={{ borderColor: color, color, backgroundColor: "color-mix(in srgb, var(--surface) 90%, transparent)" }}
                >
                  <TechIcon label={group.label} className="h-3.5 w-3.5" />
                  {group.label}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <MiniStack reduced={reduced} />
    </div>
  );
}

function MobileExplore() {
  return (
    <div className="space-y-4">
      <div className="relative flex items-center justify-between gap-2 rounded-xl border border-line bg-bg px-4 py-3">
        {miniLayers.map((layer) => (
          <div key={layer.key} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: layer.color }} />
            <span className="font-code text-[10px] font-bold tracking-[0.12em]" style={{ color: layer.color }}>{layer.tag}</span>
          </div>
        ))}
        <span className="pointer-events-none absolute bottom-1 left-4 right-4 h-0.5 overflow-hidden rounded-full">
          <span className="mini-travel absolute inset-y-0 left-0 w-1/3 rounded-full" style={{ background: "linear-gradient(90deg, var(--layer-frontend), var(--layer-backend), var(--layer-database))" }} />
        </span>
      </div>

      <div>
        <p className="font-code mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-muted">Jump to a project</p>
        <div className="flex flex-wrap gap-2">
          {featuredProjects.map((project) => (
            <TransitionLink
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="surface-panel inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-ink"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: skillColors[project.layer] }} />
              {project.name}
              <LuArrowUpRight className="h-3 w-3 text-muted" aria-hidden="true" />
            </TransitionLink>
          ))}
        </div>
      </div>

      <div>
        <p className="font-code mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-muted">Live client sites</p>
        <div className="flex flex-wrap gap-2">
          {externalPortfolios.map((site) => (
            <ExternalLink
              key={site.name}
              href={site.url}
              ariaLabel={`Visit ${site.name} live site`}
              className="surface-panel inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-ink"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: site.color }} />
              {site.name}
              <LuArrowUpRight className="h-3 w-3 text-muted" aria-hidden="true" />
            </ExternalLink>
          ))}
        </div>
      </div>

      <div>
        <p className="font-code mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-muted">Jump to a skill layer</p>
        <div className="flex flex-wrap gap-2">
          {skillGroups.map((group) => (
            <a
              key={group.id}
              href="#skills"
              onClick={() => window.dispatchEvent(new CustomEvent<Layer>("portfolio:skill-filter", { detail: group.id }))}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-code text-[10px] font-bold tracking-[0.1em] uppercase"
              style={{ borderColor: skillColors[group.id], color: skillColors[group.id] }}
            >
              <TechIcon label={group.label} className="h-3.5 w-3.5" />
              {group.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduced = useHydratedReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      {!reduced ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="aurora-orb absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--layer-frontend) 22%, transparent), transparent 70%)" }}
          />
          <div
            className="aurora-orb absolute -right-20 top-10 h-[460px] w-[460px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--layer-backend) 20%, transparent), transparent 70%)", animationDelay: "-3s" }}
          />
          <div
            className="aurora-orb absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--layer-database) 16%, transparent), transparent 70%)", animationDelay: "-6s" }}
          />
        </div>
      ) : null}

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
          <div>


            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display mt-4 text-xl font-semibold sm:text-2xl"
            >
              <span className={reduced ? "text-frontend" : "shimmer-text"}>{profile.title}</span>
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg text-justify"
            >
              {profile.outcome}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <ExternalLink
                href={profile.resumeHref}
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
              >
                <LuFile className="h-4 w-4" aria-hidden="true" />
                View resume
              </ExternalLink>
              <ExternalLink
                href={profile.github}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-2"
              >
                <SiGithub className="h-4 w-4" aria-hidden="true" />
                GitHub
              </ExternalLink>
              <ExternalLink
                href={profile.linkedin}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-2"
              >
                <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </ExternalLink>
            </motion.div>

            <a
              href="#about"
              className="mt-10 inline-flex items-center gap-2 font-code text-xs tracking-[0.14em] uppercase text-muted transition-colors hover:text-frontend"
            >
              Follow the request
              <LuArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel relative overflow-hidden rounded-2xl p-4 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
              <span className="font-code inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-muted">
                {!reduced ? <span className="live-dot h-2 w-2 rounded-full bg-frontend" /> : null}
                Interactive portfolio map
              </span>
              <span className="font-code text-[10px] tracking-[0.1em] uppercase text-muted">hover to slow · click a node</span>
            </div>

            <div className="sm:hidden">
              <MobileExplore />
            </div>
            <div className="hidden sm:block">
              <OrbitStage reduced={reduced} />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
              <a href="#projects" className="inline-flex items-center gap-1.5 font-code text-[10px] font-semibold tracking-[0.1em] uppercase text-frontend transition-opacity hover:opacity-75">
                <LuLayers className="h-3.5 w-3.5" aria-hidden="true" />
                All projects
              </a>
              <a href="#skills" className="inline-flex items-center gap-1.5 font-code text-[10px] font-semibold tracking-[0.1em] uppercase text-muted transition-colors hover:text-ink">
                Browse all skills
                <LuArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
