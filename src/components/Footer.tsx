import Link from "next/link";
import { CATEGORIES, TOPICS } from "@/lib/curation";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="brief">
          <div>
            <h2>
              The Nexoratech <em>Briefing.</em>
            </h2>
            <p>The week’s best reviews and buying advice, straight to your inbox. No spam, one email a week.</p>
          </div>
          <NewsletterForm />
        </div>
        <div className="cols">
          <div className="about">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Nexora Tech Lab" width={118} height={60} loading="lazy" />
            <p>Tech reviews, buying guides, and news.</p>
          </div>
          <div>
            <h3>Sections</h3>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Topics</h3>
            {TOPICS.map((t) => (
              <Link key={t.slug} href={`/topics/${t.slug}`}>
                {t.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>About</h3>
            <Link href="/about">About Nexoratech</Link>
            <Link href="/about#how-we-review">How we review</Link>
            <Link href="/about#contact">Contact</Link>
          </div>
        </div>
        <p className="legal">© {new Date().getFullYear()} Nexoratechlab.online. All rights reserved.</p>
      </div>
    </footer>
  );
}
