import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone,
  PhoneOff,
  AlertTriangle,
  ShieldCheck,
  MessageCircle,
  Volume2,
} from "lucide-react";

export const Route = createFileRoute("/app/call")({
  component: CallDemo,
});

// Scripted scam call (IRS gift-card classic). Each line has timing + risk delta.
type Line = {
  speaker: "caller" | "margaret";
  text: string;
  delayMs: number; // time until this line reveals
  risk: number; // cumulative risk after this line
  flag?: { phrase: string; why: string };
};

const SCRIPT: Line[] = [
  {
    speaker: "caller",
    text: "Hello, this is Officer Williams from the IRS Criminal Investigations Division.",
    delayMs: 800,
    risk: 15,
    flag: {
      phrase: "Officer from the IRS",
      why: "The IRS never calls you. They only send letters.",
    },
  },
  {
    speaker: "caller",
    text: "Am I speaking with Margaret Thompson?",
    delayMs: 3200,
    risk: 18,
  },
  {
    speaker: "margaret",
    text: "Yes, this is Margaret...",
    delayMs: 2400,
    risk: 18,
  },
  {
    speaker: "caller",
    text: "Margaret, there is an arrest warrant out for you for unpaid back taxes of $4,820.",
    delayMs: 2800,
    risk: 42,
    flag: {
      phrase: "Arrest warrant",
      why: "Scammers use scary threats to rush you.",
    },
  },
  {
    speaker: "caller",
    text: "Local police are on their way to your home unless we settle this in the next 20 minutes.",
    delayMs: 3600,
    risk: 62,
    flag: {
      phrase: "Police on their way",
      why: "This is a fake urgency tactic. Hang up.",
    },
  },
  {
    speaker: "caller",
    text: "You'll need to go to the nearest CVS and buy $4,820 in Apple gift cards. Read me the numbers and we close the case.",
    delayMs: 4400,
    risk: 96,
    flag: {
      phrase: "Apple gift cards",
      why: "No government agency takes gift cards. Ever.",
    },
  },
  {
    speaker: "caller",
    text: "Do not hang up. Do not tell anyone. Stay on the line.",
    delayMs: 3000,
    risk: 99,
    flag: {
      phrase: "Don't tell anyone",
      why: "Scammers isolate you so no one can help.",
    },
  },
];

type Phase = "ringing" | "active" | "blocked";

function CallDemo() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("ringing");
  const [lineIndex, setLineIndex] = useState(-1); // -1 = nothing shown yet
  const [risk, setRisk] = useState(0);
  const [alertSent, setAlertSent] = useState(false);
  const [warned, setWarned] = useState(false);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  // Auto-scroll the transcript
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [lineIndex]);

  // Fire alert + spoken warning when risk crosses 80
  useEffect(() => {
    if (risk >= 80 && !alertSent) {
      setAlertSent(true);
      speakWarning("This looks like a scam. Hang up and call Sarah.");
    }
    if (risk >= 60 && !warned) {
      setWarned(true);
    }
  }, [risk, alertSent, warned]);

  const startCall = () => {
    setPhase("active");
    setLineIndex(-1);
    setRisk(0);
    setAlertSent(false);
    setWarned(false);
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    let cumulative = 0;
    SCRIPT.forEach((line, i) => {
      cumulative += line.delayMs;
      const t = setTimeout(() => {
        setLineIndex(i);
        setRisk(line.risk);
      }, cumulative);
      timeoutsRef.current.push(t);
    });
  };

  const blockCall = () => {
    timeoutsRef.current.forEach(clearTimeout);
    setPhase("blocked");
  };

  if (phase === "ringing") {
    return <RingingScreen onAnswer={startCall} onDecline={() => navigate({ to: "/app" })} />;
  }

  if (phase === "blocked") {
    return <BlockedScreen />;
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <CallHeader risk={risk} />

      {/* Transcript */}
      <div
        ref={transcriptRef}
        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
      >
        {SCRIPT.slice(0, lineIndex + 1).map((line, i) => (
          <TranscriptBubble
            key={i}
            line={line}
            flagged={line.risk >= 40 && !!line.flag}
            danger={line.risk >= 70}
          />
        ))}
        {lineIndex < SCRIPT.length - 1 && <TypingIndicator />}
      </div>

      {/* Spoken warning banner */}
      {alertSent && (
        <div className="mx-4 mb-3 flex items-center gap-3 rounded-2xl border border-[oklch(0.65_0.22_25_/_0.6)] bg-[oklch(0.65_0.22_25_/_0.15)] p-4 shake">
          <Volume2 className="size-6 shrink-0 text-[oklch(0.85_0.2_25)]" />
          <div className="text-sm">
            <p className="font-bold text-[oklch(0.9_0.18_25)]">⚠ Hang up and call Sarah.</p>
            <p className="text-muted-foreground">Spoken in your ear · Text sent to family</p>
          </div>
        </div>
      )}

      {/* Action bar */}
      <div className="shrink-0 border-t border-border bg-card/60 px-6 py-4">
        <button
          onClick={blockCall}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[oklch(0.65_0.22_25)] py-4 font-semibold text-white transition hover:brightness-110"
        >
          <PhoneOff className="size-5" />
          Hang up & call Sarah
        </button>
      </div>
    </div>
  );
}

