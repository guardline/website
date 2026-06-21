import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import {
  AlertTriangle,
  ShieldCheck,
  Loader2,
  Send,
  ShieldAlert,
} from "lucide-react";
import { checkScam, type ScamCheckResult } from "@/lib/scamCheck.functions";

export const Route = createFileRoute("/app/check")({
  component: CheckPage,
});

const EXAMPLES = [
  {
    label: "Amazon delivery",
    text: "AMAZON: Your package #A82-23 cannot be delivered. Update your address & pay $1.99 redelivery fee within 24 hrs to avoid return: http://amzn-redeliver.co/x83p",
  },
  {
    label: "Bank fraud alert",
    text: "Wells Fargo Alert: Suspicious charge of $843.10. If this wasn't you, reply STOP and a security officer will call you within 5 minutes to verify your account.",
  },
  {
    label: "Grandchild in trouble",
    text: "Grandma it's me. I got in a car accident and I'm in jail. Don't tell mom and dad. I need $2000 for bail in Apple gift cards. Please hurry.",
  },
];

function CheckPage() {
  const check = useServerFn(checkScam);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScamCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const r = await check({ data: { text: text.trim() } });
      setResult(r);
      speakResult(r);
    } catch (e) {
      setError("Sorry, something went wrong. Try again in a moment.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setText("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-6 pt-4 pb-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold">
        Is this a scam?
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Paste any text, email, or message. We'll explain it in plain English.
      </p>

      {!result && (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste the message here..."
            rows={6}
            className="mt-5 w-full resize-none rounded-2xl border border-border bg-card p-4 text-base placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            disabled={loading}
          />

          <button
            onClick={submit}
            disabled={!text.trim() || loading}
            className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
          >
            {loading ? (
              <>
                <Loader2 className="size-5 animate-spin" /> Checking…
              </>
            ) : (
              <>
                <Send className="size-5" /> Check it
              </>
            )}
          </button>

          {error && (
            <p className="mt-3 rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive-foreground">
              {error}
            </p>
          )}

          <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Try an example
          </p>
          <div className="space-y-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                onClick={() => setText(ex.text)}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-left text-sm transition hover:border-primary/50 hover:bg-accent"
              >
                <p className="font-semibold">{ex.label}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{ex.text}</p>
              </button>
            ))}
          </div>
        </>
      )}

      {result && <ResultCard result={result} onReset={reset} />}
    </div>
  );
}

function ResultCard({
  result,
  onReset,
}: {
  result: ScamCheckResult;
  onReset: () => void;
}) {
  const { verdict, riskScore, headline, flags, explanation, advice } = result;
  const tone =
    verdict === "scam"
      ? {
          ringClass: "border-[oklch(0.65_0.22_25_/_0.6)] bg-[oklch(0.65_0.22_25_/_0.12)]",
          icon: <ShieldAlert className="size-12 text-[oklch(0.85_0.2_25)]" />,
          label: "SCAM",
          labelClass: "text-[oklch(0.9_0.2_25)]",
          ringHalo: "pulse-danger",
          barColor: "oklch(0.65 0.22 25)",
        }
      : verdict === "suspicious"
        ? {
            ringClass: "border-[oklch(0.78_0.16_75_/_0.5)] bg-[oklch(0.78_0.16_75_/_0.12)]",
            icon: <AlertTriangle className="size-12 text-[oklch(0.85_0.16_75)]" />,
            label: "SUSPICIOUS",
            labelClass: "text-[oklch(0.9_0.16_75)]",
            ringHalo: "pulse-ring",
            barColor: "oklch(0.78 0.16 75)",
          }
        : {
            ringClass: "border-[oklch(0.55_0.18_255_/_0.5)] bg-[oklch(0.55_0.18_255_/_0.12)]",
            icon: <ShieldCheck className="size-12 text-[oklch(0.85_0.18_255)]" />,
            label: "LOOKS SAFE",
            labelClass: "text-[oklch(0.9_0.18_150)]",
            ringHalo: "",
            barColor: "oklch(0.72 0.17 150)",
          };

  return (
    <div className="slide-up mt-2 space-y-5">
      <div className={`rounded-3xl border-2 p-6 text-center ${tone.ringClass}`}>
        <div className={`mx-auto flex size-24 items-center justify-center rounded-full bg-background/40 ${tone.ringHalo}`}>
          {tone.icon}
        </div>
        <p className={`mt-4 text-sm font-bold uppercase tracking-widest ${tone.labelClass}`}>
          {tone.label} · Risk {riskScore}
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight">
          {headline}
        </h2>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full transition-all duration-700 ease-out"
            style={{ width: `${riskScore}%`, background: tone.barColor }}
          />
        </div>
      </div>

      {flags.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Red flags
          </p>
          <div className="space-y-2">
            {flags.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[oklch(0.85_0.16_75)]" />
                <p className="text-sm">{f}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          What's going on
        </p>
        <p className="mt-2 leading-relaxed">{explanation}</p>
      </div>

      <div className="rounded-2xl border border-primary/40 bg-primary/10 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          What to do
        </p>
        <p className="mt-2 text-lg font-semibold leading-snug">{advice}</p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 rounded-2xl border border-border bg-card py-3 font-semibold transition hover:bg-accent"
        >
          Check another
        </button>
        <button
          onClick={() => speakResult(result)}
          className="rounded-2xl border border-border bg-card px-5 py-3 font-semibold transition hover:bg-accent"
          aria-label="Read aloud"
        >
          🔊 Read
        </button>
      </div>
    </div>
  );
}

function speakResult(r: ScamCheckResult) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(`${r.headline}. ${r.advice}`);
    u.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}
