"use client";
import { useState } from "react";
import Image from "next/image";

type Props = { youtubeId: string | null; audioUrl: string | null; thumbnail: string | null; title: string };

/** Watch on the page (YouTube) or listen (podcast audio). The YouTube player only loads once you press play. */
export function Player({ youtubeId, audioUrl, thumbnail, title }: Props) {
  const [mode, setMode] = useState<"watch" | "listen">(youtubeId ? "watch" : "listen");
  const [playing, setPlaying] = useState(false);
  if (!youtubeId && !audioUrl) return null;

  const tab = (m: "watch" | "listen", label: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      className={`border-4 border-charcoal px-4 py-1 font-anchor text-lg font-bold uppercase ${
        mode === m ? "bg-charcoal text-yellow" : "bg-white text-charcoal hover:bg-yellow"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      {youtubeId && audioUrl && (
        <div className="mb-3 flex gap-2">
          {tab("watch", "Watch")}
          {tab("listen", "Listen")}
        </div>
      )}
      <div className="overflow-hidden border-8 border-charcoal bg-charcoal shadow-[8px_8px_0px_0px_rgba(19,19,19,1)]">
        {mode === "watch" && youtubeId ? (
          <div className="relative aspect-video">
            {playing ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${title}`}>
                {thumbnail && <Image src={thumbnail} alt="" fill sizes="(max-width: 768px) 100vw, 896px" className="object-cover" priority />}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-charcoal bg-yellow shadow-[4px_4px_0px_0px_rgba(19,19,19,1)] transition-transform group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="ml-1 h-10 w-10 text-charcoal" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-4 bg-yellow p-4">
            {thumbnail && (
              <div className="relative hidden aspect-video w-40 shrink-0 border-4 border-charcoal sm:block">
                <Image src={thumbnail} alt="" fill sizes="160px" className="object-cover" />
              </div>
            )}
            <audio controls preload="none" src={audioUrl ?? undefined} className="w-full">
              Your browser can&apos;t play this here. Try Spotify or Apple Podcasts below.
            </audio>
          </div>
        )}
      </div>
    </div>
  );
}
