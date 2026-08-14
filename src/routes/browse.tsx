import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Globe } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { CoverArt } from "@/components/CoverArt";
import { BROWSE_SOURCES, MANGA } from "@/lib/manga";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: "Browse Sources — Inkfeed Manga Reader" },
      {
        name: "description",
        content: "Browse installed manga sources and discover popular new series to add to your library.",
      },
      { property: "og:title", content: "Browse Sources — Inkfeed Manga Reader" },
      {
        property: "og:description",
        content: "Browse installed sources and discover popular new series.",
      },
    ],
  }),
  component: BrowsePage,
});

function BrowsePage() {
  return (
    <AppShell
      title="Browse"
      actions={
        <button aria-label="Global search" className="rounded-full p-2 hover:bg-secondary">
          <Search className="h-[18px] w-[18px]" />
        </button>
      }
    >
      <h2 className="pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Installed sources
      </h2>
      <ul className="mb-7 space-y-1">
        {BROWSE_SOURCES.map((s) => (
          <li
            key={s.name}
            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/60"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-md text-foreground"
              style={{ background: `oklch(0.4 0.14 ${s.hue})` }}
            >
              <Globe className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.lang}</p>
            </div>
            <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
              Latest
            </span>
          </li>
        ))}
      </ul>

      <h2 className="pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Popular right now
      </h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {MANGA.slice(2, 8).map((m) => (
          <Link key={m.id} to="/manga/$mangaId" params={{ mangaId: m.id }}>
            <CoverArt title={m.title} hue={m.hue} className="aspect-[2/3] w-full" />
            <p className="mt-1 line-clamp-2 text-[11px] font-medium leading-tight text-muted-foreground">
              {m.title}
            </p>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}