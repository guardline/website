import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, PhoneIncoming, Sparkles } from "lucide-react";

export const Route = createFileRoute("/app/")({
  component: AppHome,
});

function AppHome() {
  return (
    <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 pt-4 pb-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Good morning, Margaret</p>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold">GuardLine</h1>
      </header>

      {/* Big status card */}
      <div className="rounded-3xl border border-[oklch(0.55_0.18_255_/_0.4)] bg-[oklch(0.55_0.18_255_/_0.12)] p-6 text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[oklch(0.55_0.18_255_/_0.25)] text-[oklch(0.85_0.18_255)] pulse-ring">
          <ShieldCheck className="size-10" />
        </div>
        <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold">
          You're protected
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          GuardLine is listening to every call
        </p>
      </div>

      {/* Demo trigger */}
      <Link
        to="/app/call"
        className="group block rounded-3xl border-2 border-dashed border-primary/50 bg-primary/5 p-6 transition hover:bg-primary/10"
      >
        <div className="flex items-start gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <PhoneIncoming className="size-7" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Demo
              </p>
            </div>
            <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold">
              Simulate an incoming scam call
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              See exactly what Mom would see when a scammer calls.
            </p>
          </div>
        </div>
      </Link>

      {/* Recent activity */}
      <div>
        <p className="mb-3 px-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          This week
        </p>
        <div className="space-y-2">
          <ActivityItem
            label="IRS gift card scam"
            time="Tuesday, 2:14 PM"
            blocked
          />
          <ActivityItem
            label="Fake Amazon delivery text"
            time="Monday, 9:02 AM"
            blocked
          />
          <ActivityItem
            label="Call from Dr. Patel's office"
            time="Sunday, 11:30 AM"
            blocked={false}
          />
        </div>
      </div>
    </div>
  );
}

function ActivityItem({
  label,
  time,
  blocked,
}: {
  label: string;
  time: string;
  blocked: boolean;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3">
      <div
        className={`size-2.5 shrink-0 rounded-full ${
          blocked ? "bg-[oklch(0.65_0.22_25)]" : "bg-[oklch(0.55_0.18_255)]"
        }`}
      />
      <div className="flex-1">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
      <p
        className={`text-xs font-semibold ${
          blocked ? "text-[oklch(0.75_0.19_25)]" : "text-muted-foreground"
        }`}
      >
        {blocked ? "Blocked" : "Safe"}
      </p>
    </div>
  );
}
