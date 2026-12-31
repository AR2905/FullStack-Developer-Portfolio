"use client";

import { useState } from "react";
import { LuArrowUpRight, LuCheck, LuCopy, LuDownload, LuMail, LuPhone } from "react-icons/lu";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/content/portfolio";
import { ContactGlyph, ExternalLink, SectionHeader, TodoPill } from "@/components/ui";

const channels = [
  {
    kind: "email" as const,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    kind: "phone" as const,
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
  },
  {
    kind: "whatsapp" as const,
    label: "WhatsApp",
    value: "9104029656",
    href: 'https://wa.me/919104029656',
  },
  {
    kind: "github" as const,
    label: "GitHub",
    value: "github.com/AR2905",
    href: profile.github,
  },
  {
    kind: "linkedin" as const,
    label: "LinkedIn",
    value: "linkedin.com/in/ashish-v-rathod",
    href: profile.linkedin,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative border-t border-line py-20 sm:py-28">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="min-w-0">
            <SectionHeader
              index="07"
              eyebrow="Response / Back to the browser"
              title="Send a request my way."
              description="Have an application to build across the frontend, API and database? Reach out directly."
              layer="frontend"
            />
            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-disabled="true"
                title="Resume PDF is TODO"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-bg opacity-85"
              >
                <LuDownload className="h-4 w-4" aria-hidden="true" />
                Download resume
                <TodoPill />
              </span>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-2"
              >
                {copied ? <LuCheck className="h-4 w-4 text-frontend" aria-hidden="true" /> : <LuCopy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Email copied" : "Copy email"}
              </button>
            </div>
          </div>

          <ul className="surface-panel min-w-0 divide-y divide-line rounded-2xl px-5 sm:px-7">
            {channels.map((channel) => (
              <li key={channel.label} className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-frontend">
                    <ContactGlyph kind={channel.kind} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-code text-[10px] font-semibold tracking-[0.14em] uppercase text-muted">
                      {channel.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-ink sm:text-base">
                      {channel.value}
                    </p>
                  </div>
                </div>
                {channel.href ? (
                  <ExternalLink
                    href={channel.href}
                    ariaLabel={`Open ${channel.label}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:bg-surface-2"
                  >
                    {channel.kind === "email" ? (
                      <LuMail className="h-4 w-4" aria-hidden="true" />
                    ) : channel.kind === "whatsapp" ? (
                      <SiWhatsapp className="h-4 w-4" aria-hidden="true" />
                    ) : channel.kind === "phone" ? (
                      <LuPhone className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </ExternalLink>
                ) : (
                  <TodoPill />
                )}
              </li>
            ))}
          </ul>
        </div>

        <footer className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2027 · {profile.name}
          </p> <p> {profile.title}
          </p>
          {/* <div className="flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-2 hover:text-frontend"
            >
              <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-2 hover:text-frontend"
            >
              <SiGithub className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-2 hover:text-frontend"
            >
              <LuMail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div> */}
        </footer>
      </div>
    </section>
  );
}
