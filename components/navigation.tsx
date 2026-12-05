"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { resources } from "./resources";

const links = [{ href: "/", title: "Overview" }, ...resources];

export function Navigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation" className="navlinks flex items-center whitespace-nowrap">
      {links.map(({ href, title }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{title}</Link>
      ))}
    </nav>
  );
}
