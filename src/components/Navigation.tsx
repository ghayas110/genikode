"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BOOKING_URL } from "@/data/site";

const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Agency", href: "/agency" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  // While the menu is open: stop the page scrolling behind it, and close on
  // Escape or when the screen becomes wide enough for the desktop links.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 max-[369px]:gap-2 md:h-[72px] md:px-8"
      >
        <Link href="/" className="shrink-0" aria-label="Genikode home" onClick={() => setIsOpen(false)}>
          <Image src="/logo-dark.png" alt="Genikode" width={640} height={119} priority sizes="150px" className="h-auto w-[128px] max-[369px]:w-[100px] md:w-[148px]" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="rounded-full px-4 py-2.5 text-[15px] font-medium text-body transition-colors hover:bg-mist hover:text-ink aria-[current=page]:text-brand"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Link href="/contact" onClick={() => setIsOpen(false)} className="btn btn-primary !min-h-11 !px-4 !py-2 text-[15px] max-[369px]:!px-3 max-[369px]:text-sm md:!px-5">
            Get a free quote
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-3 flex h-12 w-12 items-center justify-center rounded-full text-ink lg:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col overflow-y-auto border-t border-line bg-paper px-5 pb-8 pt-4 md:top-[72px] md:px-8 lg:hidden"
        >
          <ul>
            {links.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-14 items-center text-2xl font-semibold tracking-tight text-ink aria-[current=page]:text-brand"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-8 w-full">
            Book a free call
          </a>
        </div>
      )}
    </header>
  );
}
