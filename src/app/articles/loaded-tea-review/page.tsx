import type { Metadata } from "next";
import { Fragment } from "react";
import { getArticleBySlug } from "@/data/articles";
import { KeepReading, Sources } from "@/components/ArticleFooter";
import ArticleHeader from "@/components/ArticleHeader";
import RatingBadge from "@/components/RatingBadge";
import { sizedSrc } from "@/lib/curation";

const SLUG = "loaded-tea-review";
const CTA_URL = "https://www.theloadedteashop.com/PROFOLIMP58749";

// Appends UTM tracking params to the affiliate link so outbound clicks show up
// in GA4 (Engagement > Events > click, filtered by link_url) broken down by
// which CTA on the page was clicked.
function ctaUrl(content: string) {
  const params = new URLSearchParams({
    utm_source: "nexoratechlab",
    utm_medium: "affiliate",
    utm_campaign: "loaded-tea-review",
    utm_content: content,
  });
  return `${CTA_URL}?${params.toString()}`;
}

export function generateMetadata(): Metadata {
  const article = getArticleBySlug(SLUG)!;
  const image = article.images?.[0]?.src;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${SLUG}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/articles/${SLUG}`,
      publishedTime: article.date,
      authors: [article.author],
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

type Reason = {
  n: string;
  tag: string;
  side: "left" | "right";
  photo: { src: string; alt: string };
  title: string;
  body: string[];
  highlightLabel: string;
  highlight: string;
};

const REASONS: Reason[] = [
  {
    n: "01",
    tag: "The Real Problem",
    side: "left",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/drink1.png",
      alt: "The Loaded Tea Shop energy drink packet mixed into a glass",
    },
    title: "The “Energy Crash” Usually Isn’t From Caffeine — It’s From Sugar",
    body: [
      "Most loaded teas and energy drinks lean on flavored syrups to make them taste good. That's where the 2 p.m. crash actually comes from: a fast sugar spike followed by an even faster drop, which feels a lot like “the caffeine wearing off” even though caffeine had very little to do with it.",
      "The Loaded Tea Shop's packets skip the sugar entirely. Each one is built around 200mg of green tea caffeine plus a B-vitamin complex with K2 and D3 — the kind of steady-release combination that supports energy rather than spiking it.",
      "The first time I noticed the difference was on a Wednesday afternoon when 3 p.m. came and went and I hadn't reached for a second drink out of habit. That's when I started paying attention.",
    ],
    highlightLabel: "What's in it:",
    highlight:
      "0g sugar, 0g carbs, 200mg green tea caffeine per packet — the lift, without the follow-up crash.",
  },
  {
    n: "02",
    tag: "What I Tried First",
    side: "right",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/drink4.png",
      alt: "The Loaded Tea Shop loaded tea served in a cup at home",
    },
    title: "I Tried Energy Drinks, Coffee, and the $9 Tea Bar Cup. None Of Them Stuck.",
    body: [
      "Canned energy drinks gave me the jitters and left an aftertaste I never got used to. Coffee after 1 p.m. meant I'd be staring at the ceiling at midnight. And the nutrition club loaded tea, while genuinely delicious, meant a drive, a wait in line, and store hours that didn't always match mine.",
      "What made the at-home version different wasn't just convenience — it's made in a facility in Mississippi and third-party tested, the same quality bar you'd expect from a walk-up counter, minus the walk-up.",
      "I still remember doing the math in my head the first week: no drive, no line, no “sorry, we're closed” sign. Just a packet and a cup of water at my own counter.",
    ],
    highlightLabel: "Cost of a habit:",
    highlight:
      "A tea bar loaded tea runs about $8–$9 plus drive time. A packet at home works out to roughly $2 a serving, ready in under a minute.",
  },
  {
    n: "03",
    tag: "Social Proof",
    side: "left",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/Mermaid_Hero.png",
      alt: "Mermaid flavor loaded tea from The Loaded Tea Shop's best-selling lineup",
    },
    title: "Over 340 Reviews In, And The Average Still Sits At 4.6 Stars",
    body: [
      "I don't usually trust a product until I've scrolled past the first screen of five-star reviews looking for the complaints. On The Loaded Tea Shop's best-selling flavors, I had to scroll a while — the pattern that kept showing up wasn't “it's fine,” it was “I've reordered twice already.”",
      "That kind of repeat-purchase language is hard to fake at scale. It's one thing for a product to get a good first review; it's another for hundreds of people to come back and buy it again.",
      "Reading through them is actually what convinced me to try more than one flavor instead of sticking with the first one I liked.",
    ],
    highlightLabel: "By the numbers:",
    highlight:
      "4.6 out of 5 stars across 340+ verified reviews on their most popular flavor alone.",
  },
  {
    n: "04",
    tag: "Ease",
    side: "right",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/purple_drink.png",
      alt: "Loaded tea packet mixed with water, no blender or shaker needed",
    },
    title: "No Blender, No Shaker Bottle, No Clean-Up",
    body: [
      "I already own too many kitchen gadgets I don't use. The last thing I wanted was another routine that required a blender or a shaker ball rattling around in my bag.",
      "Each packet just stirs into water. No clumping, no gritty texture at the bottom of the cup — something I genuinely expected to be a problem and wasn't.",
      "Because one packet makes two 16oz servings, I usually mix half in the morning and save the rest for early afternoon, which fits my day better than a single big serving ever did.",
    ],
    highlightLabel: "Routine fit:",
    highlight: "1 packet = TWO 16oz servings — stir, sip, done in under a minute.",
  },
  {
    n: "05",
    tag: "Clean Ingredients",
    side: "left",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/tlts_grup_st_-_Copy.png",
      alt: "Assorted The Loaded Tea Shop flavor packets and mixed drinks",
    },
    title: "Zero Sugar. Zero Carbs. No Artificial Flavors Or Colors.",
    body: [
      "A lot of bottled energy drinks and tea bar syrups lean on artificial dyes and flavoring to hit that bright, candy-like taste. It works, but it's not something I want to be drinking daily.",
      "Every flavor across the lineup — from Strawberry Lemonade to Bahama Mama — is built to be zero sugar and zero carbs, without falling back on artificial colors to make up for it.",
      "It's the kind of thing you don't notice until you go looking for it on the label, and then you can't unsee how few products in this category actually pull it off.",
    ],
    highlightLabel: "Every flavor:",
    highlight:
      "0g sugar, 0g carbs, no artificial flavors or colors — on the label, not just in the marketing.",
  },
  {
    n: "06",
    tag: "Variety",
    side: "right",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/TLTSbundles8.28_2.png",
      alt: "The Loaded Tea Shop flavor bundles showing a rotation of packets",
    },
    title: "Thirty Flavors Means You're Never Stuck In A Rut",
    body: [
      "Part of what kept me driving to the tea bar was the ritual of picking a flavor off the board. I didn't expect an at-home powder to replicate that, but with thirty options — Strawberry Lemonade, Bahama Mama, Fruit Ribbon, Rocket Pop, and dozens more — rotating flavors became part of the fun again.",
      "If you genuinely can't decide, there's a 20-flavor mystery box built specifically for that, which is how I ended up trying flavors I never would have picked on my own.",
      "My current rotation lands on three favorites, but it took trying close to a dozen to get there — and that's part of what makes it feel less like a supplement and more like an actual treat.",
    ],
    highlightLabel: "Variety:",
    highlight:
      "30 flavors available, plus a 20-flavor mystery box for anyone who can't pick just one.",
  },
  {
    n: "07",
    tag: "More Than Caffeine",
    side: "left",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/HawaiianTropics_Hero.png",
      alt: "Hawaiian Tropics flavor loaded tea packed with collagen, protein, and B-vitamins",
    },
    title: "It's Not Just Caffeine — It's Collagen, Protein, and Vitamins",
    body: [
      "A canned energy drink is, functionally, caffeine and flavoring. That's fine, but it's also all you get for your money.",
      "Each packet also carries 5g of collagen and protein along with a B-vitamin complex that includes K2 and D3 — the kind of ingredient list you'd expect from a wellness shake, layered into the same packet as your afternoon pick-me-up.",
      "I wasn't looking for a collagen supplement when I started. It's turned into one of the main reasons I've kept a box in my pantry ever since.",
    ],
    highlightLabel: "Per packet:",
    highlight:
      "5g collagen + protein and a full B-vitamin complex with K2 and D3, alongside 200mg green tea caffeine.",
  },
  {
    n: "08",
    tag: "Quality Standards",
    side: "right",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/CandyCrush_Hero.png",
      alt: "Candy Crush flavor loaded tea, third-party tested and made in Mississippi",
    },
    title: "Made In Mississippi. Third-Party Tested. No Guesswork.",
    body: [
      "Powders and supplements are an easy category to be skeptical of, because quality control varies wildly brand to brand — and you usually can't tell the difference just by looking at the packet.",
      "The Loaded Tea Shop manufactures in a Mississippi facility and has every batch third-party tested, on top of being free of gluten and GMOs across the lineup.",
      "That's the kind of detail I go looking for before I recommend anything to a friend, and it's the reason I felt comfortable letting my family try it too.",
    ],
    highlightLabel: "Standards:",
    highlight:
      "Manufactured in Mississippi, third-party tested, gluten-free and non-GMO across every flavor.",
  },
  {
    n: "09",
    tag: "The Math",
    side: "left",
    photo: {
      src: "https://www.theloadedteashop.com/cdn/shop/files/SassySissy_Hero.png",
      alt: "Sassy Sissy flavor loaded tea, roughly $2 a serving made at home",
    },
    title: "The Math Stopped Making Sense At $9 A Cup",
    body: [
      "Three or four tea bar visits a week at around $9 each adds up to well over $100 a month — and that's before counting gas or the ten minutes each way.",
      "Packets are currently $4 each (down from $8) with free shipping on orders over $20, and since one packet makes two servings, that's roughly $2 per cup at home.",
      "I didn't switch to save money — I switched for the convenience — but the savings are the reason it's stayed part of my routine for months instead of fading out like most habits do.",
    ],
    highlightLabel: "Do the math:",
    highlight:
      "$4 per packet (50% off $8), two servings each, free shipping over $20 — a fraction of a single tea bar visit.",
  },
  {
    n: "10",
    tag: "Low-Risk Trial",
    side: "right",
    photo: {
      src: "https://cdn.shopify.com/s/files/1/0592/3661/4237/files/slhero-3.png",
      alt: "The Loaded Tea Shop Strawberry Lemonade loaded tea",
    },
    title: "If You Don't Love Your First Flavor, They Make It Right",
    body: [
      "My biggest hesitation before ordering was picking the “wrong” flavor and being stuck with a whole box of something I wouldn't finish — a real risk when you're choosing from thirty options sight unseen.",
      "The Loaded Tea Shop backs orders with what they call their Loaded Tea Promise: if a flavor isn't for you, their team works with you to make it right, rather than leaving you to write it off.",
      "That's ultimately what got me to place the first order instead of continuing to think about it — the downside was small enough that trying it was the obvious move.",
    ],
    highlightLabel: "Low risk:",
    highlight:
      "Backed by the Loaded Tea Promise — if a flavor misses, their team helps make it right.",
  },
];

const TESTIMONIALS = [
  {
    initials: "JR",
    name: "Jenna R.",
    meta: "Mother of three · Verified buyer",
    body: "Between school runs and errands, I was stopping at the nutrition club almost every day and spending way more than I wanted to admit. A friend sent me a link to The Loaded Tea Shop and I figured I'd try one box before writing it off. Strawberry Lemonade was gone within a week, and my teenager — who I'd been trying to steer away from energy drinks — actually asks for it by name now.",
    result: "“We're not doing daily tea bar runs anymore, and everyone in the house is happier about it.”",
  },
  {
    initials: "DK",
    name: "Daniel K.",
    meta: "Remote worker · Verified buyer",
    body: "I have a sensitive stomach and most energy drinks leave me regretting it an hour later. The zero sugar, zero carbs label is what got me to try it, but the fact that it didn't upset my stomach at all is what made me reorder. I've gone through three boxes since my first order.",
    result: "“Reordered three times in two months — that's basically a personal record for me.”",
  },
  {
    initials: "AT",
    name: "Alicia T.",
    meta: "Early-morning gym-goer · Verified buyer",
    body: "I wanted something before my 6 a.m. workouts that wasn't just caffeine and sugar. The collagen and protein per packet is what sold me, and it's become part of my pre-gym routine — mix it, drink half in the car, save the rest for after.",
    result: "“One packet before every workout, and I'm not crashing by noon anymore.”",
  },
];

const FEATURES = [
  { icon: "⚡", title: "200mg Green Tea Caffeine", desc: "A steady lift without the jitters of energy drinks." },
  { icon: "🚫", title: "0g Sugar & 0g Carbs", desc: "Every flavor, no exceptions." },
  { icon: "💪", title: "5g Collagen + Protein", desc: "More than just a caffeine hit." },
  { icon: "🌿", title: "B-Complex + K2 & D3", desc: "A fuller nutrient profile than a typical energy drink." },
  { icon: "🍹", title: "30 Flavors", desc: "Plus a 20-flavor mystery box." },
  { icon: "🏭", title: "Made In Mississippi", desc: "Third-party tested, gluten-free, non-GMO." },
];

export default function LoadedTeaReviewPage() {
  const article = getArticleBySlug(SLUG);
  if (!article) return null;

  return (
    <>
      <article>
        <ArticleHeader article={article} />
        <div className="wrap art solo">
          <div className="body">
            {article.rating !== undefined && <RatingBadge rating={article.rating} />}
            <div className="lta">
        <div className="lta-hero">
          <p className="lta-intro-text">
            For almost a year, my &ldquo;treat myself&rdquo; ritual was the same: drive fifteen
            minutes to the nutrition club near my office, wait in a line of cars, and hand over
            nine dollars for a loaded tea in a cup the size of my forearm. I told myself it was
            worth it — the energy, the flavor, the little afternoon reset. What I didn&rsquo;t add
            up was how much it was actually costing me, in both money and time, three or four
            times a week.
          </p>
          <p className="lta-intro-text">
            Then a coworker mentioned, almost in passing, that she&rsquo;d stopped going entirely.
            She&rsquo;d found <strong>The Loaded Tea Shop</strong>, an online shop that sells the
            same style of flavored, vitamin-and-caffeine loaded tea as a simple powder packet you
            mix with water at home. I was skeptical — a powder tasting anything like the real
            thing seemed like a stretch — but I ordered a sampler anyway, mostly to prove myself
            right.
          </p>
          <p className="lta-intro-text">
            I didn&rsquo;t prove myself right. Six weeks and eleven flavors later, I hadn&rsquo;t
            been back to the tea bar once, and I&rsquo;d stopped buying the canned energy drinks I
            used to keep in my desk drawer, too.
          </p>
          <p className="lta-intro-text">
            I&rsquo;m writing this because three different friends have now asked me what
            I&rsquo;m drinking out of my &ldquo;weird water bottle&rdquo; at work, and I&rsquo;m
            tired of explaining it one text message at a time. So here&rsquo;s the full,
            unglamorous list of why I switched — and why it stuck.
          </p>

          <div className="lta-note-box">
            <strong>Note:</strong> I was genuinely doubtful that a shelf-stable powder could
            replace a made-to-order loaded tea. It did — and for reasons that had almost nothing
            to do with flavor. Here&rsquo;s what actually changed my mind.
          </div>
        </div>

        {REASONS.slice(0, 3).map((r) => (
          <Fragment key={r.n}>
            <div className="lta-rainbow-bar" />
            <ReasonBlock reason={r} />
          </Fragment>
        ))}

        <div className="lta-cta-box">
          <div className="lta-cta-headline">Ready To Try It For Yourself?</div>
          <a
            className="lta-cta-btn"
            href={ctaUrl("mid_page_cta")}
            target="_blank"
            rel="noopener sponsored"
          >
            Try The Loaded Tea Shop — 50% Off Today →
          </a>
          <div className="lta-cta-sub">
            ⏰ Limited-time pricing · Free shipping over $20 · Ships fast
          </div>
        </div>

        {REASONS.slice(3).map((r) => (
          <Fragment key={r.n}>
            <div className="lta-rainbow-bar" />
            <ReasonBlock reason={r} />
          </Fragment>
        ))}

        <div className="lta-rainbow-bar" />

        <h2 className="lta-section-heading">What Other Home-Brewers Are Saying</h2>
        {TESTIMONIALS.map((t) => (
          <div className="lta-testimonial" key={t.initials}>
            <div className="lta-t-top">
              <div className="lta-t-avatar">{t.initials}</div>
              <div>
                <div className="lta-t-name">{t.name}</div>
                <div className="lta-t-meta">{t.meta}</div>
                <div className="lta-t-stars">★★★★★</div>
              </div>
            </div>
            <div className="lta-t-body">{t.body}</div>
            <div className="lta-t-result">{t.result}</div>
          </div>
        ))}

        <div className="lta-product-dark">
          <div className="lta-product-dark-title">What&rsquo;s Actually In Every Packet</div>
          <div className="lta-feature-grid">
            {FEATURES.map((f) => (
              <div className="lta-feature-item" key={f.title}>
                <div className="lta-feature-icon">{f.icon}</div>
                <div>
                  <div className="lta-feature-text-title">{f.title}</div>
                  <div className="lta-feature-text-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="lta-section-heading">Tea Bar Runs vs. Making It At Home</h2>
        <div className="lta-two-paths">
          <div className="lta-path lta-path-bad">
            <div className="lta-path-title">✗ The Tea Bar Habit</div>
            <ul className="lta-path-list">
              <li><span className="lta-cross">✗</span> $8–$9 per cup, several times a week</li>
              <li><span className="lta-cross">✗</span> 15–20 minute round trip, every time</li>
              <li><span className="lta-cross">✗</span> Closed exactly when you need it most</li>
              <li><span className="lta-cross">✗</span> Sugar-syrup base, crash by mid-afternoon</li>
              <li><span className="lta-cross">✗</span> Same two or three flavors on the board</li>
            </ul>
          </div>
          <div className="lta-path lta-path-good">
            <div className="lta-path-title">✓ Making It At Home</div>
            <ul className="lta-path-list">
              <li><span className="lta-check">✓</span> About $2 per serving, $4 per packet on sale</li>
              <li><span className="lta-check">✓</span> Ready at your own counter in under a minute</li>
              <li><span className="lta-check">✓</span> Available any time, day or night</li>
              <li><span className="lta-check">✓</span> Zero sugar, zero carbs, steady energy</li>
              <li><span className="lta-check">✓</span> 30 flavors to rotate through whenever you want</li>
            </ul>
          </div>
        </div>

        <div className="lta-promo-box">
          <div className="lta-promo-flavor">The Loaded Tea Shop · Best-Selling Flavors</div>
          <div className="lta-promo-price-row">
            <div className="lta-promo-old">$8.00</div>
            <div className="lta-promo-new">$4.00</div>
          </div>
          <div className="lta-promo-save">SAVE 50% TODAY</div>
          <br />
          <a className="lta-cta-btn" href={ctaUrl("promo_box_cta")} target="_blank" rel="noopener sponsored">
            Get My Loaded Tea — 50% Off Today →
          </a>
          <div className="lta-cta-sub" style={{ color: "var(--lta-muted)", marginTop: 12 }}>
            Free shipping on orders over $20 · Ships fast
          </div>
        </div>

        <div className="lta-guarantee-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="lta-guarantee-badge"
            src="https://www.theloadedteashop.com/cdn/shop/files/money_back_teashop.png"
            alt="The Loaded Tea Shop money-back guarantee badge"
            loading="lazy"
          />
          <div className="lta-guarantee-title">The Loaded Tea Promise</div>
          <div className="lta-guarantee-text">
            If a flavor isn&rsquo;t the right fit for you, The Loaded Tea Shop&rsquo;s team will
            work with you to make it right. It&rsquo;s the same low-risk trial that got me to
            place my first order instead of thinking about it for another month.
          </div>
        </div>

        <div className="lta-final-cta">
          <h2>Stop Driving Across Town For Your Loaded Tea Fix.</h2>
          <a className="lta-cta-btn" href={ctaUrl("final_cta")} target="_blank" rel="noopener sponsored">
            Get The Loaded Tea Shop — 50% Off Today →
          </a>
          <div className="lta-cta-sub">
            ⏰ Limited-time pricing · Free shipping over $20 · Ships fast
          </div>
        </div>

        <div className="lta-disclosure">
          This is an independent advertorial and contains affiliate links, including links to
          theloadedteashop.com. If you make a purchase through a link on this page, Nexoratech
          may earn a commission at no additional cost to you. Product descriptions, ingredient
          claims, and pricing reflect information published by the manufacturer at the time of
          writing and are subject to change — please confirm current details on the official
          site before purchasing. These statements have not been evaluated by the FDA. This
          product is not intended to diagnose, treat, cure, or prevent any disease. Individual
          results and experiences may vary.
        </div>

            </div>
            <Sources article={article} />
          </div>
        </div>
      </article>
      <KeepReading article={article} />
    </>
  );
}

function ReasonBlock({ reason }: { reason: Reason }) {
  const imgBlock = (
    <div className="lta-reason-img lta-has-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={sizedSrc(reason.photo.src, 900)} alt={reason.photo.alt} loading="lazy" />
    </div>
  );

  const textBlock = (
    <div className="lta-reason-text">
      <div className="lta-reason-title">{reason.title}</div>
      <div className="lta-reason-body-text">
        {reason.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="lta-highlight-box">
        <strong>{reason.highlightLabel}</strong> {reason.highlight}
      </div>
    </div>
  );

  const isThree = reason.n === "03";

  return (
    <div className="lta-reason-section">
      <div className="lta-reason-number-label">
        Reason {reason.n} · {reason.tag}
      </div>
      <div className={`lta-reason-grid ${reason.side === "left" ? "lta-img-left" : "lta-img-right"}`}>
        {reason.side === "left" ? (
          <>
            {imgBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {imgBlock}
          </>
        )}
      </div>
      {isThree && (
        <div className="lta-stats-row">
          <div className="lta-stat-card">
            <div className="lta-stat-num">4.6★</div>
            <div className="lta-stat-label">Average rating across 340+ verified reviews</div>
          </div>
          <div className="lta-stat-card">
            <div className="lta-stat-num">30</div>
            <div className="lta-stat-label">Flavors to choose from, no two visits identical</div>
          </div>
          <div className="lta-stat-card">
            <div className="lta-stat-num">2×</div>
            <div className="lta-stat-label">16oz servings from a single packet</div>
          </div>
        </div>
      )}
    </div>
  );
}
