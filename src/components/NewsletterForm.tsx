import { EMAIL } from "@/lib/curation";

// Paste the form URL from Mailchimp, Beehiiv, Formspree… to collect sign-ups on the page.
// While it is empty, readers subscribe by sending an email instead.
const FORM_ACTION = "";

export default function NewsletterForm() {
  if (!FORM_ACTION) {
    return (
      <a className="btn" href={`mailto:${EMAIL}?subject=Subscribe%20me%20to%20the%20Nexoratech%20Briefing`}>
        Subscribe by email
      </a>
    );
  }
  return (
    <form className="pill" action={FORM_ACTION} method="post">
      <label className="sr" htmlFor="newsletter">
        Email address
      </label>
      <input id="newsletter" type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
      <button className="btn">Subscribe</button>
    </form>
  );
}
