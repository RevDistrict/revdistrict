import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { AmbientFilm } from "@/components/ambient-film";
import { LeadForm } from "@/components/lead-form";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c(
      "contact-us.ffee17400a7",
      "Let’s talk | Visit our Midvale showroom",
    ),
  };
}
export default async function ContactPage() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <>
      <section
        className="contact-intro section cinematic-intro"
        data-motion-section
      >
        <AmbientFilm
          src={c("contact-us.fcf272ad994", "/video/district-people-loop.mp4")}
          poster={c("contact-us.fc666b3ace1", "/images/district-culture.webp")}
          label={c("contact-us.fc67176f331", "Contact Us")}
        />
        <div className="cinematic-copy">
          <p className="eyebrow">
            {c("contact-us.f02fd1e2b11", "REAL PEOPLE. RIGHT HERE.")}
          </p>
          <h1>
            {c("contact-us.fa1e474ba66", "A conversation.")}
            <br />
            <span className="gold">
              {c("contact-us.fc829ee85a2", "Not a sales pitch.")}
            </span>
          </h1>
          <p className="cinematic-description">
            {c(
              "contact-us.f949673eb5c",
              "Come for a closer look. Stay for a conversation.",
            )}
          </p>
        </div>
      </section>
      <section className="contact-body section" data-motion-section>
        <aside className="contact-details">
          <h2>{c("contact-us.f02ced7e239", "Let’s talk.")}</h2>
          <p>
            {c(
              "contact-us.fc572db9150",
              "A question about a car, a trade, or your next move? You’re in the right place.",
            )}
          </p>
          <a className="contact-method" data-reveal href={site.phoneHref}>
            <Phone size={22} data-icon-draw />
            <span>
              <small className="mono">
                {c("contact-us.f83e294e35b", "CALL THE TEAM")}
              </small>
              <strong>{site.phone}</strong>
            </span>
            <ArrowUpRight size={20} />
          </a>
          <Link
            className="contact-method"
            data-reveal
            href={c("contact-us.fe07c7588de", "/contact-us/text")}
          >
            <MessageSquare size={22} data-icon-draw />
            <span>
              <small className="mono">
                {c("contact-us.fc11fbd9eaf", "START WITH A TEXT")}
              </small>
              <strong>
                {c("contact-us.fe439e2a268", "Request a text back")}
              </strong>
            </span>
            <ArrowUpRight size={20} />
          </Link>
          <a
            className="contact-method"
            data-reveal
            href={`mailto:${site.email}`}
          >
            <Mail size={22} data-icon-draw />
            <span>
              <small className="mono">
                {c("contact-us.fa2a2513a54", "DROP US A LINE")}
              </small>
              <strong>{site.email}</strong>
            </span>
            <ArrowUpRight size={20} />
          </a>
          <a
            className="contact-method"
            data-reveal
            href={site.maps}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={22} data-icon-draw />
            <span>
              <small className="mono">
                {c("contact-us.f095e5acf90", "COME ON OVER")}
              </small>
              <strong>
                {site.address}
                <br />
                {site.city}
              </strong>
            </span>
            <ArrowUpRight size={20} />
          </a>
          <div className="contact-hours">
            <span className="mono">
              {c("contact-us.f8b350ce3e3", "SHOWROOM HOURS")}
            </span>
            <p>
              {c("contact-us.f06ab6a8dc8", "Monday–Saturday")}
              <strong>{c("contact-us.fca54988aad", "9:00 AM–8:00 PM")}</strong>
            </p>
            <p>
              {c("contact-us.feefd03cd7e", "Sunday")}
              <strong>{c("contact-us.f5164dc1f05", "Closed")}</strong>
            </p>
          </div>
        </aside>
        <div className="contact-form-panel">
          <h2>{c("contact-us.fe0c882236f", "What’s on your mind?")}</h2>
          <LeadForm />
        </div>
      </section>
      <section className="map-section" data-motion-section>
        <iframe
          title={c(
            "contact-us.f360c2ad35c",
            "RevDistrict showroom location in Midvale, Utah",
          )}
          src={c(
            "contact-us.ff446617a72",
            "https://maps.google.com/maps?q=7036%20S%20High%20Tech%20Dr%20Midvale%20UT%2084047&t=&z=14&ie=UTF8&iwloc=&output=embed",
          )}
          width="1400"
          height="500"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href={site.maps}
          target="_blank"
          rel="noreferrer"
          className="map-location"
        >
          <span className="mono">
            {c("contact-us.f24b70f54f3", "THE DISTRICT / MIDVALE")}
          </span>
          <strong>{c("contact-us.f5ea1eab70f", "See you here.")}</strong>
          <span>
            {c("contact-us.fc83436bd06", "Get directions ")}
            <ArrowUpRight size={18} />
          </span>
        </a>
      </section>
      <Motion />
    </>
  );
}
