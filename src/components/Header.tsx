"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icons";
import SearchDialog, { openSearch } from "./Search";

type Item = { slug: string; name: string };

export default function Header({ categories, topics }: { categories: Item[]; topics: Item[] }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    setMenu(false);
    setDrop(false);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDrop(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrop(false);
      setMenu(false);
    };
    const wide = window.matchMedia("(min-width: 1081px)");
    const onWide = () => setMenu(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const link = (href: string, label: string) => (
    <Link key={href} href={href} onClick={closeAll} aria-current={path === href ? "page" : undefined}>
      {label}
    </Link>
  );

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <div className="wrap bar">
          <Link className="logo" href="/" onClick={closeAll}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Nexora Tech Lab, home" width={118} height={60} />
          </Link>
          <nav className={menu ? "links open" : "links"} id="menu" aria-label="Main">
            {categories.map((c) => link(`/${c.slug}`, c.name))}
            <div className="drop" ref={dropRef}>
              <button type="button" aria-expanded={drop} aria-controls="topics" onClick={() => setDrop(!drop)}>
                Topics
                <Icon name="chevron" />
              </button>
              <div className="panel" id="topics">
                {topics.map((t) => link(`/topics/${t.slug}`, t.name))}
              </div>
            </div>
            {link("/about", "About")}
          </nav>
          <div className="tools">
            <button
              type="button"
              className="round"
              aria-label="Search"
              onClick={() => {
                closeAll();
                openSearch();
              }}
            >
              <Icon name="search" />
            </button>
            <Link className="btn small" href="/best-picks">
              Buying guides
            </Link>
            <button
              type="button"
              className="round burger"
              aria-label="Menu"
              aria-expanded={menu}
              aria-controls="menu"
              onClick={() => setMenu(!menu)}
            >
              <Icon name={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <SearchDialog />
    </>
  );
}
