"use client";

import { motion } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { LuArrowUpRight, LuDownload, LuMail, LuPhone } from "react-icons/lu";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import type { ReactNode } from "react";
import type { Layer, LinkItem } from "@/content/portfolio";
import { CiGlobe } from "react-icons/ci";
import { FaGlobe } from "react-icons/fa";

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  layer = "frontend",
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  layer?: Layer;
}) {
  return (
    <header className={`layer-${layer} mb-10 md:mb-14`}>
      {/* <div className="mb-4 flex items-center gap-3 font-code text-xs tracking-[0.18em] uppercase">
        <span className="accent-text font-semibold">{index}</span>
        <span className="h-px w-8 accent-bg opacity-60" />
        <span className="text-muted">{eyebrow}</span>
      </div> */}
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {eyebrow}
      </h2>
      {description ? (
        <p className="mt-4  text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export function LayerPill({
  layer,
  label,
  className = "",
}: {
  layer: Layer;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={`layer-${layer} accent-soft accent-border inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-code text-[11px] font-medium tracking-wide accent-text ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full accent-bg" aria-hidden="true" />
      {label}
    </span>
  );
}

export function TodoPill({ label = "TODO" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded border border-dashed border-line-strong px-1.5 py-0.5 font-code text-[10px] font-medium text-muted">
      {label}
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useHydratedReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ExternalLink({
  href,
  children,
  className = "",
  ariaLabel,
}: {
  href: string | null;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link TODO"
        className={`inline-flex cursor-not-allowed items-center gap-1.5 opacity-65 ${className}`}
      >
        {children}
        <TodoPill />
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}

export function LinkButton({
  item,
  variant = "ghost",
}: {
  item: LinkItem;
  variant?: "solid" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors";
  const styles =
    variant === "solid"
      ? "bg-ink text-bg hover:opacity-90"
      : "border border-line text-ink hover:bg-surface-2";

  const icon =
    item.kind === "github" ? (
      <SiGithub className="h-4 w-4" aria-hidden="true" />
    ) : item.kind === "resume" ? (
      <LuDownload className="h-4 w-4" aria-hidden="true" />
    ) : item.kind === "live" ? (
      <FaGlobe className="h-4 w-4" aria-hidden="true" />
    ) : (
      <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
    );

  if (!item.href) {
    return (
      <span
        aria-disabled="true"
        title={`${item.label} URL is TODO`}
        className={`${base} ${styles} cursor-not-allowed opacity-60`}
      >
        {item.label}
        <TodoPill />
      </span>
    );
  }

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles}`}
    >
      {item.label}
      {icon}
    </a>
  );
}

export function ContactGlyph({
  kind,
  className = "h-4 w-4",
}: {
  kind: "email" | "phone" | "github" | "linkedin" | "whatsapp";
  className?: string;
}) {
  if (kind === "email") return <LuMail className={className} aria-hidden="true" />;
  if (kind === "phone")
    return <LuPhone className={className} aria-hidden="true" />;
  if (kind === "whatsapp")
    return <SiWhatsapp className={className} aria-hidden="true" />;
  if (kind === "github") return <SiGithub className={className} aria-hidden="true" />;
  return <FaLinkedinIn className={className} aria-hidden="true" />;
}
