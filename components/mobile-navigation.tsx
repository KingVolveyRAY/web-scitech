"use client";

import { useRef } from "react";
import { ArrowUpRight, Menu } from "lucide-react";

export function MobileNavigation({ links }: { links: readonly { href: string; label: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details className="mobile-nav" ref={menu}>
      <summary aria-label="Menu navigasi"><Menu size={23} /></summary>
      <nav aria-label="Navigasi seluler">
        {links.map(({ href, label }) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a href="#pendaftaran" onClick={close}>Daftar trial gratis <ArrowUpRight size={16} /></a>
      </nav>
    </details>
  );
}
