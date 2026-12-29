"use client";

import { useState, type ReactNode } from "react";

export type SortItem = { slug: string; rating: number; card: ReactNode };

// Items arrive newest first; the cards themselves are rendered on the server.
export default function SortableGrid({ items }: { items: SortItem[] }) {
  const [byScore, setByScore] = useState(false);
  const shown = byScore ? [...items].sort((a, b) => b.rating - a.rating) : items;

  return (
    <>
      <div className="sort" role="group" aria-label="Sort reviews">
        <button type="button" aria-pressed={!byScore} onClick={() => setByScore(false)}>
          Newest
        </button>
        <button type="button" aria-pressed={byScore} onClick={() => setByScore(true)}>
          Highest score
        </button>
      </div>
      <div className="cards">
        {shown.map((item) => (
          <div className="cell" key={item.slug}>
            {item.card}
          </div>
        ))}
      </div>
    </>
  );
}
