import type { Episode } from "@/lib/episodes";
import { overall } from "@/lib/episodes";

const STAMP = {
  good: { label: "Good", className: "bg-sky text-charcoal" },
  total_dogshit: { label: "Total Dogshit", className: "bg-coral text-charcoal" },
  split: { label: "Split Decision", className: "bg-yellow text-charcoal" },
} as const;

/** The crew's overall call, as a stamp. */
export function VerdictStamp({ episode, size = "md", onCoral = false }: { episode: Episode; size?: "md" | "lg"; onCoral?: boolean }) {
  const v = overall(episode);
  if (!v) return null;
  // a coral stamp would vanish on a coral section, so flip it there
  const s = onCoral && v === "total_dogshit" ? { ...STAMP[v], className: "bg-charcoal text-coral" } : STAMP[v];
  return (
    <span
      className={`inline-block -rotate-3 border-4 border-charcoal font-anchor font-bold uppercase tracking-tight shadow-[4px_4px_0px_0px_rgba(19,19,19,1)] ${s.className} ${
        size === "lg" ? "px-4 py-2 text-2xl md:text-3xl" : "px-2 py-0.5 text-sm"
      }`}
    >
      {s.label}
    </span>
  );
}

/** Each host's verdict. */
export function HostVerdicts({ episode }: { episode: Episode }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {episode.hosts.map((h) => (
        <li key={h.name} className="border-4 border-charcoal bg-white p-3 text-center shadow-[4px_4px_0px_0px_rgba(19,19,19,1)]">
          <p className="font-anchor text-xl font-bold uppercase text-charcoal">{h.name}</p>
          <p
            className={`mt-1 text-sm font-bold uppercase ${
              h.verdict === "good" ? "text-navy" : h.verdict === "total_dogshit" ? "text-coral" : "text-zinc-400"
            }`}
          >
            {h.verdict === "good" ? "Good" : h.verdict === "total_dogshit" ? "Total Dogshit" : "No verdict"}
          </p>
        </li>
      ))}
    </ul>
  );
}
