import { createFileRoute } from "@tanstack/react-router";
import { Phone, Plus, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/app/family")({
  component: FamilyPage,
});

const CONTACTS = [
  { name: "Sarah", relation: "Daughter", phone: "(415) 555-0142", primary: true },
  { name: "David", relation: "Son", phone: "(415) 555-0188", primary: false },
];

const HISTORY = [
  {
    label: "IRS gift card scam call",
    time: "Tuesday, 2:14 PM",
    notified: "Sarah",
    body: "Mom got an IRS gift-card scam call. Detected and stopped. She didn't pay.",
  },
  {
    label: "Fake Amazon redelivery text",
    time: "Monday, 9:02 AM",
    notified: "Sarah",
    body: "Mom received a fake Amazon delivery text trying to steal her card. Blocked.",
  },
  {
    label: "Medicare card phishing call",
    time: "Last Friday, 4:18 PM",
    notified: "Sarah & David",
    body: "Caller asked Mom for her Medicare ID. She hung up. Both notified.",
  },
];

function FamilyPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-6 pt-4 pb-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold">Family</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        We text these people when something is wrong.
      </p>

      {/* Contacts */}
      <div className="mt-6 space-y-2">
        {CONTACTS.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3"
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/20 text-lg font-bold text-primary">
              {c.name[0]}
            </div>
            <div className="flex-1">
              <p className="font-semibold">
                {c.name}{" "}
                <span className="text-sm font-normal text-muted-foreground">· {c.relation}</span>
              </p>
              <p className="text-xs text-muted-foreground">{c.phone}</p>
            </div>
            {c.primary && (
              <span className="rounded-full bg-primary/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                Primary
              </span>
            )}
            <Phone className="size-5 text-muted-foreground" />
          </div>
        ))}

        <button className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-card/30 px-4 py-3 text-sm font-semibold text-muted-foreground transition hover:border-primary/50 hover:text-foreground">
          <Plus className="size-4" /> Add trusted contact
        </button>
      </div>

      {/* History */}
      <p className="mt-8 mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Alerts sent
      </p>
      <div className="space-y-3">
        {HISTORY.map((h, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">{h.label}</p>
              <span className="shrink-0 text-xs text-muted-foreground">{h.time}</span>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-background/60 p-3">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="text-xs leading-relaxed">
                <p className="font-semibold text-muted-foreground">→ {h.notified}</p>
                <p className="mt-1">{h.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
