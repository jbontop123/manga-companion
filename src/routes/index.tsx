import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Filter, LayoutGrid } from "lucide-react";
import { useState } from "react";

import { AppShell } from "@/components/AppShell";
import { CoverArt } from "@/components/CoverArt";
import { MANGA } from "@/lib/manga";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Library — Inkfeed Manga Reader" },
      {
        name: "description",
        content:
          "Your offline manga library: track unread chapters, downloads and reading progress in one dark, focused reader.",
      },
      { property: "og:title", content: "Library — Inkfeed Manga Reader" },
      {
        property: "og:description",
        content: "Track unread chapters, downloads and reading progress in one focused manga reader.",
      },
    ],
  }),
  component: LibraryPage,
});

const CATEGORIES = ["Reading", "Plan to Read", "Completed"] as const;

function LibraryPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Reading");
  const items = MANGA.filter((m) => m.categories.includes(category));

  return (
    <AppShell
      title="Library"
      actions={
        <>
          <IconButton label="Search library">
            <Search className="h-[18px] w-[18px]" />
          </IconButton>
          <IconButton label="Filter">
            <Filter className="h-[18px] w-[18px]" />
          </IconButton>
          <IconButton label="Display mode">
            <LayoutGrid className="h-[18px] w-[18px]" />
          </IconButton>
        </>
      }
      subheader={
        <div className="flex gap-6 overflow-x-auto px-4">
          {CATEGORIES.map((c) => {
            const count = MANGA.filter((m) => m.categories.includes(c)).length;
            const active = c === category;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`relative whitespace-nowrap pb-2.5 text-sm font-medium transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c} <span className="text-xs opacity-70">{count}</span>
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {items.map((m) => (
          <Link
            key={m.id}
            to="/manga/$mangaId"
            params={{ mangaId: m.id }}
            className="group block"
          >
            <div className="relative">
              <CoverArt title={m.title} hue={m.hue} className="aspect-[2/3] w-full" />
              <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              {m.unread > 0 && (
                <span className="absolute left-1.5 top-1.5 rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                  {m.unread}
                </span>
              )}
              {m.downloaded > 0 && (
                <span className="absolute right-1.5 top-1.5 rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                  {m.downloaded}
                </span>
              )}
              <p className="absolute inset-x-1.5 bottom-1.5 line-clamp-2 text-[11px] font-semibold leading-tight text-foreground">
                {m.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
      {items.length === 0 && (
        <p className="py-20 text-center text-sm text-muted-foreground">
          Nothing in this category yet.
        </p>
      )}
    </AppShell>
  );
}

function IconButton({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      aria-label={label}
      className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
    >
      {children}
    </button>
  );
}
