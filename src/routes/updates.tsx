import { createFileRoute, Link } from "@tanstack/react-router";
import { RefreshCw, Download, BookOpen } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { CoverArt } from "@/components/CoverArt";
import { UPDATES } from "@/lib/manga";

export const Route = createFileRoute("/updates")({
  head: () => ({
    meta: [
      { title: "Updates — Inkfeed Manga Reader" },
      {
        name: "description",
        content: "New chapters released across every series in your Inkfeed manga library.",
      },
      { property: "og:title", content: "Updates — Inkfeed Manga Reader" },
      {
        property: "og:description",
        content: "New chapters released across every series in your library.",
      },
    ],
  }),
  component: UpdatesPage,
});

function UpdatesPage() {
  return (
    <AppShell
      title="Updates"
      actions={
        <button
          aria-label="Refresh"
          className="rounded-full p-2 transition-colors hover:bg-secondary hover:text-foreground"
        >
          <RefreshCw className="h-[18px] w-[18px]" />
        </button>
      }
    >
      <p className="pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Today
      </p>
      <ul className="space-y-1">
        {UPDATES.map(({ manga, chapter }) => (
          <li key={`${manga.id}-${chapter.number}`}>
            <Link
              to="/reader/$mangaId/$chapter"
              params={{ mangaId: manga.id, chapter: String(chapter.number) }}
              className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/60"
            >
              <CoverArt title={manga.title} hue={manga.hue} className="h-16 w-11 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{manga.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  Ch. {chapter.number} · {chapter.scanlator}
                </p>
              </div>
              <span className="rounded-full p-2 text-muted-foreground">
                <Download className="h-4 w-4" />
              </span>
              <span className="rounded-full p-2 text-primary">
                <BookOpen className="h-4 w-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}