"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";
import type { ComponentProps, ReactNode } from "react";

function waitForPath(href: string): Promise<void> {
  return new Promise((resolve) => {
    const start = Date.now();
    const check = () => {
      if (location.pathname === href || Date.now() - start > 2500) {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        return;
      }
      setTimeout(check, 25);
    };
    check();
  });
}

type TransitionLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
} & Pick<ComponentProps<typeof Link>, "onMouseEnter" | "onMouseLeave" | "onFocus" | "onBlur">;

export function TransitionLink({
  href,
  children,
  className,
  ariaLabel,
  ...handlers
}: TransitionLinkProps) {
  const router = useRouter();
  const reduced = useHydratedReducedMotion();

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={className}
      {...handlers}
      onClick={(event) => {
        if (reduced || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }
        const doc = document as Document & {
          startViewTransition?: (callback: () => Promise<void> | void) => { finished: Promise<void> };
        };
        if (!doc.startViewTransition) return;

        event.preventDefault();
        const source = event.currentTarget.querySelector<HTMLElement>("[data-shared-image]");
        if (source) source.style.viewTransitionName = "project-hero";

        doc.startViewTransition(async () => {
          router.push(href);
          await waitForPath(href);
        });
      }}
    >
      {children}
    </Link>
  );
}
