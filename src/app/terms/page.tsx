import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c("terms.f3bc3198b9a", "Terms & Conditions") };
}
export default async function TermsPage() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <section className="legal-page section" data-motion-section>
      <p className="eyebrow">{c("terms.f330a5b502a", "SMS TERMS")}</p>
      <h1>{c("terms.f6797a573d1", "Terms & Conditions.")}</h1>
      <p className="legal-intro">
        {c(
          "terms.f1f91c23456",
          "These terms govern the Rev District SMS program operated by Rev District LLC, doing business as Rev District.",
        )}
      </p>
      <article>
        <h2>{c("terms.fb5f2adc723", "Program Description")}</h2>
        <p>
          {c(
            "terms.ff9ee83345a",
            "Customers who opt in may receive text messages from Rev District concerning vehicle inquiries, vehicle availability, test-drive scheduling, appointment confirmations and reminders, and related customer support. Messages may be automated or sent by dealership representatives.",
          )}
        </p>
        <h2>{c("terms.f39f1bcda80", "Consent")}</h2>
        <p>
          {c(
            "terms.f9a3531d48b",
            "SMS participation is optional. Customers can opt in using the separate SMS consent checkbox on our website’s inquiry and test-drive forms. Consent is not a condition of purchasing a vehicle. Accepting general website terms alone does not enroll you in text messages.",
          )}
        </p>
        <h2>{c("terms.f1a594be193", "Message Frequency and Charges")}</h2>
        <p>
          {c(
            "terms.f4fc20cc07f",
            "Message frequency varies based on your inquiries, appointments, and conversations with our team. Message and data rates may apply.",
          )}
        </p>
        <h2>{c("terms.f14d3cd147e", "Opting Out")}</h2>
        <p>
          {c(
            "terms.fcfb405d93f",
            "Reply STOP to unsubscribe. You may receive a confirmation message, after which no further messages will be sent through this program unless you opt in again.",
          )}
        </p>
        <h2>{c("terms.fca0ce705c4", "Help and Customer Support")}</h2>
        <p>
          {c("terms.faccc706921", "Reply HELP for assistance, call")}{" "}
          <a href={site.phoneHref}>{site.phone}</a>
          {c("terms.fc24f0e9311", ", or email")}{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>{c("terms.f61afa05f90", "Carrier Disclaimer")}</h2>
        <p>
          {c(
            "terms.f5d80acaf11",
            "Carriers are not liable for delayed or undelivered messages.",
          )}
        </p>
        <h2>{c("terms.f57d44a50ba", "Privacy")}</h2>
        <p>
          {c("terms.fe8addb8a33", "Please review our ")}
          <Link href={c("terms.f13c5202c2f", "/privacy-policy")}>
            {c("terms.ff96c8637c0", "Privacy Policy")}
          </Link>{" "}
          {c(
            "terms.f825798cfb6",
            "for information about how we handle personal information.",
          )}
        </p>
        <h2>{c("terms.fddb6fbbef2", "Contact")}</h2>
        <p>
          {c("terms.ff94ff2705a", "Rev District LLC")}
          <br />
          {site.address}
          <br />
          {site.city}
          <br />
          {c("terms.f512c037cba", "Phone: ")}
          <a href={site.phoneHref}>{site.phone}</a>
          <br />
          {c("terms.f7007d16a77", "Email: ")}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </article>
      <Motion />
    </section>
  );
}
