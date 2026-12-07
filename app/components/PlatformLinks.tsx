import type { Episode } from "@/lib/episodes";
import { AppleIcon, SpotifyIcon, YouTubeIcon } from "./icons";

const button =
  "inline-flex items-center gap-2 border-4 border-charcoal bg-white px-3 py-2 font-bold uppercase text-charcoal shadow-[4px_4px_0px_0px_rgba(19,19,19,1)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(19,19,19,1)]";

export function PlatformLinks({ episode, compact = false }: { episode: Episode; compact?: boolean }) {
  const links = [
    episode.youtube_video_id && { href: `https://www.youtube.com/watch?v=${episode.youtube_video_id}`, label: "YouTube", Icon: YouTubeIcon },
    episode.spotify_url && { href: episode.spotify_url, label: "Spotify", Icon: SpotifyIcon },
    episode.apple_url && { href: episode.apple_url, label: "Apple Podcasts", Icon: AppleIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof YouTubeIcon }[];

  if (compact) {
    return (
      <ul className="flex items-center gap-3 text-charcoal">
        {links.map(({ href, label, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Listen on ${label}`} className="hover:text-coral">
              <Icon className="h-6 w-6" />
            </a>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className={button}>
            <Icon className="h-5 w-5" /> {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
