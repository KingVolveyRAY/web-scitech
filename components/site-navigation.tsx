"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { navigationMenus } from "../lib/site-navigation";
import type { NavigationMenu } from "../lib/site-navigation";

type OpenMenu = { id: string; pinned: boolean };
type FollowLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => void;

function menuHref(href: string, atHome: boolean) {
  return !atHome && href.startsWith("#") ? `/${href}` : href;
}

function MenuGroups({ menu, atHome, follow }: { menu: NavigationMenu; atHome: boolean; follow: FollowLink }) {
  return (
    <div className="menu-groups">
      {menu.groups.map((group) => (
        <div className="menu-group" key={group.title}>
          <p className="menu-group-title">{group.title}</p>
          <ul>
            {group.links.map(({ label, description, href }) => (
              <li key={href}>
                <a className="menu-link" href={menuHref(href, atHome)} onClick={(event) => follow(event, href)}>
                  <span>{label}</span>
                  {description && <span className="menu-description">{description}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function SiteNavigation() {
  const path = usePathname();
  const atHome = path === "/";
  const atStories = path === "/cerita";
  const [openMenu, setOpenMenu] = useState<OpenMenu | null>(null);
  const desktop = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);
  const activeId = openMenu?.id;

  useEffect(() => {
    if (!activeId) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !desktop.current?.contains(event.target)) setOpenMenu(null);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (desktop.current?.contains(document.activeElement)) {
        document.getElementById(`top-nav-trigger-${activeId}`)?.focus();
      }
      setOpenMenu(null);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeId]);

  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (atHome && (href === "#program" || href.startsWith("#kelas-")) && window.location.hash === href) {
      window.dispatchEvent(new Event("scitech:reveal-class"));
    }
    setOpenMenu(null);
    if (mobile.current) mobile.current.open = false;
  }

  return (
    <>
      <nav
        className="desktop-nav"
        aria-label="Navigasi utama"
        ref={desktop}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
        }}
        onPointerLeave={() => {
          if (!desktop.current?.contains(document.activeElement)) {
            setOpenMenu((current) => current?.pinned ? current : null);
          }
        }}
      >
        {navigationMenus.map((menu) => {
          const isOpen = activeId === menu.id;
          const buttonId = `top-nav-trigger-${menu.id}`;
          const panelId = `top-nav-panel-${menu.id}`;

          return (
            <div className="menu-entry" key={menu.id}>
              <button
                className="menu-trigger"
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  setOpenMenu((current) => current?.id === menu.id || current?.pinned ? current : { id: menu.id, pinned: false });
                }}
                onClick={() => setOpenMenu((current) => current?.id === menu.id && current.pinned ? null : { id: menu.id, pinned: true })}
              >
                {menu.label}<ChevronDown size={15} aria-hidden="true" />
              </button>
              <div className="mega-panel" id={panelId} aria-labelledby={buttonId} hidden={!isOpen}>
                <div className="shell menu-panel-inner">
                  <MenuGroups menu={menu} atHome={atHome} follow={follow} />
                  <a className="menu-feature" href={menuHref(menu.feature.href, atHome)} onClick={(event) => follow(event, menu.feature.href)}>
                    <div className="menu-feature-image">
                      <Image src={menu.feature.image} alt="" fill sizes="(min-width: 1240px) 292px, 25vw" />
                    </div>
                    <div className="menu-feature-content">
                      <span>{menu.feature.label}</span>
                      <p>{menu.feature.description}</p>
                    </div>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
        <Link
          className="menu-trigger"
          href="/cerita"
          aria-current={atStories ? "page" : undefined}
          onPointerEnter={() => setOpenMenu((current) => current?.pinned ? current : null)}
          onClick={(event) => follow(event, "/cerita")}
        >
          Cerita SciTech
        </Link>
      </nav>

      <a href={menuHref("#pendaftaran", atHome)} className="button button-small header-cta">Daftar trial gratis <ArrowUpRight size={15} /></a>

      <details className="mobile-nav" ref={mobile} onKeyDown={(event) => {
        if (event.key === "Escape" && mobile.current?.open) {
          mobile.current.open = false;
          mobile.current.querySelector("summary")?.focus();
        }
      }}>
        <summary aria-label="Menu navigasi"><Menu size={23} /></summary>
        <nav aria-label="Navigasi seluler">
          {navigationMenus.map((menu) => (
            <details className="mobile-nav-group" name="mobile-menu-group" key={menu.id}>
              <summary>{menu.label}<ChevronDown size={16} aria-hidden="true" /></summary>
              <MenuGroups menu={menu} atHome={atHome} follow={follow} />
              <a className="mobile-feature-link" href={menuHref(menu.feature.href, atHome)} onClick={(event) => follow(event, menu.feature.href)}>
                {menu.feature.label}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </details>
          ))}
          <Link className="mobile-story-link" href="/cerita" aria-current={atStories ? "page" : undefined} onClick={(event) => follow(event, "/cerita")}>
            Cerita SciTech <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <a className="button button-primary" href={menuHref("#pendaftaran", atHome)} onClick={(event) => follow(event, "#pendaftaran")}>
            Daftar trial gratis <ArrowUpRight size={16} />
          </a>
        </nav>
      </details>
    </>
  );
}
