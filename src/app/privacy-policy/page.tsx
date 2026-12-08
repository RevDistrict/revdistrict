import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c("privacy-policy.fb60d0fd780", "Privacy Policy") };
}
export default async function PrivacyPage() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <section className="legal-page section" data-motion-section>
      <p className="eyebrow">
        {c("privacy-policy.f0dcdbbd1ac", "YOUR INFORMATION, RESPECTED")}
      </p>
      <h1>{c("privacy-policy.f43ec45f896", "Privacy Policy.")}</h1>
      <p className="legal-intro">
        {c(
          "privacy-policy.f6e9f687a3d",
          "This notice describes how information is handled on the RevDistrict website. Contact us if you have questions about your information.",
        )}
      </p>
      <article>
        <h2>{c("privacy-policy.f4ccfa9149f", "Information you provide")}</h2>
        <p>
          {c(
            "privacy-policy.f8f687821f1",
            "When you contact us, ask about a vehicle, request a test drive, or submit a vehicle for valuation or consignment, you may provide your name, email, phone number, message, preferred appointment time, and vehicle information. We use this information to respond to your request and help with the services you ask about. Submitted inquiries are sent through our email delivery provider to the dealership’s dealr.cloud lead inbox. This website does not store inquiry contents in a database or application logs.",
          )}
        </p>
        <h2>{c("privacy-policy.f1f0fc69831", "Financing applications")}</h2>
        <p>
          {c(
            "privacy-policy.f1e51ada060",
            "The credit application embedded on this site is hosted by dealr.cloud for The Used Car Factory. Information you enter there is handled by that provider and the dealership under the disclosures shown in the application. This website’s contact-form server does not receive or forward the credit application. Contact the dealership about application retention, access and corrections. Do not send Social Security numbers, bank information, or copies of identity documents through the general contact form.",
          )}
        </p>
        <h2>
          {c("privacy-policy.fb825a07314", "Service providers and sharing")}
        </h2>
        <p>
          {c(
            "privacy-policy.f1e25b78467",
            "We may share information with the providers needed to operate our website, manage inquiries and inventory, and process financing requests you authorize. We may also disclose information when required by law. Contact the dealership for details about how information in a financing application is handled.",
          )}
        </p>
        <h2>
          {c(
            "privacy-policy.f25ae8d5f68",
            "Saved vehicles and site functionality",
          )}
        </h2>
        <p>
          {c(
            "privacy-policy.fa2087feb33",
            "Saved vehicles are stored in your browser’s local storage on this device. They are not an account and do not automatically transfer between devices. Clear your browser’s site data to remove this list. The payment calculator runs in your browser; calculator inputs are not submitted as a credit application.",
          )}
        </p>
        <h2>
          {c("privacy-policy.f146394b86a", "Third-party content and links")}
        </h2>
        <p>
          {c(
            "privacy-policy.f493ff087d1",
            "Vehicle photographs may load from our inventory provider. The contact page includes a Google map. Loading third-party resources can disclose standard connection information, such as your IP address, to those providers. Links to CARFAX, social platforms, and maps are governed by those services’ policies.",
          )}
        </p>
        <h2>{c("privacy-policy.f1a679b8eaf", "Text messages")}</h2>
        <p>
          {c(
            "privacy-policy.f0e9182da75",
            "If you choose to receive text messages about your request, message and data rates may apply. You can reply STOP to opt out. Consent to text messages is not required to purchase a vehicle. Contact the team for help or to change how we communicate with you.",
          )}
        </p>
        <h2>{c("privacy-policy.fa9c0dbb0ed", "Your choices")}</h2>
        <p>
          {c(
            "privacy-policy.f00bc78a2ed",
            "You can contact us to ask about information you provided, request a correction or deletion, or ask us to stop contacting you. Some information may need to be retained to fulfill a transaction or meet applicable obligations.",
          )}
        </p>
        <h2>{c("privacy-policy.f54a62e72fa", "Security")}</h2>
        <p>
          {c(
            "privacy-policy.fe78e7870f7",
            "We use safeguards appropriate to the information we handle. No online transmission or storage system can be guaranteed completely secure. Please use the designated secure financing application for sensitive financial information.",
          )}
        </p>
        <h2>{c("privacy-policy.fa8dee818e4", "Updates and contact")}</h2>
        <p>
          {c(
            "privacy-policy.fc22dab1e68",
            "This notice may be updated as the website and services change. For privacy questions, email",
          )}{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {c("privacy-policy.f5f4aacf784", ", call")}{" "}
          <a href={site.phoneHref}>{site.phone}</a>
          {c("privacy-policy.ff5edc60a20", ", or write to ")}
          {site.address}, {site.city}.
        </p>
      </article>
      <Motion />
    </section>
  );
}
