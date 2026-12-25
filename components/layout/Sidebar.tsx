"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/homepage", label: "Homepage" },
  { href: "/dashboard/projects", label: "Projects" },
  { href: "/dashboard/properties", label: "Properties" },
  { href: "/dashboard/services", label: "Services" },
  { href: "/dashboard/about", label: "About" },
  { href: "/dashboard/contact", label: "Contact" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto px-4 py-3 lg:flex-col lg:overflow-visible lg:px-3 lg:py-6">
      {links.map((link) => {
        const isActive =
          link.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`whitespace-nowrap rounded-md px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
              isActive
                ? "bg-white/10 text-white"
                : "text-stone-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span className="relative">
              {link.label}
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[calc(100%+6px)] hidden h-0.5 w-full bg-[var(--accent)] lg:block"
                />
              ) : null}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
