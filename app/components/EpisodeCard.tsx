import Image from "next/image";
import Link from "next/link";
import type { Episode } from "@/lib/episodes";
import { episodeSlug, formatDate, shortTitle, thumbnailUrl } from "@/lib/episodes";
import { VerdictStamp } from "./Verdict";
import { PlatformLinks } from "./PlatformLinks";

export function EpisodeCard({ episode: e }: { episode: Episode }) {
  const thumb = thumbnailUrl(e.thumbnail_path);
  return (
    <li className="flex flex-col border-4 border-charcoal bg-white shadow-[6px_6px_0px_0px_rgba(19,19,19,1)]">
      <Link href={`/episodes/${episodeSlug(e)}`} className="group relative block aspect-video overflow-hidden border-b-4 border-charcoal bg-charcoal">
        {thumb && <Image src={thumb} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />}
        {e.number != null && (
          <span className="absolute left-2 top-2 border-4 border-charcoal bg-yellow px-2 font-anchor text-lg font-bold text-charcoal">Ep. {e.number}</span>
        )}
        <span className="absolute bottom-3 right-3"><VerdictStamp episode={e} /></span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Link href={`/episodes/${episodeSlug(e)}`} className="hover:text-coral">
          <h3 className="font-anchor text-2xl font-bold uppercase leading-tight tracking-tight text-charcoal">{shortTitle(e.title)}</h3>
          {e.movie && <p className="mt-1 font-bold text-zinc-500">{e.movie}</p>}
        </Link>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-sm font-medium text-zinc-600">{formatDate(e.release_at)}</span>
          <PlatformLinks episode={e} compact />
        </div>
      </div>
    </li>
  );
}
