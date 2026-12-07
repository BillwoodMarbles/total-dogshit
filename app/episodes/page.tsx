import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { EpisodeCard } from "../components/EpisodeCard";
import { notFound } from "next/navigation";
import { getEpisodes } from "@/lib/episodes";

const PER_PAGE = 12;

// Always read Greenroom live.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Episodes | Total Dogshit",
  description: "Every episode of Total Dogshit, and whether the crew called it Good or Total Dogshit.",
};

export default async function EpisodesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const all = await getEpisodes();
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const raw = (await searchParams).page;
  const page = raw === undefined ? 1 : Number(raw);
  if (!Number.isInteger(page) || page < 1 || page > pages) notFound();
  const episodes = all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const rated = all.filter((e) => e.good + e.total_dogshit > 0);
  const dogshit = rated.filter((e) => e.total_dogshit > e.good).length;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b-8 border-charcoal bg-navy px-4 py-16 text-white md:px-8">
          <div className="absolute right-[-55px] top-[-70px] z-0 opacity-20 motion-safe:animate-[spin_100s_linear_infinite] md:right-[-100px] md:top-[-130px]">
            <Image src="/flower-white.webp" alt="" width={400} height={400} className="h-[300px] w-[300px] md:h-[400px] md:w-[400px]" />
          </div>
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <h2 className="text-5xl font-bold uppercase tracking-tight md:text-6xl">Episodes</h2>
            {rated.length > 0 && (
              <p className="mt-4 text-xl font-medium md:text-2xl">
                The crew called {dogshit} of {rated.length} rated episode{rated.length === 1 ? "" : "s"} Total Dogshit.
              </p>
            )}
          </div>
        </section>

        <section className="px-4 py-12 md:px-8">
          {all.length === 0 ? (
            <p className="text-center text-xl text-charcoal">Episodes are loading backstage. Check back in a minute.</p>
          ) : (
            <ul className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {episodes.map((e) => <EpisodeCard key={e.id} episode={e} />)}
            </ul>
          )}
          {pages > 1 && <Pagination page={page} pages={pages} />}
        </section>
      </main>
      <Footer />
    </div>
  );
}

const pageHref = (n: number) => (n === 1 ? "/episodes" : `/episodes?page=${n}`);
const box = "flex h-12 min-w-12 items-center justify-center border-4 border-charcoal px-3 font-anchor text-xl font-bold uppercase";

function Pagination({ page, pages }: { page: number; pages: number }) {
  return (
    <nav aria-label="Episode pages" className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-center gap-3">
      {page > 1 && (
        <Link href={pageHref(page - 1)} className={`${box} bg-white text-charcoal shadow-[4px_4px_0px_0px_rgba(19,19,19,1)] hover:bg-yellow`}>
          ← Newer
        </Link>
      )}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${box} bg-charcoal text-yellow`}>{n}</span>
        ) : (
          <Link key={n} href={pageHref(n)} className={`${box} bg-white text-charcoal shadow-[4px_4px_0px_0px_rgba(19,19,19,1)] hover:bg-yellow`}>
            {n}
          </Link>
        ),
      )}
      {page < pages && (
        <Link href={pageHref(page + 1)} className={`${box} bg-white text-charcoal shadow-[4px_4px_0px_0px_rgba(19,19,19,1)] hover:bg-yellow`}>
          Older →
        </Link>
      )}
    </nav>
  );
}
