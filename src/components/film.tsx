"use client";
import { useContent } from "@/content/provider";
import { editableSite, editableFilms } from "@/content/shared";

import * as Dialog from "@radix-ui/react-dialog";
import { Play, X, ArrowUpRight } from "lucide-react";
import { films } from "@/lib/media";
export function Film({
  kind = "welcome",
  className = "",
}: {
  kind?: keyof typeof films;
  className?: string;
}) {
  const c = useContent();
  const site = editableSite(c);
  const filmContent = editableFilms(c);

  const film = filmContent[kind];
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          className={`film-card ${className}`}
          aria-label={c("film.play_title", "Play {0}", [film.title])}
        >
          <img
            src={film.poster}
            alt={c(
              "film.fc904d9df6f",
              "The RevDistrict team behind the scenes",
            )}
            width="1200"
            height="800"
            loading="lazy"
          />
          <div className="film-scrim" />
          <span className="film-play">
            <Play size={24} fill="currentColor" />
          </span>
          <span className="film-caption">
            <span className="mono">
              {c("film.faf91184c1d", "MEET THE PEOPLE")}
            </span>
            <strong>{film.title}</strong>
            <span className="mono">
              {c("film.f3ac0565700", "WATCH THE FILM ")}
              <ArrowUpRight size={16} />
            </span>
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="film-dialog">
          <Dialog.Close asChild>
            <button
              className="icon-button dialog-close"
              aria-label={c("film.faafc93ed40", "Close film")}
            >
              <X />
            </button>
          </Dialog.Close>
          <Dialog.Title>{film.title}</Dialog.Title>
          <Dialog.Description>{film.caption}</Dialog.Description>
          <video
            src={film.src}
            poster={film.poster}
            controls
            autoPlay
            muted={false}
            playsInline
            preload="metadata"
          />
          <a
            href={site.youtube}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            {c("film.f35a9b38400", "Watch more on YouTube ")}
            <ArrowUpRight size={16} />
          </a>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
