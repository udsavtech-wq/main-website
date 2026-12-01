"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav } from "@/content/navigation";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  // Storing the path where the menu was opened closes it automatically after navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const [servicesAt, setServicesAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const servicesOpen = servicesAt === pathname;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => {
    setOpenAt(null);
    setServicesAt(null);
  };
  const linkClass = (active: boolean) =>
    `block py-3 text-[0.95rem] font-medium xl:border-b-2 xl:py-7 ${
      active ? "text-royal xl:border-royal" : "text-ink hover:text-royal xl:border-transparent"
    }`;

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="shell flex min-h-20 items-center justify-between gap-6">
        <Logo />
        <button
          type="button"
          className="rounded-sm border border-line px-4 py-2 text-sm font-semibold text-ink xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setOpenAt(menuOpen ? null : pathname)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="main-menu"
          aria-label="Main"
          className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-line bg-white px-5 py-4 xl:static xl:flex xl:max-h-none xl:items-center xl:gap-8 xl:overflow-visible xl:border-0 xl:p-0`}
        >
          <ul className="xl:flex xl:items-center xl:gap-7">
            {mainNav.map((item) =>
              "children" in item ? (
                <li
                  key={item.label}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setServicesAt(null);
                  }}
                >
                  <button
                    type="button"
                    className={`${linkClass(item.children.some((child) => isActive(child.href)))} flex w-full cursor-pointer items-center gap-1.5`}
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesAt(servicesOpen ? null : pathname)}
                  >
                    {item.label}
                    <svg viewBox="0 0 12 8" className={`h-2 w-3 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true">
                      <path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </button>
                  <ul
                    className={`${servicesOpen ? "block" : "hidden"} border-l border-line pl-4 xl:absolute xl:top-full xl:left-0 xl:w-72 xl:border xl:border-t-2 xl:border-t-royal xl:bg-white xl:p-2 xl:shadow-lg`}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} onClick={close} className="block rounded-sm px-3 py-3 text-sm font-medium text-ink hover:bg-mist hover:text-royal">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} className={linkClass(isActive(item.href))} aria-current={pathname === item.href ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link href="/request-consultation" onClick={close} className="btn btn-primary mt-3 w-full xl:mt-0 xl:w-auto xl:px-5">
            Request a Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
