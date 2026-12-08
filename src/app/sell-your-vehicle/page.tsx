import { getContent } from "@/content/server";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import { ArrowDownRight } from "lucide-react";
import { AmbientFilm } from "@/components/ambient-film";
import { DistrictCarousel } from "@/components/district-carousel";
import { LeadForm } from "@/components/lead-form";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c("sell-your-vehicle.f19403ce319", "Sell or trade your vehicle"),
  };
}
export default async function SellPage() {
  const c = await getContent();

  return (
    <>
      <section
        className="sell-hero section cinematic-intro"
        data-motion-section
      >
        <AmbientFilm
          src={c(
            "sell-your-vehicle.f78bd1daa9a",
            "/video/district-drive-loop.mp4",
          )}
          poster={c(
            "sell-your-vehicle.ffa34caafcc",
            "/images/district-road.webp",
          )}
          label={c("sell-your-vehicle.f4dafc65026", "Sell and Trade")}
        />
        <div className="cinematic-copy">
          <p className="eyebrow">
            {c(
              "sell-your-vehicle.fc77a8fba1b",
              "SELL IT. TRADE IT. START SOMETHING NEW.",
            )}
          </p>
          <h1>
            {c("sell-your-vehicle.f608249b109", "Good endings.")}
            <br />
            <span className="gold">
              {c("sell-your-vehicle.f9557aeeae0", "Better beginnings.")}
            </span>
          </h1>
          <div>
            <p>
              {c(
                "sell-your-vehicle.f0cc461fa38",
                "Your car’s next chapter could be the start of yours.",
              )}
              <br />
              {c(
                "sell-your-vehicle.f30a5f018fe",
                "Tell us a little about it. We’ll take it from there.",
              )}
            </p>
            <ArrowDownRight size={58} strokeWidth={1} />
          </div>
        </div>
      </section>
      <section className="sell-body section" data-motion-section>
        <aside>
          <h2>
            {c("sell-your-vehicle.f8cfbbc8265", "A little less hassle.")}
            <br />
            {c("sell-your-vehicle.fd0594e4ff7", "A lot more human.")}
          </h2>
          <div className="sell-step" data-reveal>
            <span className="mono">
              {c("sell-your-vehicle.fa50ff0dd65", "01 / TELL US ABOUT IT")}
            </span>
            <p>
              {c(
                "sell-your-vehicle.f1b3ef7ae55",
                "Share your vehicle’s details, mileage and condition. Photos and service records can follow.",
              )}
            </p>
          </div>
          <div className="sell-step" data-reveal>
            <span className="mono">
              {c("sell-your-vehicle.f7f5a819262", "02 / LET’S TAKE A LOOK")}
            </span>
            <p>
              {c(
                "sell-your-vehicle.fcc14b6c630",
                "We’ll get in touch to discuss the car and arrange a time to see it in person.",
              )}
            </p>
          </div>
          <div className="sell-step" data-reveal>
            <span className="mono">
              {c("sell-your-vehicle.f724be9fe5a", "03 / YOUR CALL")}
            </span>
            <p>
              {c(
                "sell-your-vehicle.f848e83ac07",
                "Review the valuation, ask questions, and decide whether to sell or put it toward your next car.",
              )}
            </p>
          </div>
          <DistrictCarousel />
          <div className="sell-note" data-reveal>
            <h3>
              {c("sell-your-vehicle.f9992a4fa90", "Still paying it off?")}
            </h3>
            <p>
              {c(
                "sell-your-vehicle.f44af62d03b",
                "Include the approximate balance. We can discuss the payoff process when we connect.",
              )}
            </p>
          </div>
        </aside>
        <div className="sell-form-panel" id="trade-form">
          <LeadForm kind="trade" />
        </div>
      </section>
      <Motion />
    </>
  );
}
