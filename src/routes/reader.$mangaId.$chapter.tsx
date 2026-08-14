import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Settings2, ChevronLeft, ChevronRight, Bookmark } from "lucide-react";
import { useState } from "react";

import { getManga } from "@/lib/manga";

export const Route = createFileRoute("/reader/$mangaId/$chapter")({
  loader: ({ params }) => {
    const manga = getManga(params.mangaId);
    if (!manga) throw notFound();
    return { manga, chapter: Number(params.chapter) };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.manga.title} Ch. ${loaderData.chapter} — Inkfeed Reader`
      : "Reader — Inkfeed";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: "Distraction-free vertical manga reader with page progress and quick chapter navigation.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "Distraction-free vertical manga reader with page progress and chapter navigation.",
        },
      ],
    };
  },
  component: ReaderPage,
});

const PAGES = 12;

function ReaderPage() {
  const { manga, chapter } = Route.useLoaderData();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [chromeVisible, setChromeVisible] = useState(true);

  const go = (delta: number) => {
    const next = chapter + delta;
    if (next < 1 || next > manga.chapters.length) return;
    setPage(1);
    navigate({
      to: "/reader/$mangaId/$chapter",
      params: { mangaId: manga.id, chapter: String(next) },
    });
  };

  return (
    <div className="min-h-screen bg-black">
      {chromeVisible && (
        <header className="fixed inset-x-0 top-0 z-20 flex items-center gap-3 bg-background/90 px-3 py-2 backdrop-blur">
          <Link
            to="/manga/$mangaId"
            params={{ mangaId: manga.id }}
            aria-label="Back to series"
            className="rounded-full p-2 text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{manga.title}</p>
            <p className="truncate text-xs text-muted-foreground">Chapter {chapter}</p>
          </div>
          <button aria-label="Bookmark" className="rounded-full p-2 text-muted-foreground">
            <Bookmark className="h-5 w-5" />
          </button>
          <button aria-label="Reader settings" className="rounded-full p-2 text-muted-foreground">
            <Settings2 className="h-5 w-5" />
          </button>
        </header>
      )}

      <button
        onClick={() => setChromeVisible((v) => !v)}
        className="mx-auto block w-full max-w-2xl cursor-pointer py-14"
        aria-label="Toggle reader controls"
      >
        <div className="space-y-1">
          {Array.from({ length: PAGES }, (_, i) => (
            <ReaderPagePanel key={i} index={i + 1} hue={manga.hue} chapter={chapter} />
          ))}
        </div>
      </button>

      {chromeVisible && (
        <footer className="fixed inset-x-0 bottom-0 z-20 bg-background/90 px-3 py-2 backdrop-blur">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <button
              onClick={() => go(1)}
              aria-label="Previous chapter"
              className="rounded-full p-2 text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <input
              type="range"
              min={1}
              max={PAGES}
              value={page}
              onChange={(e) => setPage(Number(e.target.value))}
              aria-label="Page"
              className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
            />
            <span className="w-12 text-center text-xs tabular-nums text-muted-foreground">
              {page}/{PAGES}
            </span>
            <button
              onClick={() => go(-1)}
              aria-label="Next chapter"
              className="rounded-full p-2 text-muted-foreground hover:text-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}

function ReaderPagePanel({ index, hue, chapter }: { index: number; hue: number; chapter: number }) {
  return (
    <div
      className="relative flex aspect-[2/3] w-full items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(${140 + index * 7}deg, oklch(0.3 0.08 ${hue}), oklch(0.14 0.03 ${(hue + 60) % 360}))`,
      }}
    >
      <div
        className="absolute inset-6 rounded-sm border border-foreground/10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 26px)",
        }}
      />
      <span className="relative text-xs font-medium tracking-widest text-foreground/40">
        CH {chapter} · PAGE {index}
      </span>
    </div>
  );
}