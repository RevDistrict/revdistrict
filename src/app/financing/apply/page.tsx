import { cmsDemoEnabled } from "@/lib/cms-demo";
import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getVehicle } from "@/lib/inventory";
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c("financing-apply.f112c0138ed", "Credit Application"),
    robots: { index: false, follow: true },
  };
}
export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ entry_id?: string }>;
}) {
  const c = await getContent();
  const site = editableSite(c);

  const query = await searchParams;
  let selected: { name: string } | undefined;
  if (query.entry_id) {
    try {
      selected = await getVehicle(query.entry_id);
    } catch {
      /* An inventory outage must not prevent an application. */
    }
  }
  return (
    <section className="section application-page">
      <Link
        className="application-back mono"
        href={c("financing-apply.f550579c0e8", "/financing")}
      >
        <ArrowLeft size={15} />{" "}
        {c("financing-apply.f80e5d14907", " Back to financing")}
      </Link>
      <div className="application-intro">
        <div>
          <p className="eyebrow">
            {c("financing-apply.f4e6c278f46", "THE NEXT STEP, TOGETHER")}
          </p>
          <h1>
            {c("financing-apply.f2708d5751a", "A plan for")}
            <br />
            <span className="gold">
              {c("financing-apply.f7e042f6d45", "your next car.")}
            </span>
          </h1>
        </div>
        <p>
          {c(
            "financing-apply.f61b5af3eed",
            "Complete your application right here. We’ll help you explore financing for your situation, from established credit to buy here, pay here.",
          )}
        </p>
      </div>
      {cmsDemoEnabled() ? (
        <div className="credit-application-note">
          <p>
            Test preview: the credit application is disabled. Please do not
            enter personal or financial information.
          </p>
        </div>
      ) : (
        <div className="credit-application">
          <div className="credit-application-note">
            <p>
              {c(
                "financing-apply.f41e3866f43",
                "Apply directly with The Used Car Factory through dealr.cloud. Review the terms and authorizations in the application before submitting.",
              )}
            </p>
            {selected && (
              <p>
                {c("financing-apply.f19a9c2258f", "Interested in the ")}
                <strong>{selected.name}</strong>
                {c(
                  "financing-apply.fcbaba291ac",
                  "? Choose that vehicle in the application below.",
                )}
              </p>
            )}
            <a
              href={site.creditApplicationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c(
                "financing-apply.ffe81943577",
                "Open application in a new tab ",
              )}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <iframe
            className="credit-application-frame"
            src={site.creditApplicationUrl}
            title={c("financing-apply.fe0c7bfbbb0", "Credit Application")}
            referrerPolicy="no-referrer"
          />
          <p className="credit-application-help">
            {c("financing-apply.f6e72b778e6", "Need help applying? Call ")}
            <a href={site.phoneHref}>{site.phone}</a>
            {c(
              "financing-apply.f7c0746cbad",
              ". If the form doesn’t load here, use the link above to open it directly.",
            )}
          </p>
        </div>
      )}
    </section>
  );
}
