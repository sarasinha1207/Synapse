"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AppLink } from "./app-link";
import { Button } from "./button";
import { Container } from "./container";

export interface NavLink {
  label: string;
  href: string;
}

interface SiteNavProps {
  /** Usually <BrandGroup>. Server-rendered and passed in as a prop. */
  brand: ReactNode;
  links: NavLink[];
  /** Optional button-styled link at the right (the STC site has one). */
  cta?: NavLink;
}

/** The CTA button gets an amber ring while you are on its page (for example Contact Us on /contact). */
const ctaCurrentRing =
  "aria-[current=page]:ring-2 aria-[current=page]:ring-accent aria-[current=page]:ring-offset-2 aria-[current=page]:ring-offset-(--page-1)";

/** "/" matches only itself; any other route also matches its sub-pages. */
function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Solid dark sticky nav (pass a brand built with onDark). On phones the links collapse into a menu that closes on Escape or after a tap. */
export function SiteNav({ brand, links, cta }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      // The focused link is about to disappear; put focus back where the visitor opened the menu.
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);
  const ctaCurrent = cta && isActive(pathname, cta.href) ? "page" : undefined;

  return (
    // Solid, in the same blue as the top of the page (--page-1), so it blends in and the animated background
    // never shows through it.
    <header className="sticky top-0 z-50 h-(--nav-h) border-b border-white/8 bg-(--page-1)">
      <Container className="flex h-full items-center gap-4">
        {brand}

        {/* Before the <nav> in page order, so Tab moves from this button straight into the open menu. */}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="inline-grid size-10 cursor-pointer place-items-center rounded-stc border border-white/20 bg-white/5 text-white md:hidden"
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>

        <nav
          id={menuId}
          aria-label="Primary"
          className={cn(
            "items-center gap-1",
            open
              ? "absolute inset-x-0 top-(--nav-h) flex flex-col items-stretch border-t border-white/8 bg-(--page-1) px-(--gutter) pt-3 pb-4 shadow-stc-md"
              : "hidden",
            "md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none",
          )}
        >
          {links.map((link) => (
            <AppLink
              key={link.href}
              href={link.href}
              onClick={close}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={cn(
                "relative block rounded-stc px-3.5 py-2 text-sm font-medium text-on-dark-muted transition-colors",
                // Hover: lighter background and an amber bar growing from the centre (half width).
                "hover:bg-white/8 hover:text-white",
                "after:pointer-events-none after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-200 hover:after:scale-x-50 motion-reduce:after:transition-none",
                // Current page: a soft blue pill with a fine ring, white text and the full amber bar.
                "aria-[current=page]:bg-brand/30 aria-[current=page]:text-white aria-[current=page]:ring-1 aria-[current=page]:ring-brand-on-dark/35 aria-[current=page]:ring-inset aria-[current=page]:after:scale-x-100",
              )}
            >
              {link.label}
            </AppLink>
          ))}
          {cta ? (
            <span className="mt-2 md:hidden">
              <Button href={cta.href} onClick={close} aria-current={ctaCurrent} className={cn("w-full", ctaCurrentRing)}>
                {cta.label}
              </Button>
            </span>
          ) : null}
        </nav>

        {cta ? (
          <Button href={cta.href} size="sm" aria-current={ctaCurrent} className={cn("hidden md:inline-flex", ctaCurrentRing)}>
            {cta.label}
          </Button>
        ) : null}
      </Container>
    </header>
  );
}
