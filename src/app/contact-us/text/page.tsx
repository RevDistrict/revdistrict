import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c("contact-us-text.f6a9aa3bf3d", "Text the RevDistrict Team"),
  };
}
export default async function TextPage() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <section className="section text-request-page" data-motion-section>
      <Link
        className="application-back mono"
        href={c("contact-us-text.f750471d3ec", "/contact-us")}
      >
        <ArrowLeft size={15} />{" "}
        {c("contact-us-text.f1ff7bb2561", " Contact options")}
      </Link>
      <p className="eyebrow">
        {c("contact-us-text.fb85829cd38", "A CONVERSATION, YOUR WAY")}
      </p>
      <h1>
        {c("contact-us-text.f8160dc8f5b", "Start with")}
        <br />
        <span className="gold">
          {c("contact-us-text.f00de0ea3a5", "a text.")}
        </span>
      </h1>
      <p>
        {c(
          "contact-us-text.ffc6d25e574",
          "Leave your mobile number and a little about what you’re looking for. The team will text you back. Prefer to start in your messaging app?",
        )}{" "}
        <a className="gold" href={site.smsHref}>
          {c("contact-us-text.f5faf1fb521", "Text ")}
          {site.phone}
        </a>
        .
      </p>
      <LeadForm kind="text" />
      <Motion />
    </section>
  );
}