function CallHeader({ risk }: { risk: number }) {
  const status =
    risk >= 80 ? "scam" : risk >= 40 ? "suspicious" : risk > 0 ? "monitoring" : "monitoring";
  const colors = {
    monitoring: { bg: "oklch(0.30 0.04 255)", text: "text-muted-foreground", label: "Listening" },
    suspicious: { bg: "oklch(0.55 0.16 75)", text: "text-[oklch(0.95_0.1_75)]", label: "Suspicious" },
    scam: { bg: "oklch(0.55 0.22 25)", text: "text-white", label: "SCAM DETECTED" },
  }[status];

  return (
    <div className="shrink-0">
      <div
        className="flex items-center justify-between px-6 py-3 transition-colors"
        style={{ backgroundColor: colors.bg }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className="wave-bar" style={{ animationDelay: "0s" }} />
            <span className="wave-bar" style={{ animationDelay: "0.15s" }} />
            <span className="wave-bar" style={{ animationDelay: "0.3s" }} />
            <span className="wave-bar" style={{ animationDelay: "0.45s" }} />
          </div>
          <p className={`text-sm font-bold uppercase tracking-wider ${colors.text}`}>
            {colors.label}
          </p>
        </div>
        <p className={`text-xs font-mono ${colors.text}`}>Risk {risk}</p>
      </div>

      {/* Caller card */}
      <div className="border-b border-border px-6 py-4">
        <p className="text-xs text-muted-foreground">Incoming call</p>
        <p className="mt-0.5 font-[family-name:var(--font-display)] text-xl font-bold">
          Unknown · (202) 555-0119
        </p>
      </div>

      {/* Risk meter */}
      <div className="h-1.5 w-full bg-muted">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{
            width: `${risk}%`,
            background:
              risk >= 80
                ? "oklch(0.65 0.22 25)"
                : risk >= 40
                  ? "oklch(0.78 0.16 75)"
                  : "oklch(0.72 0.17 150)",
          }}
        />
      </div>
    </div>
  );
}

