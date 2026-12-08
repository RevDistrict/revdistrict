"use client";
import { useContent } from "@/content/provider";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function DistrictCarousel() {
  const c = useContent();

  const frames = [
    {
      image: c("district-carousel.f4f43330fd8", "/images/district-detail.webp"),
      title: c("district-carousel.f2617fce867", "Every detail matters."),
      label: c("district-carousel.f3bffccb6e2", "THE CARE BEHIND THE CARS"),
    },
    {
      image: c(
        "district-carousel.fc6ebbad247",
        "/images/district-interior.webp",
      ),
      title: c("district-carousel.f9863a43edd", "Make room for what’s next."),
      label: c("district-carousel.f97e5760a5e", "A NEW PERSPECTIVE"),
    },
    {
      image: c("district-carousel.f6c958d58b1", "/images/district-bmw.webp"),
      title: c("district-carousel.f159bf63873", "A new chapter starts here."),
      label: c("district-carousel.fb8097ce2f3", "YOUR NEXT POSSIBILITY"),
    },
  ];

  const [active, setActive] = useState(0);
  const frame = frames[active];
  return (
    <div
      className="district-carousel"
      role="region"
      aria-label={c("district-carousel.fa016b08d6f", "Life at RevDistrict")}
      aria-roledescription="carousel"
    >
      <div className="district-carousel-frame" data-image-reveal>
        <img
          key={frame.image}
          src={frame.image}
          width="800"
          height="500"
          alt={frame.title}
          loading="lazy"
        />
        <span className="mono">{frame.label}</span>
      </div>
      <div className="district-carousel-caption">
        <p aria-live="polite">{frame.title}</p>
        <div>
          <button
            className="icon-button"
            aria-label={c(
              "district-carousel.fa64058b99f",
              "Previous district photo",
            )}
            onClick={() =>
              setActive((active + frames.length - 1) % frames.length)
            }
          >
            <ArrowLeft size={18} />
          </button>
          <button
            className="icon-button"
            aria-label={c(
              "district-carousel.f823a2f3484",
              "Next district photo",
            )}
            onClick={() => setActive((active + 1) % frames.length)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
