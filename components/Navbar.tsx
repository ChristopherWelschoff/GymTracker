"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Dumbbell, ChartNoAxesColumn } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: "Start", href: "/", icon: House },
  { label: "Training", href: "/training", icon: Dumbbell },
  { label: "Verlauf", href: "/verlauf", icon: ChartNoAxesColumn },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-t border-border">
      <ul className="flex justify-evenly p-4">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center gap-1 text-xs ${
                  isActive ? "text-accent" : "text-muted"
                }`}
              >
                <Icon />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
