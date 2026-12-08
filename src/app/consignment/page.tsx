import { getContent } from "@/content/server";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  MessagesSquare,
  KeyRound,
  Plus,
} from "lucide-react";
import { AmbientFilm } from "@/components/ambient-film";
import { DistrictCarousel } from "@/components/district-carousel";
import { LeadForm } from "@/components/lead-form";
import { ButtonLink } from "@/components/ui";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c("consignment.f9876e1e96c", "Car Consignment in Utah"),
    description: c(
      "consignment.f988b2f99ce",
      "Let RevDistrict sell your car for you. Explore professional vehicle consignment in Midvale, Utah, and request a consultation.",
    ),
  };
}
export default async function ConsignmentPage() {
  const c = await getContent();

  return (
    <>
      <section
        className="section cinematic-intro consignment-hero"
        data-motion-section
      >
        <AmbientFilm
          src={c("consignment.f6bb24fdb61", "/video/district-drive-loop.mp4")}
          poster={c("consignment.fa8bc1fd78c", "/images/district-detail.webp")}
          label={c("consignment.fc6b5834ed8", "Consignment")}
        />
        <div className="cinematic-copy">
          <p className="eyebrow">
            {c("consignment.f40daa61ab8", "YOUR CAR. OUR EXPERTISE.")}
          </p>
          <h1>
            {c("consignment.f5edc0791a2", "We handle the sale.")}
            <br />
            <span className="gold">
              {c("consignment.f446d658e04", "You get on with life.")}
            </span>
          </h1>
          <p className="cinematic-description">
            {c(
              "consignment.f182a2d1843",
              "Let the professionals sell your car for you. Save the time, skip the back-and-forth, and put our experience to work toward a stronger sale.",
            )}
          </p>
          <ButtonLink href={c("consignment.f5c321728ae", "#consign")}>
            {c("consignment.fcb1b5aa080", "Let’s sell your car")}
          </ButtonLink>
        </div>
      </section>
      <section className="section consignment-process" data-motion-section>
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {c("consignment.f7eaf9bc527", "SELL WITH REVDISTRICT")}
            </p>
            <h2>
              {c("consignment.f33882a83d0", "Less on your plate.")}
              <br />
              {c("consignment.f474f449d24", "More behind your sale.")}
            </h2>
          </div>
          <p>
            {c(
              "consignment.f4a1a23d192",
              "You’re getting the best price with professional presentation from people who know how to sell cars.",
            )}
          </p>
        </div>
        <ol className="process-list" data-stagger>
          <li>
            <div className="process-marker">
              <span className="mono">
                {c("consignment.f53c77c481a", "01 / MAKE A PLAN")}
              </span>
              <Camera size={38} strokeWidth={1} data-icon-draw />
            </div>
            <h3>{c("consignment.f24f6a6fea3", "Set it up to sell.")}</h3>
            <p>
              {c(
                "consignment.f6c939effdd",
                "We review your car together, discuss pricing and agree on the consignment terms before moving forward.",
              )}
            </p>
          </li>
          <li>
            <div className="process-marker">
              <span className="mono">
                {c("consignment.fadf36b57a4", "02 / LEAVE IT WITH US")}
              </span>
              <MessagesSquare size={38} strokeWidth={1} data-icon-draw />
            </div>
            <h3>{c("consignment.f4d6109116c", "We do the legwork.")}</h3>
            <p>
              {c(
                "consignment.f336b275ed0",
                "Our team handles the presentation, buyer conversations and viewings, so selling doesn’t take over your schedule.",
              )}
            </p>
          </li>
          <li>
            <div className="process-marker">
              <span className="mono">
                {c("consignment.fd607e1f4ba", "03 / MAKE THE HANDOFF")}
              </span>
              <KeyRound size={38} strokeWidth={1} data-icon-draw />
            </div>
            <h3>{c("consignment.f5c7420a6a7", "Finish with a team.")}</h3>
            <p>
              {c(
                "consignment.f260b1d1fda",
                "When a buyer is ready, we help coordinate the sale and paperwork according to the terms we agreed with you.",
              )}
            </p>
          </li>
        </ol>
      </section>
      <section className="sell-body section" id="consign" data-motion-section>
        <aside>
          <p className="eyebrow">
            {c("consignment.fb9448ee4cd", "TELL US WHAT YOU’VE GOT")}
          </p>
          <h2>
            {c("consignment.ff55db300d7", "Your car deserves")}
            <br />
            {c("consignment.f90c092791f", "a good introduction.")}
          </h2>
          <p className="consignment-intro">
            {c(
              "consignment.f1250dfe126",
              "Share a few details and your selling goals. We’ll get in touch to discuss whether consignment is the right fit.",
            )}
          </p>
          <DistrictCarousel />
          <div className="sell-note">
            <h3>{c("consignment.f9714a21c73", "Sell, trade or consign?")}</h3>
            <p>
              {c(
                "consignment.fc1a8fc6a42",
                "Consignment means we sell your car on your behalf. For a direct sale or a trade toward your next vehicle, use our Sell / Trade form.",
              )}
            </p>
            <Link
              className="button button--text"
              href={c("consignment.f1364f3b6f6", "/sell-your-vehicle")}
            >
              {c("consignment.f30149f12d6", "Explore Sell / Trade ")}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </aside>
        <div className="sell-form-panel">
          <LeadForm kind="consignment" />
        </div>
      </section>
      <section className="faq-section section" data-motion-section>
        <div>
          <p className="eyebrow">
            {c("consignment.f15b4f158a0", "BEFORE WE GET STARTED")}
          </p>
          <h2>
            {c("consignment.fe95408db55", "A few good")}
            <br />
            {c("consignment.f5f26daa76e", "questions.")}
          </h2>
        </div>
        <div className="faq-list" data-stagger>
          {[
            {
              q: c("consignment.f922af4beeb", "How much will my car sell for?"),
              a: c(
                "consignment.ffdcaac0309",
                "We’ll recommend a price based on your car, the market and your goals. You decide the asking price and the lowest offer you’re comfortable accepting. We’ll bring every offer to you, so you always have the final say on whether to accept or decline.",
              ),
            },
            {
              q: c("consignment.f8be07e211c", "What are the fees and terms?"),
              a: c(
                "consignment.fb29efba09b",
                "We keep it simple and transparent. We’ll walk you through the fees, timeline and payment process together, answer your questions and put everything in writing before you get started. You’ll know exactly what to expect while our team takes care of the sale.",
              ),
            },
            {
              q: c("consignment.f63452f04bf", "What if I still have a loan?"),
              a: c(
                "consignment.f4cae57d7da",
                "Still have a loan? We work with this all the time, and we’re happy to help. Share your approximate payoff balance, and we’ll walk you through the lender and title steps to keep your sale moving smoothly.",
              ),
            },
          ].map((faq) => (
            <details key={faq.q}>
              <summary>
                {faq.q}
                <Plus size={18} />
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
      <Motion />
    </>
  );
}
