import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import { Footer } from "../../components/Footer";
import { Player } from "../../components/Player";
import { HostVerdicts, VerdictStamp } from "../../components/Verdict";
import { PlatformLinks } from "../../components/PlatformLinks";
import { episodeSlug, formatDate, getEpisode, shortTitle, thumbnailUrl } from "@/lib/episodes";

// Always read Greenroom live.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const found = await getEpisode((await params).slug);
  if (!found) return { title: "Episode not found | Total Dogshit" };
  const { episode } = found;
  const thumb = thumbnailUrl(episode.thumbnail_path);
  return {
    title: `${shortTitle(episode.title)}${episode.movie ? ` (${episode.movie})` : ""} | Total Dogshit${episode.number != null ? ` Ep. ${episode.number}` : ""}`,
    description: episode.description?.split("\n")[0]?.slice(0, 200) ?? undefined,
    openGraph: thumb ? { images: [{ url: thumb, width: 1280, height: 720 }] } : undefined,
  };
}

export default async function EpisodePage({ params }: { params: Promise<{ slug: string }> }) {
  const found = await getEpisode((await params).slug);
  if (!found) notFound();
  const { episode: e, newer, older } = found;
  const rated = e.good + e.total_dogshit > 0;
  const patrons = e.patron_good + e.patron_dogshit;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans">
      <Header />
      <main className="flex-1">
        <section className="border-b-8 border-charcoal bg-coral px-4 py-10 md:px-8">
          <div className="mx-auto max-w-4xl">
            <Link href="/episodes" className="font-bold uppercase text-charcoal hover:underline">← All episodes</Link>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {e.number != null && <span className="border-4 border-charcoal bg-yellow px-2 font-anchor text-xl font-bold text-charcoal">Ep. {e.number}</span>}
              <span className="font-bold text-charcoal">{formatDate(e.release_at)}</span>
            </div>
            <h2 className="mt-3 text-4xl font-bold uppercase leading-none tracking-tight text-charcoal md:text-6xl">{shortTitle(e.title)}</h2>
            {e.movie && <p className="mt-3 text-2xl font-bold text-zinc-100 md:text-3xl">{e.movie}</p>}
          </div>
        </section>

        <section className="px-4 py-10 md:px-8">
          <div className="mx-auto grid max-w-4xl gap-10">
            <Player youtubeId={e.youtube_video_id} audioUrl={e.audio_url} thumbnail={thumbnailUrl(e.thumbnail_path)} title={shortTitle(e.title)} />
            <PlatformLinks episode={e} />

            <div className="border-4 border-charcoal bg-white p-6 shadow-[6px_6px_0px_0px_rgba(19,19,19,1)]">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-anchor text-3xl font-bold uppercase tracking-tight text-charcoal">The Verdict</h3>
                <VerdictStamp episode={e} size="lg" />
              </div>
              {rated ? <HostVerdicts episode={e} /> : <p className="text-lg text-zinc-600">The crew hasn&apos;t ruled on this one yet.</p>}
              {patrons > 0 && (
                <p className="mt-5 font-medium text-charcoal">
                  Patrons say: {e.patron_good} Good · {e.patron_dogshit} Total Dogshit
                </p>
              )}
            </div>

            {e.description && (
              <div>
                <h3 className="mb-3 font-anchor text-2xl font-bold uppercase tracking-tight text-charcoal">About this episode</h3>
                <p className="whitespace-pre-line text-lg leading-relaxed text-zinc-800">{e.description}</p>
              </div>
            )}

            <nav className="flex justify-between gap-4 border-t-4 border-charcoal pt-6 font-bold uppercase text-charcoal">
              {older ? <Link href={`/episodes/${episodeSlug(older)}`} className="hover:text-coral">← {older.number != null ? `Ep. ${older.number}` : "Older"}</Link> : <span />}
              {newer && <Link href={`/episodes/${episodeSlug(newer)}`} className="hover:text-coral">{newer.number != null ? `Ep. ${newer.number}` : "Newer"} →</Link>}
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
