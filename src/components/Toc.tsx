"use client";

import { useEffect, useState } from "react";

export default function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-15% 0px -70%" }
    );
    items.forEach(({ id }) => {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="In this article">
      <h2>In this article</h2>
      {items.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className={id === current ? "on" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