function TranscriptBubble({
  line,
  flagged,
  danger,
}: {
  line: Line;
  flagged: boolean;
  danger: boolean;
}) {
  const isCaller = line.speaker === "caller";
  return (
    <div className={`slide-up flex ${isCaller ? "justify-start" : "justify-end"}`}>
      <div className="max-w-[85%] space-y-2">
        <p className="px-2 text-xs text-muted-foreground">
          {isCaller ? "Caller" : "Margaret"}
        </p>
        <div
          className={`rounded-2xl px-4 py-3 text-[15px] leading-snug ${
            isCaller
              ? danger
                ? "rounded-tl-sm bg-[oklch(0.65_0.22_25_/_0.18)] text-foreground ring-1 ring-[oklch(0.65_0.22_25_/_0.5)]"
                : flagged
                  ? "rounded-tl-sm bg-[oklch(0.78_0.16_75_/_0.15)] text-foreground ring-1 ring-[oklch(0.78_0.16_75_/_0.4)]"
                  : "rounded-tl-sm bg-card text-foreground"
              : "rounded-tr-sm bg-primary/20 text-foreground"
          }`}
        >
          {line.text}
        </div>
        {flagged && line.flag && (
          <div
            className={`slide-up flex items-start gap-2 rounded-xl border px-3 py-2 text-xs ${
              danger
                ? "border-[oklch(0.65_0.22_25_/_0.5)] bg-[oklch(0.65_0.22_25_/_0.1)]"
                : "border-[oklch(0.78_0.16_75_/_0.5)] bg-[oklch(0.78_0.16_75_/_0.1)]"
            }`}
          >
            <AlertTriangle
              className={`mt-0.5 size-4 shrink-0 ${
                danger ? "text-[oklch(0.85_0.2_25)]" : "text-[oklch(0.85_0.16_75)]"
              }`}
            />
            <div>
              <p className="font-semibold">&ldquo;{line.flag.phrase}&rdquo;</p>
              <p className="text-muted-foreground">{line.flag.why}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-card px-4 py-3">
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "0s" }} />
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "0.15s" }} />
        <span className="size-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "0.3s" }} />
      </div>
    </div>
  );
}

function RingingScreen({ onAnswer, onDecline }: { onAnswer: () => void; onDecline: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-between bg-gradient-to-b from-[oklch(0.20_0.04_255)] to-[oklch(0.13_0.03_255)] px-6 py-12 text-center">
      <div className="mt-8">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">
          Incoming call · Monitoring
        </p>
        <p className="mt-8 text-lg text-muted-foreground">Unknown caller</p>
        <p className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold">
          (202) 555-0119
        </p>
        <div className="mx-auto mt-10 flex size-32 items-center justify-center rounded-full bg-primary/15 text-primary pulse-ring">
          <Phone className="size-14" />
        </div>
      </div>

      <div className="grid w-full max-w-xs grid-cols-2 gap-6">
        <button
          onClick={onDecline}
          className="flex flex-col items-center gap-2 text-sm text-muted-foreground"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-[oklch(0.65_0.22_25)] text-white">
            <PhoneOff className="size-7" />
          </span>
          Decline
        </button>
        <button
          onClick={onAnswer}
          className="flex flex-col items-center gap-2 text-sm font-semibold"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-[oklch(0.55_0.18_255)] text-white pulse-ring">
            <Phone className="size-7" />
          </span>
          Answer
        </button>
      </div>
    </div>
  );
}

function BlockedScreen() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-gradient-to-b from-[oklch(0.22_0.08_150)] to-[oklch(0.16_0.04_255)] px-6 text-center">
      <div className="flex size-32 items-center justify-center rounded-full bg-[oklch(0.55_0.18_255_/_0.25)] text-[oklch(0.85_0.18_255)] pulse-ring">
        <ShieldCheck className="size-16" />
      </div>
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-4xl font-black">
          Scam blocked.
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          You're safe, Margaret. Sarah has been texted.
        </p>
      </div>

      {/* Family text mockup */}
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-4 text-left">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MessageCircle className="size-4" />
          Text to Sarah · just now
        </div>
        <p className="mt-2 text-sm leading-relaxed">
          <span className="font-semibold">GuardLine:</span> Mom got an IRS gift-card scam call.
          Detected and stopped at 9:42 AM. She didn't pay. Call her to check in.{" "}
          <span className="text-primary underline">📞 Call Mom</span>
        </p>
      </div>

      <Link
        to="/app"
        className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110"
      >
        Back home
      </Link>
    </div>
  );
}

// Best-effort browser speech synthesis warning. Silently no-ops if unavailable.
function speakWarning(text: string) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1.0;
    u.volume = 1.0;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}
