import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Trash2 } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { CoverArt } from "@/components/CoverArt";
import { HISTORY } from "@/lib/manga";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "History — Inkfeed Manga Reader" },
      {
        name: "description",
        content: "Pick up where you left off with a timeline of every chapter you have read.",
      },
      { property: "og:title", content: "History — Inkfeed Manga Reader" },
      {
        property: "og:description",
        content: "A timeline of every chapter you have read, ready to resume.",
      },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <AppShell
      title="History"
      actions={
        <button aria-label="Search history" className="rounded-full p-2 hover:bg-secondary">
          <Search className="h-[18px] w-[18px]" />
        </button>
      }
    >
      <ul className="space-y-1">
        {HISTORY.map(({ manga, chapter, readAt }) => (
          <li key={manga.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-secondary/60">
            <Link
              to="/manga/$mangaId"
              params={{ mangaId: manga.id }}
              className="flex min-w-0 flex-1 items-center gap-3"
            >
              <CoverArt title={manga.title} hue={manga.hue} className="h-16 w-11 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{manga.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  Ch. {chapter.number} · {readAt}
                </p>
              </div>
            </Link>
            <button aria-label="Remove" className="rounded-full p-2 text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}