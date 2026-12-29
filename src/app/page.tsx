import Link from "next/link";
import { getAllArticles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import ArticleImage from "@/components/ArticleImage";
import { HeroSearch } from "@/components/Search";
import { EMAIL, HOME, TOPICS, getCover, getInlineImages, getTopRated, pick } from "@/lib/curation";

export default function Home() {
  const all = getAllArticles();
  const hero = pick([HOME.hero])[0] ?? all[0];
  const features = pick(HOME.features);
  const guide = pick([HOME.guide])[0];
  const banner = pick([HOME.banner])[0] ?? all[0];
  const shown = [hero, ...features].map((a) => a.slug);
  const latest = all.filter((a) => !shown.includes(a.slug)).slice(0, 6);
  const news = all.filter((a) => a.category === "News").slice(0, 3);
  const picks = (guide?.content ?? []).flatMap((s) => {
    const m = s.heading?.match(/^(Best [^:]+):\s*(.+)$/);
    return m ? [{ label: m[1], product: m[2] }] : [];
  });

  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>
            Know what’s <em>worth it</em> before you buy.
          </h1>
          <p className="lead">
            Reviews, buying guides and news on laptops, phones, audio, AI software and the gear you use every day.
            Scored out of 10, with sources linked.
          </p>
          <p className="acts">
            <Link className="btn" href="/reviews">
              Read the reviews
            </Link>
            <Link className="btn line" href="/best-picks">
              See best picks
            </Link>
          </p>
          <HeroSearch />
        </div>
        <Link className="shot" href={`/articles/${hero.slug}`}>
          <ArticleImage article={hero} priority width={1600} />
          <span className="chip">
            {hero.rating !== undefined && <b>{hero.rating.toFixed(1)}</b>}
            {hero.title.split(":")[0]}
          </span>
        </Link>
      </section>

      <section className="brands">
        <div className="wrap">
          <h2>Brands we’ve covered</h2>
          <ul>
            {HOME.brands.map(([name, slug]) => (
              <li key={name}>
                <Link href={`/articles/${slug}`}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="big">
          Good gear. <em>Honest verdicts.</em>
        </h2>
        <div className="tall">
          {features.map((a) => (
            <ArticleCard key={a.slug} article={a} showMeta={false} />
          ))}
        </div>
      </section>

      <section className="wrap sec flush">
        <h2 className="big">
          Browse reviews <em>by topic.</em>
        </h2>
        <div className="topics">
          {TOPICS.map((t) => {
            const inTopic = all.filter((a) => a.topic === t.name);
            const source = pick([t.cover])[0] ?? inTopic[0];
            const image =
              source && (t.photo !== undefined ? getInlineImages(source)[t.photo] : undefined) ;
            const src = image?.src ?? (source && getCover(source)?.src);
            return (
              <Link key={t.slug} href={`/topics/${t.slug}`}>
                <span className="pic">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {src && <img src={src} alt="" style={{ objectPosition: t.position }} loading="lazy" decoding="async" />}
                </span>
                <span className="row">
                  <b>{t.name}</b>
                  <i>{inTopic.length}</i>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap sec flush">
        <div className="split-head">
          <h2 className="big">
            Just <em>published.</em>
          </h2>
          <Link className="more" href="/reviews">
            All reviews
          </Link>
        </div>
        <div className="cards">
          {latest.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <h2 className="big">
            The highest scores <em>we’ve given.</em>
          </h2>
          <div className="tops">
            {getTopRated().map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`}>
                <span className="num">{a.rating!.toFixed(1)}</span>
                <h3>{a.title.split(":")[0].replace(/ Review$/, "")}</h3>
                <p>{a.pros![0]}.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {guide && (
        <section className="wrap sec duo">
          <Link className="pic" href={`/articles/${guide.slug}`} tabIndex={-1} aria-hidden="true">
            <ArticleImage article={guide} decorative />
          </Link>
          <div>
            <h2 className="big">
              Buying a laptop? <em>Start here.</em>
            </h2>
            <p className="lead">{guide.excerpt}</p>
            <dl className="picks">
              {picks.slice(0, 5).map((p) => (
                <div key={p.label}>
                  <dt>{p.label}</dt>
                  <dd>{p.product}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href={`/articles/${guide.slug}`}>
              See all {picks.length} picks
            </Link>
          </div>
        </section>
      )}

      <section className="blush">
        <div className="wrap">
          <div className="split-head">
            <h2 className="big">
              Tech news, <em>minus the hype.</em>
            </h2>
            <Link className="more" href="/news">
              All news
            </Link>
          </div>
          <div className="cards">
            {news.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="banner">
          <ArticleImage article={banner} decorative width={1600} />
          <div>
            <h2 className="big">
              Made something <em>we should look at?</em>
            </h2>
            <p>
              Tell us about it, or send a correction if we got something wrong. We typically reply within two to three
              business days.
            </p>
            <p className="acts">
              <a className="btn white" href={`mailto:${EMAIL}`}>
                Email the editors
              </a>
              <Link className="btn ghost" href="/about#how-we-review">
                How we review
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
