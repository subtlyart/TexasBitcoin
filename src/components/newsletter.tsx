import { Mail, Rss } from "lucide-react";

const address = "texasbitcoin@protonmail.com";
const subject = "Subscribe to reserve and grid updates";
const body = "Please send me TexasBitcoin reserve and grid updates at this address.";
const request = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function Newsletter() {
  const signup = process.env.NEWSLETTER_SIGNUP_URL;
  if (signup && new URL(signup).protocol !== "https:") {
    throw new Error("NEWSLETTER_SIGNUP_URL must use HTTPS");
  }
  return (
    <section id="newsletter" aria-labelledby="updates-title" className="my-6 scroll-mt-24 rounded-xl border border-border bg-surface p-6">
      <h2 id="updates-title" className="font-display text-2xl font-semibold">Reserve &amp; grid updates</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Follow new filings, custody notices and changes to the mining map.{" "}
        {signup ? "Sign up on the mailing list page." : <>Send a subscription request to {address} from the address you want to use. The email link opens a draft.</>}
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-accent-soft">
        <a className="inline-flex items-center gap-2 hover:underline" data-action={signup ? "newsletter_hosted_click" : "newsletter_email_click"} href={signup || request}>
          <Mail size={16} />{signup ? "Sign up for email updates" : "Request email updates"}
        </a>
        <a className="inline-flex items-center gap-2 hover:underline" href="/rss.xml"><Rss size={16} />Follow all updates via RSS</a>
      </div>
    </section>
  );
}
