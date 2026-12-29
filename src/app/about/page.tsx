import type { Metadata } from "next";
import { EMAIL } from "@/lib/curation";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="wrap plain">
      <h1>
        About <em>Nexoratech.</em>
      </h1>
      <p className="lead">
        Nexoratech is an independent technology publication covering laptops, phones, and audio gear. We write buying
        guides and reviews based on hands-on testing and publicly available specifications, and we always link to our
        sources.
      </p>
      <div className="cols2">
        <h2 id="how-we-review">How we review</h2>
        <div>
          <p>
            Every review lists explicit pros, cons, and a Nexoratech Score out of 10. Our best-of guides are updated as
            new products launch and pricing changes.
          </p>
        </div>
        <h2 id="contact">Contact</h2>
        <div>
          <p>
            We welcome tips, corrections, and story ideas from readers, manufacturers, and fellow journalists alike. If
            you’ve spotted an error in one of our reviews, have an embargoed product to brief us on, or think we’ve
            missed a laptop, phone, or pair of headphones worth testing, we want to hear about it.
          </p>
          <p>
            For press inquiries, review units, advertising, and partnership proposals, please include as much detail as
            possible — product specs, timelines, and any relevant links — so our editorial team can get back to you
            quickly. We read every message and typically respond within two to three business days.
          </p>
          <p>
            <a className="btn" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
