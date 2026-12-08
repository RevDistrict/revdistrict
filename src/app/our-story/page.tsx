import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AmbientFilm } from "@/components/ambient-film";
import { DistrictLogo } from "@/components/district-logo";
import { Film } from "@/components/film";
import { Visit } from "@/components/visit";
import { ButtonLink } from "@/components/ui";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c("our-story.f3cdd828978", "The people behind the keys") };
}
export default async function StoryPage() {
  const c = await getContent();
  const site = editableSite(c);

  return (
    <>
      <section
        className="story-page-hero section cinematic-intro"
        data-motion-section
      >
        <AmbientFilm
          src={c("our-story.faa0654b949", "/video/district-people-loop.mp4")}
          poster={c("our-story.f4df41cd1c0", "/images/district-culture.webp")}
          label={c("our-story.f7bea0591e2", "The District")}
        />
        <div className="cinematic-copy">
          <p className="eyebrow">
            {c("our-story.fa4404c3ca6", "THE PEOPLE BEHIND THE KEYS")}
          </p>
          <h1>
            {c("our-story.f8a5bb0c728", "Built around cars.")}
            <br />
            <span className="gold">
              {c("our-story.f73e7fd1c10", "Driven by people.")}
            </span>
          </h1>
          <div className="story-hero-bottom">
            <p>
              {c(
                "our-story.f84e830bf40",
                "Good cars. Real people. A shared love for the drive.",
              )}
              <br />
              {c("our-story.fae08d5c544", "Welcome to RevDistrict.")}
            </p>
            <span className="mono">
              {c("our-story.f7a4146ce87", "MIDVALE, UTAH")}
            </span>
          </div>
        </div>
      </section>
      <section className="story-wide-film section" data-motion-section>
        <Film kind="story" />
      </section>
      <section className="manifesto section" data-motion-section>
        <DistrictLogo />
        <article>
          <h2 data-reveal>
            {c("our-story.fd20ed89c02", "There’s a story")}
            <br />
            <span className="gold">
              {c("our-story.ff3052671be", "behind every key.")}
            </span>
          </h2>
          <p>
            {c(
              "our-story.f018c5db9d9",
              "A first set of wheels. A growing family. A weekend you’ve been planning for years. Finding a car is about where you’re going next.",
            )}
          </p>
          <p>
            {c(
              "our-story.fe8be6f2709",
              "We’re RevDistrict, rooted right here in Midvale. Our people, our Utah community and our love for cars are at the center of everything we do.",
            )}
          </p>
          <p>
            {c(
              "our-story.f41b2506f20",
              "We want you to know who you’re buying from. Come meet us, take a look around, and ask the questions that matter to you. No automotive dictionary required.",
            )}
          </p>
          <ButtonLink
            href={c("our-story.fc6a99b8ee3", "/contact-us")}
            variant="text"
          >
            {c("our-story.f59e595ea92", "Let’s talk")}
          </ButtonLink>
        </article>
      </section>
      <section className="people-section section" data-motion-section>
        <div>
          <h2 data-reveal>
            {c("our-story.f7a7e1cb9eb", "Come for the cars.")}
            <br />
            <span className="gold">
              {c("our-story.f5bbc129e35", "Stay for the people.")}
            </span>
          </h2>
          <p>
            {c(
              "our-story.facd966c23d",
              "Before you visit, spend a few minutes with the team. A look at the showroom, the daily life, and what keeps us coming back.",
            )}
          </p>
          <div className="social-links">
            <a href={site.youtube} target="_blank" rel="noreferrer">
              {c("our-story.fec1036b1db", "ON YOUTUBE ")}
              <ArrowUpRight size={16} />
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              {c("our-story.fd8411e44dd", "ON INSTAGRAM ")}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Film />
      </section>
      <Visit />
      <Motion />
    </>
  );
}
