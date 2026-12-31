"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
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
          description="Select a certificate to view it in the lightbox."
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
                className="surface-panel group flex h-full w-full flex-col overflow-hidden rounded-xl text-left transition-colors hover:bg-surface-2"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg">
                  {cert.image ? (
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
                      <LuAward className="h-7 w-7 text-frontend" aria-hidden="true" />
                      <TodoPill label="image TODO" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                  <p className="font-code text-[11px] font-semibold tracking-[0.12em] uppercase text-muted">
                    {cert.issuer}
                  </p>
                  <h3 className="font-display text-base font-bold leading-snug text-ink">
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
              className="surface-panel relative w-full max-w-3xl rounded-2xl p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate viewer"
                autoFocus
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-surface-2"
              >
                <LuX className="h-4 w-4" />
              </button>

              <div className="relative h-[360px] w-full overflow-hidden rounded-xl bg-bg sm:h-[520px]">
                {current.image ? (
                  <Image
                    src={current.image}
                    alt={`${current.title} certificate from ${current.issuer}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-frontend/40 bg-frontend/10 text-frontend">
                      <LuAward className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <TodoPill label="Certificate image / URL TODO" />
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase text-muted">
                    {current.issuer}
                  </p>
                  <h3 id="certificate-lightbox-title" className="font-display mt-1 truncate text-xl font-bold text-ink">
                    {current.title}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-3">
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
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
