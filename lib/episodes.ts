// Episodes come from Greenroom (Supabase) through its public, read-only episode feed.
// The publishable key is meant to be public; the database only exposes this one function to it.
const SUPABASE_URL = process.env.GREENROOM_SUPABASE_URL ?? "https://xicotmlkhvfuixrbnjdo.supabase.co";
const SUPABASE_KEY = process.env.GREENROOM_PUBLISHABLE_KEY ?? "sb_publishable_xihkAi836Yv_kVZEgZ4aBQ_FstMjhtj";
const SHOW = "total-dogshit";

export const REVALIDATE_SECONDS = 300;

export type Verdict = "good" | "total_dogshit";

export type Episode = {
  id: string;
  number: number | null;
  title: string;
  description: string | null;
  release_at: string | null;
  youtube_video_id: string | null;
  thumbnail_path: string | null;
  spotify_url: string | null;
  apple_url: string | null;
  audio_url: string | null;
  hosts: { name: string; verdict: Verdict | null }[];
  good: number;
  total_dogshit: number;
  patron_good: number;
  patron_dogshit: number;
};

export async function getEpisodes(): Promise<Episode[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/episode_feed`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ brand_slug: SHOW }),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["episodes"] },
    });
    if (!res.ok) throw new Error(`Episode feed answered ${res.status}`);
    return (await res.json()) as Episode[];
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function getEpisode(slug: string) {
  const all = await getEpisodes();
  const i = all.findIndex((e) => episodeSlug(e) === slug);
  if (i < 0) return null;
  // the list is newest first
  return { episode: all[i], newer: all[i - 1] ?? null, older: all[i + 1] ?? null };
}

export const episodeSlug = (e: Pick<Episode, "number" | "id">) => (e.number != null ? String(e.number) : e.id);

/** "Walk Hard | Total Dogsh*t - Ep. 38" -> "Walk Hard" */
export function shortTitle(title: string) {
  const at = title.lastIndexOf(" | ");
  return at > 0 ? title.slice(0, at).trim() : title;
}

export const thumbnailUrl = (path: string | null) =>
  path ? `${SUPABASE_URL}/storage/v1/object/public/thumbnails/${path}` : null;

/** The crew's overall call: majority of the hosts who rated it. */
export function overall(e: Pick<Episode, "good" | "total_dogshit">): Verdict | "split" | null {
  if (e.good + e.total_dogshit === 0) return null;
  if (e.good === e.total_dogshit) return "split";
  return e.good > e.total_dogshit ? "good" : "total_dogshit";
}

export function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", year: "numeric" }).format(new Date(iso));
}
