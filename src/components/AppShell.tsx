import { Link, useRouterState } from "@tanstack/react-router";
import { Library, RefreshCw, History, Compass, MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";

const TABS = [
  { to: "/", label: "Library", Icon: Library },
  { to: "/updates", label: "Updates", Icon: RefreshCw },
  { to: "/history", label: "History", Icon: History },
  { to: "/browse", label: "Browse", Icon: Compass },
  { to: "/more", label: "More", Icon: MoreHorizontal },
] as const;

export function AppShell({
  title,
  actions,
  subheader,
  children,
}: {
  title: string;
  actions?: ReactNode;
  subheader?: ReactNode;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col bg-background">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4">
          <h1 className="text-lg font-semibold tracking-tight text-foreground">{title}</h1>
          <div className="flex items-center gap-1 text-muted-foreground">{actions}</div>
        </div>
        {subheader}
      </header>

      <main className="flex-1 px-4 pb-28 pt-4">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-card/95 backdrop-blur-md">
        <ul className="mx-auto flex max-w-3xl">
          {TABS.map(({ to, label, Icon }) => {
            const active = pathname === to;
            return (
              <li key={to} className="flex-1">
                <Link
                  to={to}
                  className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors"
                >
                  <span
                    className={`flex h-7 w-14 items-center justify-center rounded-full transition-colors ${
                      active ? "bg-primary/20 text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className={active ? "text-primary" : "text-muted-foreground"}>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}