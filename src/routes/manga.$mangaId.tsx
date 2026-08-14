import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  Heart,
  Globe,
  MoreVertical,
  Play,
  Download,
  CheckCircle2,
} from "lucide-react";

import { CoverArt } from "@/components/CoverArt";
import { getManga } from "@/lib/manga";

export const Route = createFileRoute("/manga/$mangaId")({
  loader: ({ params }) => {
    const manga = getManga(params.mangaId);
    if (!manga) throw notFound();
    return manga;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Inkfeed` : "Series — Inkfeed";
    const description =
      loaderData?.description ?? "Series details and chapter list in the Inkfeed manga reader.";
    return {
      meta: [
        { title },
        { name: "description", content: description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: description.slice(0, 155) },
      ],
    };
  },
  component: MangaPage,
});

function MangaPage() {
  const manga = Route.useLoaderData();
  const nextChapter =
    [...manga.chapters].reverse().find((c) => !c.read)?.number ?? manga.chapters[0]!.number;

  return (
    <div className="mx-auto min-h-screen max-w-3xl bg-background pb-24">
      <div className="relative">
        <CoverArt title={manga.title} hue={manga.hue} className="h-64 w-full rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
          <Link
            to="/"
            aria-label="Back to library"
            className="rounded-full bg-background/60 p-2 text-foreground backdrop-blur"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex gap-1">
            <button aria-label="Open source" className="rounded-full bg-background/60 p-2 backdrop-blur">
              <Globe className="h-5 w-5" />
            </button>
            <button aria-label="More options" className="rounded-full bg-background/60 p-2 backdrop-blur">
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex gap-4 p-4">
          <CoverArt title={manga.title} hue={manga.hue} className="h-40 w-28 shrink-0 shadow-xl" />
          <div className="min-w-0 flex-1 pb-1">
            <h1 className="text-xl font-bold leading-tight text-foreground">{manga.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{manga.author}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {manga.status} · {manga.source}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 px-4 pt-4">
        <Link
          to="/reader/$mangaId/$chapter"
          params={{ mangaId: manga.id, chapter: String(nextChapter) }}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Play className="h-4 w-4" />
          {manga.unread > 0 ? `Resume Ch. ${nextChapter}` : "Read again"}
        </Link>
        <button
          aria-label="Add to library"
          className="rounded-full border border-border p-2.5 text-primary"
        >
          <Heart className="h-5 w-5 fill-current" />
        </button>
        <button aria-label="Download" className="rounded-full border border-border p-2.5 text-muted-foreground">
          <Download className="h-5 w-5" />
        </button>
      </div>

      <p className="px-4 pt-4 text-sm leading-relaxed text-muted-foreground">{manga.description}</p>

      <div className="flex flex-wrap gap-2 px-4 pt-3">
        {manga.genres.map((g) => (
          <span
            key={g}
            className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
          >
            {g}
          </span>
        ))}
      </div>

      <h2 className="px-4 pb-1 pt-6 text-sm font-semibold text-foreground">
        {manga.chapters.length} chapters
      </h2>
      <ul className="px-2">
        {manga.chapters.slice(0, 30).map((c) => (
          <li key={c.number}>
            <Link
              to="/reader/$mangaId/$chapter"
              params={{ mangaId: manga.id, chapter: String(c.number) }}
              className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-secondary/60"
            >
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-sm font-medium ${
                    c.read ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {c.title}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {c.date} · {c.scanlator}
                </p>
              </div>
              {c.read && <CheckCircle2 className="h-4 w-4 text-muted-foreground" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}