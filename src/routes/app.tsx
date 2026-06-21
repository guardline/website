import { createFileRoute, Outlet, Link, useRouterState } from "@tanstack/react-router";
import { Home, MessageSquareWarning, Users, X } from "lucide-react";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[oklch(0.13_0.025_255)] p-0 md:p-8">
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          {/* Status bar */}
          <div className="relative z-10 flex shrink-0 items-center justify-between px-8 pt-4 pb-2 text-xs font-semibold">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="opacity-70">●●●●</span>
              <span className="ml-1 rounded-sm border border-foreground/40 px-1 text-[10px]">
                100
              </span>
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <Outlet />
          </div>

          <BottomNav />
        </div>
      </div>

      {/* Exit demo button (visible on desktop) */}
      <Link
        to="/"
        className="fixed top-4 right-4 hidden items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm text-muted-foreground backdrop-blur transition hover:text-foreground md:inline-flex"
      >
        <X className="size-4" /> Exit demo
      </Link>
    </div>
  );
}

function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const items = [
    { to: "/app", label: "Home", icon: Home },
    { to: "/app/check", label: "Check", icon: MessageSquareWarning },
    { to: "/app/family", label: "Family", icon: Users },
  ] as const;

  return (
    <nav className="shrink-0 border-t border-border bg-card/60 px-6 pt-2 pb-6 backdrop-blur">
      <div className="flex items-center justify-around">
        {items.map(({ to, label, icon: Icon }) => {
          const active = path === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-1 px-4 py-1 text-xs font-medium transition ${
                active ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="size-6" strokeWidth={active ? 2.5 : 2} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
