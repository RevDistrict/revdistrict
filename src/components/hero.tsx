"use client";
import { useContent } from "@/content/provider";

import { useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Pause,
  Play,
  ArrowUpRight,
  CarFront,
  HandCoins,
  KeyRound,
} from "lucide-react";
import { useFilmPlayback } from "./use-film-playback";

export function Hero() {
  const c = useContent();

  const services = [
    {
      title: c("hero.fb0654631cf", "Explore inventory"),
      detail: c("hero.f94b3383f59", "Find your next drive"),
      href: c("hero.f6ffec7488a", "/inventory"),
      icon: CarFront,
    },
    {
      title: c("hero.f7240ef218b", "Financing"),
      detail: c("hero.f5ec99587e2", "A plan that fits you"),
      href: c("hero.fd41343fc84", "/financing"),
      icon: HandCoins,
    },
    {
      title: c("hero.f35403952f9", "Consignment"),
      detail: c("hero.f02d51c1d2a", "We sell your car for you"),
      href: c("hero.f77ae744ed3", "/consignment"),
      icon: KeyRound,
    },
  ];

  const { root, video, playing, toggle: togglePlayback } = useFilmPlayback();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
        timeline
          .to(".hero-media", { yPercent: 13, scale: 1.08, ease: "none" }, 0)
          .to(".hero-copy", { y: 105, ease: "none" }, 0)
          .to(".hero-side-note", { y: -65, ease: "none" }, 0);
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, [root]);
  return (
    <section
      ref={root}
      className="hero"
      aria-label={c("hero.f37e5943750", "Welcome to RevDistrict")}
    >
      <div className="hero-media" aria-hidden="true">
        <video
          ref={video}
          poster={c("hero.f2d4bb26a3d", "/images/hero-film-poster.webp")}
          muted
          loop
          playsInline
          preload="none"
          onTimeUpdate={() => {
            const time = video.current?.currentTime || 0;
            root.current?.style.setProperty(
              "--reel-progress",
              `${time / (video.current?.duration || 1)}`,
            );
          }}
        >
          <source
            src={c("hero.fdf1895bf85", "/video/district-hero-mobile.mp4")}
            media="(max-width: 700px)"
            type="video/mp4"
          />
          <source
            src={c("hero.f557e77f182", "/video/district-hero.mp4")}
            type="video/mp4"
          />
        </video>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />{" "}
          {c("hero.f54d1567598", " GOOD CARS. REAL PEOPLE.")}
        </p>
        <h1>
          {c("hero.f873afc27d1", "For the love")}
          <br />
          <span data-sheen>{c("hero.f59e9120a89", "of the drive.")}</span>
        </h1>
        <div className="hero-intro">
          <p>
            {c(
              "hero.fe924b60112",
              "A car you love. People you’ll actually like. ",
            )}
            <br />
            {c(
              "hero.ff17ffc14a8",
              "Welcome to a different kind of dealership.",
            )}
          </p>
        </div>
      </div>
      <span className="hero-side-note mono">
        {c("hero.fa2b6d0d000", "REVDISTRICT / MIDVALE, UTAH")}
      </span>
      <div className="hero-bottom">
        <nav
          className="hero-services"
          id="your-next-move"
          aria-label={c("hero.f6da9f36f00", "Choose your next move")}
        >
          {services.map(({ title, detail, href, icon: Icon }) => (
            <Link href={href} key={href}>
              <Icon
                className="hero-service-icon"
                size={28}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>
                <strong>{title}</strong>
                <span>{detail}</span>
              </span>
              <ArrowUpRight
                className="hero-service-arrow"
                size={18}
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>
        <div className="hero-film-controls">
          <a
            href={c("hero.fb409c697a9", "#the-district")}
            className="hero-story-link mono"
          >
            {c("hero.fff78ae03e1", "MEET THE DISTRICT ")}
            <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="hero-playback"
            onClick={togglePlayback}
            aria-label={
              playing
                ? c("hero.f896202bbbe", "Pause background film")
                : c("hero.f8d89ac358a", "Play background film")
            }
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </div>
      </div>
      <span className="hero-reel-progress" aria-hidden="true" />
    </section>
  );
}
