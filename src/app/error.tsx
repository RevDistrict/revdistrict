"use client";
import { useContent } from "@/content/provider";
import { editableSite } from "@/content/shared";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const c = useContent();
  const site = editableSite(c);

  return (
    <section className="empty-page section">
      <p className="eyebrow">
        {c("error.fd16d79f27c", "LET’S GET YOU BACK ON THE ROAD")}
      </p>
      <h1>
        {c("error.f79652479d7", "A short")}
        <br />
        {c("error.f0c11811f45", "pit stop.")}
      </h1>
      <p>
        {c(
          "error.fd232bb1e9d",
          "We couldn’t load this page. Please try again, or call the team for current vehicle information.",
        )}
      </p>
      <div className="button-row">
        <button className="button button--gold" onClick={reset}>
          {c("error.f19b365c691", "Try again")}
        </button>
        <a className="button button--outline" href={site.phoneHref}>
          {site.phone}
        </a>
      </div>
    </section>
  );
}
