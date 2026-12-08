import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c("financing-terms.fc34a402261", "Credit Application Terms"),
  };
}
export default async function FinanceTerms() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <section className="legal-page section" data-motion-section>
      <p className="eyebrow">
        {c("financing-terms.f3830f3399b", "KNOW WHAT YOU’RE AGREEING TO")}
      </p>
      <h1>{c("financing-terms.f7b113d36cd", "Application terms.")}</h1>
      <p className="legal-intro">
        {c(
          "financing-terms.fd83ce79edc",
          "Please review this information before submitting a credit application. The application contains the dealership’s current terms and authorizations.",
        )}
      </p>
      <article>
        <h2>
          {c("financing-terms.fa5a0c03439", "Review the application’s terms")}
        </h2>
        <p>
          {c(
            "financing-terms.f09b2e7b875",
            "The Used Car Factory’s credit application is provided through dealr.cloud. Review its disclosures, privacy information and authorizations before entering and submitting your information. Those terms are displayed within the application itself.",
          )}
        </p>
        <h2>
          {c("financing-terms.fff150b487a", "What happens after you apply")}
        </h2>
        <p>
          {c(
            "financing-terms.f07b6a69fe6",
            "The dealership and its approved financing providers review the information you submit. They may request documents or contact you to verify details. An application, payment estimate or confirmation of receipt is not a financing approval, rate offer, reservation or purchase agreement. Available programs and terms depend on review of your application and the vehicle.",
          )}
        </p>
        <h2>
          {c(
            "financing-terms.fd2ba05f30b",
            "Information used for your application",
          )}
        </h2>
        <p>
          {c(
            "financing-terms.f632c50eb2e",
            "The application requests contact and identity details, residence and employment history, income, and optional vehicle and trade-in information. When authorized, consumer reports and verification information may also be used to assess financing. See our",
          )}{" "}
          <Link href={c("financing-terms.f1095fc72b6", "/privacy-policy")}>
            {c("financing-terms.f1dd7d18400", "privacy notice")}
          </Link>{" "}
          {c(
            "financing-terms.f47a1e0721a",
            " for information about website data handling and contact the dealership for its financial privacy disclosures.",
          )}
        </p>
        <h2>{c("financing-terms.f0b447d0664", "Joint applications")}</h2>
        <p>
          {c(
            "financing-terms.f91874780d3",
            "Choose a joint application only when both people intend to apply together. The co-applicant should enter their own information and provide their own authorization. Do not submit another person’s information without their participation and consent.",
          )}
        </p>
        <h2>
          {c("financing-terms.fb41e9b8f87", "Communication and corrections")}
        </h2>
        <p>
          {c(
            "financing-terms.fd57c033690",
            "The team may contact you about your application. If you need to correct information or are unsure whether an application was received, call ",
          )}
          <a href={site.phoneHref}>{site.phone}</a>{" "}
          {c(
            "financing-terms.f48d6960317",
            " before submitting again. Do not email Social Security numbers or other sensitive financial information.",
          )}
        </p>
        <Link
          className="button button--gold"
          href={c("financing-terms.f9a1cddce46", "/financing/apply")}
        >
          {c("financing-terms.f3ffcee7e2b", "Go to the application")}
        </Link>
      </article>
      <Motion />
    </section>
  );
}
