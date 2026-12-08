import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
import { Plus, CarFront, FileCheck2, Calculator } from "lucide-react";
import { AmbientFilm } from "@/components/ambient-film";
import { PaymentCalculator } from "@/components/payment-calculator";
import { ButtonLink } from "@/components/ui";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c("financing.f12b1725acf", "Financing your next chapter") };
}
export default async function FinancingPage() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <>
      <section className="finance-hero section" data-motion-section>
        <div className="finance-copy">
          <AmbientFilm
            src={c("financing.ff4d2f0f8e2", "/video/district-cabin-loop.mp4")}
            poster={c(
              "financing.f8a5cc433d8",
              "/images/district-interior.webp",
            )}
            label={c("financing.f7d045d47f7", "Financing")}
            className="finance-atmosphere"
          />
          <p className="eyebrow">
            {c("financing.f33c0308235", "THE ROAD AHEAD")}
          </p>
          <h1>
            {c("financing.f43b4f2af76", "Your next car.")}
            <br />
            <span className="gold">
              {c("financing.ff77c35a076", "A plan that fits.")}
            </span>
          </h1>
          <p>
            {c(
              "financing.feb3f3226ff",
              "Great credit, a fresh start, or somewhere in between. We offer financing options through buy here, pay here. Let’s find the path that fits your situation.",
            )}
          </p>
          <ButtonLink href={c("financing.fcde6f228b7", "/financing/apply")}>
            {c("financing.f9488bd0af4", "Start your application")}
          </ButtonLink>
          <p className="secure-note">
            {c(
              "financing.febc4af549e",
              "Apply right here. Individual and joint applications.",
            )}
          </p>
        </div>
        <PaymentCalculator />
      </section>
      <section className="finance-options section" data-motion-section>
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {c("financing.f0f12cf7fdc", "MORE THAN ONE WAY FORWARD")}
            </p>
            <h2>
              {c("financing.feb038b43a2", "Different credit.")}
              <br />
              <span className="gold">
                {c("financing.f8cff1210b2", "Real options.")}
              </span>
            </h2>
          </div>
          <p>
            {c("financing.f86cb78670d", "Tell us where you are today.")}
            <br />
            {c(
              "financing.fe785ad753c",
              "We’ll help you explore the next step.",
            )}
          </p>
        </div>
        <div className="finance-options-grid" data-stagger>
          <article>
            <span className="mono">
              {c("financing.ffa089550b5", "01 / ESTABLISHED CREDIT")}
            </span>
            <h3>{c("financing.f6d355e9509", "Build on a strong start.")}</h3>
            <p>
              {c(
                "financing.f838ece8772",
                "Explore financing options for your next vehicle and talk through available rates, down payments and loan terms with the team.",
              )}
            </p>
          </article>
          <article>
            <span className="mono">
              {c("financing.f90a1b4a097", "02 / BUILDING OR REBUILDING")}
            </span>
            <h3>{c("financing.f11e2f116da", "Start a conversation.")}</h3>
            <p>
              {c(
                "financing.fbaa3eebc13",
                "First-time buyer or working through a credit setback? Tell us about your situation so we can discuss the programs available to you.",
              )}
            </p>
          </article>
          <article>
            <span className="mono">
              {c("financing.f0507a10552", "03 / BUY HERE, PAY HERE")}
            </span>
            <h3>{c("financing.fded5a68888", "Another way forward.")}</h3>
            <p>
              {c(
                "financing.fed0f65ca25",
                "Ask about our buy here, pay here options and how payments through the dealership can work for your purchase.",
              )}
            </p>
          </article>
        </div>
        <p className="small muted">
          {c(
            "financing.f9ea3543123",
            "Financing is subject to application review and approval. Program availability, vehicle eligibility, down payment, rates and terms vary.",
          )}
        </p>
      </section>
      <section className="finance-process section" data-motion-section>
        <div className="section-heading">
          <h2>
            {c("financing.fee44f1c5a8", "From possibility")}
            <br />
            {c("financing.f810bd7777a", "to your driveway.")}
          </h2>
          <p>
            {c(
              "financing.f00a9e01abe",
              "Your next step is to get pre-approved.",
            )}
            <br />
            {c(
              "financing.fa6753a61ff",
              "Bring your questions. That’s what we’re here for.",
            )}
          </p>
        </div>
        <ol className="process-list" data-stagger>
          <li>
            <div className="process-marker">
              <span className="mono">{c("financing.f443c023224", "01")}</span>
              <CarFront size={42} strokeWidth={1} data-icon-draw />
            </div>
            <h3>{c("financing.fc15f7d9da0", "Get Approved.")}</h3>
            <p>
              {c(
                "financing.f2f60bf92a2",
                "Let’s get started on your pre-approval. Complete your application and we’ll help you explore a plan that fits your budget.",
              )}
            </p>
            <Link
              className="text-link"
              href={c("financing.fe970d5a751", "/financing/apply")}
            >
              {c("financing.f900b3a3faf", "Start your application")}
            </Link>
          </li>
          <li>
            <div className="process-marker">
              <span className="mono">{c("financing.f89489d71b4", "02")}</span>
              <FileCheck2 size={42} strokeWidth={1} data-icon-draw />
            </div>
            <h3>{c("financing.f149734f175", "Explore your options.")}</h3>
            <p>
              {c(
                "financing.f6efd9e773a",
                "We’ll review your application together and talk through the financing options available for your next vehicle.",
              )}
            </p>
          </li>
          <li>
            <div className="process-marker">
              <span className="mono">{c("financing.f567dce00b7", "03")}</span>
              <Calculator size={42} strokeWidth={1} data-icon-draw />
            </div>
            <h3>{c("financing.f59626c20c4", "Know the numbers.")}</h3>
            <p>
              {c(
                "financing.fbfa2756c62",
                "Review available lender terms with the team. Ask about the rate, total cost, down payment, and monthly payment.",
              )}
            </p>
          </li>
        </ol>
      </section>
      <section className="faq-section section" data-motion-section>
        <div className="faq-intro">
          <h2>
            {c("financing.ffe3231c919", "Good questions.")}
            <br />
            {c("financing.f0732c2dac5", "Straight answers.")}
          </h2>
          <figure className="faq-portrait" data-image-reveal>
            <img
              src={c("financing.f5eee10ce40", "/images/district-people.webp")}
              width="1200"
              height="675"
              alt={c(
                "financing.f51197fc786",
                "A member of the RevDistrict team in the showroom",
              )}
              loading="lazy"
              data-parallax
            />
            <figcaption className="mono">
              {c(
                "financing.f997cfcd940",
                "REAL PEOPLE. EVERY STEP OF THE WAY.",
              )}
            </figcaption>
          </figure>
        </div>
        <div className="faq-list" data-stagger>
          {[
            {
              q: c(
                "financing.f6f0a6aa133",
                "Will the calculator affect my credit?",
              ),
              a: c(
                "financing.f7a3b9b7032",
                "No. The calculator runs in your browser and does not check your credit or send your financial inputs to us. It is an illustration, not a financing offer.",
              ),
            },
            {
              q: c("financing.f7c480eaf23", "What will I need to apply?"),
              a: (
                <>
                  {c("financing.f8e82aad544", "The")}{" "}
                  <Link
                    className="faq-link"
                    href={c("financing.f9ff0bb0bb2", "/financing/apply")}
                  >
                    {c("financing.f4b8f42f8da", "secure application")}
                  </Link>{" "}
                  {c(
                    "financing.f287e56c49e",
                    "asks for identity and contact details, residence history, employment and income, and optional trade-in or co-applicant information. The team or lender may ask for supporting documents. Submit sensitive information only through the secure application.",
                  )}
                </>
              ),
            },
            {
              q: c(
                "financing.f833382c6a0",
                "Can I trade in my current vehicle?",
              ),
              a: (
                <>
                  {c("financing.f675ef34efa", "Yes. Start with our")}{" "}
                  <Link
                    className="faq-link"
                    href={c(
                      "financing.fe583106ef3",
                      "/sell-your-vehicle#trade-form",
                    )}
                  >
                    {c("financing.f3597c6e481", "sell or trade form")}
                  </Link>{" "}
                  {c(
                    "financing.fa50a71ebfd",
                    "and tell us about your vehicle. Final trade value and any loan payoff are confirmed with the team after inspection.",
                  )}
                </>
              ),
            },
            {
              q: c("financing.f0b437688ed", "Do you offer buy here, pay here?"),
              a: c(
                "financing.f130c0caf71",
                "Yes. Ask the team about our buy here, pay here options, eligible vehicles, down payments and payment schedules. Availability and terms depend on your application and vehicle.",
              ),
            },
            {
              q: c("financing.f93bbde9a98", "Is financing guaranteed?"),
              a: c(
                "financing.f7290272e52",
                "No. Financing, rates, and terms are subject to lender review and approval. The team can talk through your situation and the options available.",
              ),
            },
          ].map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <Plus size={19} />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="simple-cta section" data-motion-section>
        <h2>
          {c("financing.f2c6adaae4b", "Let’s talk numbers.")}
          <br />
          {c("financing.f113f3c7fbc", "Human to human.")}
        </h2>
        <div>
          <ButtonLink href={c("financing.f1871634563", "/contact-us")}>
            {c("financing.f2db0a25ece", "Let’s talk")}
          </ButtonLink>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </section>
      <Motion />
    </>
  );
}
