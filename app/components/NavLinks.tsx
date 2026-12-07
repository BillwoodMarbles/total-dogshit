"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/episodes", label: "Episodes" },
];

export function NavLinks() {
  const path = usePathname();
  return (
    <ul className="flex items-center justify-center gap-8 md:justify-start">
      {LINKS.map(({ href, label }) => {
        const active = href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`block border-b-4 py-2 font-anchor text-xl font-bold uppercase tracking-wide md:text-2xl ${
                active ? "border-yellow text-yellow" : "border-transparent text-white hover:border-white/60"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
