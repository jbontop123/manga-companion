import { createFileRoute } from "@tanstack/react-router";
import {
  Download,
  Clock,
  Puzzle,
  Settings,
  CircleHelp,
  Info,
  Moon,
  BatteryCharging,
} from "lucide-react";

import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More & Settings — Inkfeed Manga Reader" },
      {
        name: "description",
        content: "Downloads, extensions, categories and reader settings for your Inkfeed manga library.",
      },
      { property: "og:title", content: "More & Settings — Inkfeed Manga Reader" },
      {
        property: "og:description",
        content: "Downloads, extensions, categories and reader settings.",
      },
    ],
  }),
  component: MorePage,
});

const ITEMS = [
  { Icon: Download, label: "Downloaded chapters", hint: "129 chapters · 2.4 GB" },
  { Icon: Clock, label: "Download queue", hint: "Idle" },
  { Icon: Puzzle, label: "Extensions", hint: "5 installed · 1 update" },
  { Icon: Settings, label: "Settings", hint: "Reader, tracking, backup" },
  { Icon: CircleHelp, label: "Help", hint: "Guides and FAQ" },
  { Icon: Info, label: "About", hint: "Inkfeed v1.4.2" },
];

function MorePage() {
  return (
    <AppShell title="More">
      <div className="mb-6 rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-semibold text-foreground">Inkfeed</p>
        <p className="text-xs text-muted-foreground">8 series in library · synced 4 min ago</p>
      </div>

      <ul className="mb-6 space-y-1">
        <ToggleRow Icon={Moon} label="Incognito mode" hint="Pauses reading history" />
        <ToggleRow Icon={BatteryCharging} label="Download only over Wi-Fi" hint="Saves data" defaultOn />
      </ul>

      <ul className="space-y-1">
        {ITEMS.map(({ Icon, label, hint }) => (
          <li key={label}>
            <button className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-secondary/60">
              <Icon className="h-5 w-5 text-muted-foreground" />
              <span className="flex-1">
                <span className="block text-sm font-medium text-foreground">{label}</span>
                <span className="block text-xs text-muted-foreground">{hint}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}

function ToggleRow({
  Icon,
  label,
  hint,
  defaultOn,
}: {
  Icon: typeof Moon;
  label: string;
  hint: string;
  defaultOn?: boolean;
}) {
  return (
    <li className="flex items-center gap-3 rounded-lg p-3">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <span className="flex-1">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        <span className="block text-xs text-muted-foreground">{hint}</span>
      </span>
      <Switch defaultOn={defaultOn} label={label} />
    </li>
  );
}

function Switch({ defaultOn, label }: { defaultOn?: boolean | undefined; label: string }) {
  return (
    <label className="relative inline-flex cursor-pointer items-center">
      <input type="checkbox" defaultChecked={defaultOn} className="peer sr-only" aria-label={label} />
      <span className="h-6 w-11 rounded-full bg-secondary transition-colors peer-checked:bg-primary" />
      <span className="absolute left-0.5 h-5 w-5 rounded-full bg-foreground/80 transition-transform peer-checked:translate-x-5" />
    </label>
  );
}