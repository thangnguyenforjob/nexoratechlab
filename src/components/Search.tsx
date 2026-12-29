"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SearchEntry } from "@/app/search.json/route";
import Icon from "./Icons";

const OPEN_EVENT = "nexora:search";

export function openSearch(text = "") {
  window.dispatchEvent(new CustomEvent<string>(OPEN_EVENT, { detail: text }));
}

export function SearchButton({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openSearch()}>
      {children}
    </button>
  );
}

export function HeroSearch() {
  return (
    <form
      className="find"
      action="/reviews"
      onSubmit={(e) => {
        e.preventDefault();
        openSearch(String(new FormData(e.currentTarget).get("q") ?? ""));
      }}
    >
      <label htmlFor="find">Already have something in mind? See if we’ve covered it.</label>
      <span className="pill">
        <input id="find" name="q" type="search" placeholder="Product or brand" autoComplete="off" />
        <button className="btn">Search</button>
      </span>
    </form>
  );
}

function match(index: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const rank = (a: SearchEntry) => words.filter((w) => a.title.toLowerCase().includes(w)).length;
  return index
    .filter((a) => words.every((w) => `${a.title} ${a.text}`.toLowerCase().includes(w)))
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, 6);
}

export default function SearchDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const open = (e: Event) => {
      setQuery((e as CustomEvent<string>).detail);
      if (!dialog.current?.open) dialog.current?.showModal();
      setFailed(false);
      fetch("/search.json")
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then(setIndex)
        .catch(() => setFailed(true));
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const close = () => dialog.current?.close();
  const hits = index ? match(index, query) : [];

  return (
    <dialog
      ref={dialog}
      className="search"
      aria-label="Search"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <form
        className="pill"
        onSubmit={(e) => {
          e.preventDefault();
          if (!hits[0]) return;
          close();
          router.push(hits[0].href);
        }}
      >
        <label className="sr" htmlFor="q">
          Search reviews, guides and news
        </label>
        <input
          id="q"
          type="search"
          autoFocus
          autoComplete="off"
          placeholder="Try “foldable” or “Dyson”"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.preventDefault();
            close();
          }}
        />
        <button type="button" className="round" aria-label="Close search" onClick={close}>
          <Icon name="close" />
        </button>
      </form>
      <div className="results" aria-live="polite">
        {failed && !index && <p>Search didn’t load. Check your connection and try again.</p>}
        {index && hits.length === 0 && (
          <p>Nothing on “{query.trim()}” yet. Try a brand name or a broader term.</p>
        )}
        {hits.map((hit) => (
          <Link key={hit.href} href={hit.href} onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {hit.image ? <img src={hit.image} alt="" loading="lazy" /> : <span />}
            <span>
              <b>{hit.title}</b>
              <small>{hit.date}</small>
            </span>
            <strong>{hit.score}</strong>
          </Link>
        ))}
      </div>
    </dialog>
  );
}
