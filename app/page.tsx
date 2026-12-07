import Image from "next/image";
import Link from "next/link";
import { Footer } from "./components/Footer";
import Header from "./components/Header";
import { Player } from "./components/Player";
import { PlatformLinks } from "./components/PlatformLinks";
import { VerdictStamp } from "./components/Verdict";
import { EpisodeCard } from "./components/EpisodeCard";
import { episodeSlug, formatDate, getEpisodes, shortTitle, thumbnailUrl } from "@/lib/episodes";

// Always read Greenroom live.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [latest, ...rest] = await getEpisodes();
  const recent = rest.slice(0, 3);
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-charcoal">
      <Header />
      <main className="flex-1">
        <section
          className="bg-navy text-white py-20 border-b-8 border-charcoal px-4 md:px-8 relative overflow-hidden"
          id="suggest-a-movie"
        >
          <div className="flex items-center justify-center absolute top-[-70px] right-[-55px] md:top-[-130px] md:right-[-100px] z-0 opacity-20 motion-safe:animate-[spin_100s_linear_infinite]">
            <Image
              src="/flower-white.webp"
              alt="Flower"
              width={400}
              height={400}
              className="w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
            />
          </div>
          <h2 className="mb-8 text-center text-5xl font-bold text-white uppercase tracking-tight">
            Suggest a Movie!
          </h2>
          <p className="text-center text-2xl text-white font-medium max-w-2xl mx-auto">
            Got a movie you want to see reviewed? Submit it here to be entered
            into our monthly audience pick!
          </p>

          <div className="flex justify-center mt-8">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfOVjUjuFaCsjX0TAnUqd9C-5gRKqmxxtc7-W402jpEYN-YKw/viewform"
              className="group relative inline-flex items-center justify-center bg-yellow text-charcoal px-8 py-4 rounded-xl text-2xl font-anchor font-bold border-4 border-charcoal shadow-[6px_6px_0px_0px_rgba(19,19,19,1)] hover:shadow-[8px_8px_0px_0px_rgba(19,19,19,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-[2px_2px_0px_0px_rgba(19,19,19,1)] active:translate-x-[4px] active:translate-y-[4px] transition-all duration-150 ease-out focus:outline-none uppercase tracking-wide"
              target="_blank"
              rel="noopener noreferrer"
            >
              Submit a Movie
            </a>
          </div>
        </section>

        {latest && (
          <section className="relative overflow-hidden border-b-8 border-charcoal bg-coral px-4 py-20 md:px-8" id="latest-episode">
            <div className="absolute left-[-125px] top-[-150px] z-0 opacity-30 motion-safe:animate-[spin-reverse_100s_linear_infinite]">
              <Image src="/flower-white.webp" alt="" width={500} height={500} />
            </div>
            <div className="relative z-10 mx-auto grid max-w-4xl gap-8">
              <h2 className="text-center text-5xl font-bold uppercase tracking-tight text-charcoal">Latest Episode</h2>
              <div className="grid gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {latest.number != null && (
                    <span className="border-4 border-charcoal bg-yellow px-2 font-anchor text-xl font-bold text-charcoal">Ep. {latest.number}</span>
                  )}
                  <span className="font-bold text-charcoal">{formatDate(latest.release_at)}</span>
                  <span className="ml-auto"><VerdictStamp episode={latest} onCoral /></span>
                </div>
                <Link href={`/episodes/${episodeSlug(latest)}`} className="hover:underline">
                  <h3 className="font-anchor text-3xl font-bold uppercase leading-none tracking-tight text-charcoal md:text-5xl">{shortTitle(latest.title)}</h3>
                </Link>
              </div>
              <Player youtubeId={latest.youtube_video_id} audioUrl={latest.audio_url} thumbnail={thumbnailUrl(latest.thumbnail_path)} title={shortTitle(latest.title)} />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <PlatformLinks episode={latest} />
                <Link href={`/episodes/${episodeSlug(latest)}`} className="font-bold uppercase text-charcoal hover:underline">
                  Verdict and details →
                </Link>
              </div>
            </div>
          </section>
        )}

        {recent.length > 0 && (
          <section className="border-b-8 border-charcoal bg-zinc-50 px-4 py-20 md:px-8" id="recent-episodes">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-12 text-center text-5xl font-bold uppercase tracking-tight text-charcoal">More Episodes</h2>
              <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {recent.map((e) => <EpisodeCard key={e.id} episode={e} />)}
              </ul>
              <div className="mt-12 flex justify-center">
                <Link
                  href="/episodes"
                  className="inline-flex items-center justify-center rounded-xl border-4 border-charcoal bg-yellow px-8 py-4 font-anchor text-2xl font-bold uppercase tracking-wide text-charcoal shadow-[6px_6px_0px_0px_rgba(19,19,19,1)] transition-all duration-150 ease-out hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_0px_rgba(19,19,19,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0px_0px_rgba(19,19,19,1)]"
                >
                  All Episodes
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
