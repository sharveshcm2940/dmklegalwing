"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Group = { title: string; items: { href: string; label: string; badge?: number }[] };

export default function AdminNav({ groups }: { groups: Group[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  return (
    <>
      <button type="button" className="a-navtoggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? "Close menu" : "Menu"}
      </button>
      <nav className={`a-nav${open ? " is-open" : ""}`} aria-label="Administration">
        {groups.map((g) => (
          <div key={g.title} className="a-nav__group">
            <p className="a-nav__title">{g.title}</p>
            <ul>
              {g.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} aria-current={active(i.href) ? "page" : undefined}>
                    {i.label}
                    {!!i.badge && <span className="a-nav__badge">{i.badge}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}
