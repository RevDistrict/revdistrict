import { getContent } from "@/content/server";
import { Motion } from "@/components/motion";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { DriveSelector } from "@/components/drive-selector";
import { Film } from "@/components/film";
import { Visit } from "@/components/visit";
import { ButtonLink } from "@/components/ui";
import { getVehicleSummaries } from "@/lib/inventory";
export default async function Home() {
  const c = await getContent();

  const inventory = await getVehicleSummaries();
  return (
    <>
      <Hero />
      <div className="brand-strip">
        <span className="mono">
          {c("page.f9f91cbccf2", "UTAH ROOTS. A NEW DIRECTION.")}
        </span>
        <p>
          {c("page.f634e054f0d", "More than a car.")}
          <span className="gold">
            {" "}
            {c("page.fe05d5782e4", " A connection.")}
          </span>
        </p>
        <span className="mono">
          {c("page.fd0790d0919", "WELCOME TO THE DISTRICT ")}
          <ArrowUpRight size={18} />
        </span>
      </div>
      <DriveSelector vehicles={inventory.vehicles} />
      <section className="story-section section" id="the-district">
        <div className="story-copy">
          <p className="eyebrow">
            {c("page.f7274184bb2", "THE PEOPLE BEHIND THE KEYS")}
          </p>
          <h2 data-reveal>
            {c("page.f37095f9a23", "Car people.")}
            <br />
            <span data-sheen>{c("page.f5c2ae79128", "Your people.")}</span>
          </h2>
          <p>
            {c(
              "page.ff82c13f190",
              "We get it. The late-night searches. The saved listings. That one car you keep coming back to.",
            )}
          </p>
          <p>
            {c(
              "page.f9ef5fbb751",
              "We’re here for all of it. RevDistrict is a place for your first car, your next adventure, and the one you’ve always wanted. Real conversations with people who love this as much as you do.",
            )}
          </p>
          <ButtonLink href={c("page.f291b3729b2", "/our-story")} variant="text">
            {c("page.f1432239f66", "Meet RevDistrict")}
          </ButtonLink>
          <span className="story-coordinate mono">
            {c("page.f6fa27d8cf0", "40.6233° N   111.8974° W")}
          </span>
        </div>
        <div className="story-film-wrap" data-image-reveal>
          <Film />
          <div className="story-inset">
            <img
              src={c("page.fdbdef6ffd8", "/images/district-culture.webp")}
              width="800"
              height="400"
              alt={c(
                "page.f76cf368b17",
                "The team gathering around a car in the showroom",
              )}
              loading="lazy"
            />
            <span className="mono">
              {c("page.fb75b78ffcc", "A LITTLE LOOK BEHIND THE SCENES.")}
            </span>
          </div>
          <span className="film-edge-label mono">
            {c("page.f5daed4f22a", "CARS BRING US TOGETHER.")}
          </span>
        </div>
      </section>
      <Visit />
      <Motion />
    </>
  );
}
