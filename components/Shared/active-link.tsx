"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ActiveLink({ href, children, onClick }: {
  href: string; children: ReactNode; onClick?: () => void;
}) {
  const current = usePathname();
  const path = current.replace(/^\/en(?=\/|$)/, "") || "/";
  const active = path === href || path.startsWith(href + "/");
  return (
    <Link href={current === path ? href : "/en" + (href === "/" ? "" : href)}
      aria-current={active ? (path === href ? "page" : "location") : undefined}
      onClick={onClick} className="nav-ink">
      {children}
    </Link>
  );
}
