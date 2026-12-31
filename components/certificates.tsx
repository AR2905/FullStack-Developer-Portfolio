"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import { LuAward, LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import { certificates } from "@/content/portfolio";
import { SectionHeader, TodoPill } from "@/components/ui";

export function Certificates() {
  const [selected, setSelected] = useState<number | null>(null);
  const reduced = useHydratedReducedMotion();

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((index) => (index === null ? null : (index + 1) % certificates.length));
      if (event.key === "ArrowLeft")
        setSelected((index) => (index === null ? null : (index - 1 + certificates.length) % certificates.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const current = selected === null ? null : certificates[selected];

  return (
    <section id="certificates" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Certificates / Verified checkpoints"
          title="Proof of the work behind the work."
          description="Select a certificate to view it in the lightbox. Certificate images are marked TODO until you send them."
          layer="other"
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <motion.li
              key={`${cert.issuer}-${cert.title}`}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: reduced ? 0 : (index % 3) * 0.04 }}
            >
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`View ${cert.title} from ${cert.issuer}`}
                className="surface-panel group flex h-full w-full flex-col justify-between rounded-xl p-5 text-left transition-colors hover:bg-surface-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg text-frontend transition-transform group-hover:scale-105">
                    <LuAward className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <TodoPill label="image TODO" />
                </div>
                <div className="mt-5">
                  <p className="font-code text-[11px] font-semibold tracking-[0.12em] uppercase text-muted">
                    {cert.issuer}
                  </p>
                  <h3 className="font-display mt-1.5 text-base font-bold leading-snug text-ink">
                    {cert.title}
                  </h3>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {current && selected !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24 }}
              onClick={(event) => event.stopPropagation()}
              className="surface-panel relative w-full max-w-xl rounded-2xl p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate viewer"
                autoFocus
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-surface-2"
              >
                <LuX className="h-4 w-4" />
              </button>

              <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-bg p-8 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-frontend/40 bg-frontend/10 text-frontend">
                  <LuAward className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="font-code mt-5 text-[11px] font-semibold tracking-[0.16em] uppercase text-muted">
                  {current.issuer}
                </p>
                <h3 id="certificate-lightbox-title" className="font-display mt-2 text-2xl font-bold text-ink">
                  {current.title}
                </h3>
                <div className="mt-5">
                  <TodoPill label="Certificate image / URL TODO" />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-code text-xs text-muted">
                  {String(selected + 1).padStart(2, "0")} / {String(certificates.length).padStart(2, "0")}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous certificate"
                    onClick={() => setSelected((selected - 1 + certificates.length) % certificates.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-2"
                  >
                    <LuChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next certificate"
                    onClick={() => setSelected((selected + 1) % certificates.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-2"
                  >
                    <LuChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
