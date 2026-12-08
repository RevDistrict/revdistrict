import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ButtonLink } from "./ui";
export async function Visit() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <section className="visit-section section">
      <div className="visit-backdrop" aria-hidden="true">
        <img
          src={c("visit.f7aa9e62389", "/images/district-road.webp")}
          width="1600"
          height="800"
          alt=""
          loading="lazy"
          data-parallax
        />
      </div>
      <div className="visit-title">
        <p className="eyebrow">
          <MapPin size={14} />{" "}
          {c("visit.f630453d9ce", " MADE FOR THE DRIVE. ROOTED IN UTAH.")}
        </p>
        <h2 data-reveal>
          {c("visit.fb799fc4f09", "Your next chapter")}
          <br />
          {c("visit.f34845e708a", "starts ")}
          <span data-sheen>{c("visit.f5f19d364a2", "with a key.")}</span>
        </h2>
        <ButtonLink href={c("visit.f77b2f6dd02", "/contact-us")}>
          {c("visit.f39e1cf43a4", "Let’s talk")}
        </ButtonLink>
      </div>
      <div className="visit-info">
        <span className="mono">{c("visit.f02f6f0a47e", "COME FIND US")}</span>
        <a href={site.maps} target="_blank" rel="noreferrer">
          <span>
            {site.address}
            <br />
            {c("visit.f9947c84f19", "Midvale, Utah")}
          </span>
          <ArrowUpRight size={28} />
        </a>
        <div className="visit-hours">
          <p>
            {c("visit.fe2689da7b9", "Monday–Saturday")}
            <span>{c("visit.f2223092de0", "9:00 AM–8:00 PM")}</span>
          </p>
          <p>
            {c("visit.fb645528fee", "Sunday")}
            <span>{c("visit.f81b9efe54e", "Closed")}</span>
          </p>
        </div>
        <a href={site.phoneHref} className="visit-phone">
          {site.phone}
        </a>
      </div>
    </section>
  );
}
