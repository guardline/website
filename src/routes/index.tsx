import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  ShieldAlert,
  Chrome,
  Check,
  Mail,
  Package,
  Monitor,
  Heart,
  Menu,
  X,
  Bell,
  Lock,
  Zap,
  Phone,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import phoneImg from "@/assets/marketing/feature-phone.jpg";
import logoAsset from "@/assets/guardline-logo.png.asset.json";


function BrandMark({ className = "h-8", showWord = false }: { className?: string; showWord?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <img src={logoAsset.url} alt="GuardLine" className={`${className} w-auto object-contain`} />
      {showWord && (
        <span className="font-sans text-[1.05rem] font-bold tracking-[-0.01em] text-[#0B0F1A]">
          GuardLine
        </span>
      )}
    </span>
  );
}

// Swap this when the extension ships in the Chrome Web Store
const CHROME_STORE_URL = "#install";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GuardLine, Stop scams before they cost your family." },
      {
        name: "description",
        content:
          "GuardLine is a browser extension that catches scam emails, fake delivery texts, and phishing sites the moment they hit your screen, and quietly loops in your family.",
      },
      { property: "og:title", content: "GuardLine, Stop scams before they cost your family." },
      {
        property: "og:description",
        content:
          "Browser extension that flags scams the moment they hit your screen. Works in Chrome, Edge, Safari.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

/* ---------- Reusable bits ---------- */

function AddToChromeButton({
  size = "md",
  variant = "primary",
  label = "Add to Chrome",
}: {
  size?: "md" | "lg";
  variant?: "primary" | "light";
  label?: string;
}) {
  const sizing = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";
  const palette =
    variant === "light"
      ? "bg-white text-[#0B1220] hover:bg-[#F0EEE6]"
      : "bg-[#0048A8] text-white hover:bg-[#003275] shadow-[0_10px_30px_-10px_rgba(0,72,168,0.55)]";
  return (
    <a
      href={CHROME_STORE_URL}
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition ${sizing} ${palette}`}
    >
      <Chrome className="size-5" strokeWidth={2.2} />
      {label}
    </a>
  );
}

const APP_STORE_URL = "#app-store";

function AppleIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function AppStoreButton({
  size = "md",
  variant = "primary",
  label = "Get the iOS app",
}: {
  size?: "md" | "lg";
  variant?: "primary" | "light";
  label?: string;
}) {
  const sizing = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";
  const palette =
    variant === "light"
      ? "bg-white text-[#0B1220] hover:bg-[#F0EEE6]"
      : "bg-[#0B1220] text-white hover:bg-[#0B0F1A] border border-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.4)]";
  return (
    <a
      href={APP_STORE_URL}
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition ${sizing} ${palette}`}
    >
      <AppleIcon className="size-5" />
      {label}
    </a>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0048A8]">{children}</p>
  );
}

/* ---------- Landing ---------- */

function Landing() {
  return (
    <main className="min-h-dvh bg-[#F8F6EF] text-[#0B1220] font-[family-name:var(--font-sans)] antialiased">
      <TopNav />
      <Hero />
      <TwoWays />
      <MobileAppTeaser />
      <TrustBar />
      <HowItWorks />
      <FeatureRows />
      <UseCases />
      <StatBand />
      <ImpactStatement />
      <PricingTeaser />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}

/* ---------- Two ways: 50/50 Computer + Phone ---------- */

function TwoWays() {
  return (
    <section className="px-6 pb-8 pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#0B1220] md:text-4xl">
            Two simple ways GuardLine protects you.
          </h2>
          <p className="mt-3 text-lg text-[#0B1220]/65">
            Pick one, or use both. They work together.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Computer */}
          <div
            id="computer"
            className="flex flex-col rounded-3xl border border-[#0B1220]/10 bg-white p-8 shadow-[0_30px_60px_-40px_rgba(11,18,32,0.25)]"
          >
            <div className="grid size-14 place-items-center rounded-2xl bg-[#0048A8]/10 text-[#0048A8]">
              <Chrome className="size-7" strokeWidth={2.2} />
            </div>
            <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] md:text-3xl">
              On your computer
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-[#0B1220]/70">
              A small helper for Chrome, Edge, or Safari. It watches the pages
              and emails you open, and warns you out loud if it sees a scam.
            </p>
            <ul className="mt-5 space-y-3 text-[#0B1220]/85">
              <li className="flex items-start gap-3 text-base">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#0048A8] text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Catches fake emails and bad links
              </li>
              <li className="flex items-start gap-3 text-base">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#0048A8] text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Installs in under a minute
              </li>
              <li className="flex items-start gap-3 text-base">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#0048A8] text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Free forever
              </li>
            </ul>
            <div className="mt-7 flex-1" />
            <AddToChromeButton size="lg" />
          </div>

          {/* Phone */}
          <div
            className="flex flex-col rounded-3xl border border-[#0B1220]/10 bg-[#0B1220] p-8 text-white shadow-[0_30px_60px_-40px_rgba(11,18,32,0.45)]"
          >
            <div className="grid size-14 place-items-center rounded-2xl bg-[#0048A8]/25 text-[#93C5FD]">
              <Smartphone className="size-7" strokeWidth={2.2} />
            </div>
            <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] md:text-3xl">
              On your phone
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-white/75">
              The GuardLine app listens during calls. If a scammer starts
              pressuring you, it whispers a warning and texts your family.
            </p>
            <ul className="mt-5 space-y-3 text-white/90">
              <li className="flex items-start gap-3 text-base">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#60A5FA] text-[#0B1220]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Hears scam patterns in real time
              </li>
              <li className="flex items-start gap-3 text-base">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#60A5FA] text-[#0B1220]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Texts your family instantly
              </li>
              <li className="flex items-start gap-3 text-base">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#60A5FA] text-[#0B1220]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Works on iPhone (Android soon)
              </li>
            </ul>
            <div className="mt-7 flex-1" />
            <AppStoreButton size="lg" variant="light" />
          </div>
        </div>
      </div>
    </section>
  );
}


/* ---------- Top nav ---------- */

function TopNav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#computer", label: "On your computer", icon: Chrome },
    { href: "#mobile", label: "On your phone", icon: Smartphone },
    { href: "#how", label: "How it works", icon: ShieldCheck },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#F8F6EF]/85 backdrop-blur-md border-b border-[#0B1220]/8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <BrandMark className="h-9" showWord />
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-base font-semibold text-[#0B1220]/80 transition hover:bg-[#0048A8]/8 hover:text-[#0048A8]"
            >
              <l.icon className="size-4" /> {l.label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <AddToChromeButton size="md" />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-xl border border-[#0B1220]/15 md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-[#0B1220]/10 bg-[#F8F6EF] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-3 rounded-xl px-3 py-3 text-lg font-semibold text-[#0B1220]/85"
              >
                <l.icon className="size-5 text-[#0048A8]" /> {l.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <AddToChromeButton size="md" />
              <AppStoreButton size="md" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-24 md:pt-36 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 0%, rgba(0,72,168,0.08), transparent 65%)",
        }}
      />
      <div className="mx-auto max-w-4xl text-center">
        {/* Big GUARDLINE wordmark */}
        <div className="flex flex-col items-center gap-3">
          <img
            src={logoAsset.url}
            alt=""
            className="h-14 w-auto object-contain md:h-16"
          />
          <p className="text-[2.5rem] font-black leading-none tracking-[-0.04em] text-[#0B0F1A] sm:text-5xl md:text-6xl">
            GuardLine
          </p>
        </div>

        <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0048A8]">
          Browser extension, iOS &amp; Android
        </p>
        <h1 className="mt-5 text-[2.4rem] font-bold leading-[1.05] tracking-[-0.03em] text-[#0B0F1A] sm:text-5xl md:text-[3.6rem]">
          Stop scams before they cost
          <br className="hidden sm:block" />
          {" "}your <span className="text-[#0048A8]">family.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#0B0F1A]/65 md:text-xl">
          GuardLine catches scam emails, fake delivery texts, and phishing sites
          the moment they hit your parent's screen, and quietly loops you in.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <AddToChromeButton size="lg" />
          <AppStoreButton size="lg" />
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#0B0F1A]/55">
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-[#0048A8]" /> Chrome, Edge, Safari
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-[#0048A8]" /> No account needed
          </span>
        </p>
      </div>

      {/* Mockup below, centered single-column */}
      <div className="mx-auto mt-20 max-w-3xl">
        <HeroMockup />
      </div>
    </section>
  );
}



function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-white to-[#EFEDE3] shadow-[0_50px_120px_-30px_rgba(11,18,32,0.25)]"
      />
      {/* Browser window */}
      <div className="overflow-hidden rounded-2xl border border-[#0B1220]/10 bg-white shadow-2xl">
        <div className="flex items-center gap-2 border-b border-[#0B1220]/8 bg-[#F4F2EC] px-4 py-3">
          <span className="size-3 rounded-full bg-[#FF5F57]" />
          <span className="size-3 rounded-full bg-[#FEBC2E]" />
          <span className="size-3 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-[#0B1220]/50">
            mail.google.com
          </div>
        </div>
        <div className="space-y-2 p-4">
          {/* Safe row */}
          <div className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-[#F8F6EF]">
            <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E8F1FF] text-[#1D4ED8] text-xs font-bold">
              C
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Costco, Your receipt</p>
              <p className="truncate text-xs text-[#0B1220]/55">Thanks for shopping with us…</p>
            </div>
            <span className="text-xs text-[#0B1220]/40">9:14 AM</span>
          </div>
          {/* Flagged row */}
          <div className="relative rounded-xl ring-2 ring-[#EF4444] ring-offset-2 ring-offset-white">
            <div className="flex items-center gap-3 rounded-xl bg-[#FEF2F2] px-3 py-3">
              <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[#EF4444] text-white">
                <ShieldAlert className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-[#7F1D1D]">
                    Amaz0n Delivery Failed
                  </p>
                  <span className="rounded-full bg-[#EF4444] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Scam
                  </span>
                </div>
                <p className="truncate text-xs text-[#7F1D1D]/75">
                  Pay $1.99 redelivery fee within 24h…
                </p>
              </div>
              <span className="text-xs text-[#7F1D1D]/60">9:18 AM</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-[#F8F6EF]">
            <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold">
              W
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Weekly newsletter</p>
              <p className="truncate text-xs text-[#0B1220]/55">5 stories you might like…</p>
            </div>
            <span className="text-xs text-[#0B1220]/40">8:02 AM</span>
          </div>
        </div>
      </div>

      {/* Floating GuardLine alert card */}
      <div className="absolute -bottom-8 -left-4 w-[88%] max-w-sm rounded-2xl border border-[#0B1220]/8 bg-white p-4 shadow-[0_30px_60px_-20px_rgba(11,18,32,0.25)] sm:-left-10">
        <div className="flex items-start gap-3">
          <div className="grid size-12 shrink-0 place-items-center">
            <BrandMark className="h-8" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0048A8]">
              GuardLine · Just now
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug">
              We blocked a fake Amazon delivery email. Don't click the link.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#0048A8]">
                Risk 96
              </span>
              <span className="text-[10px] text-[#0B1220]/50">Family notified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pulse dot */}
      <div className="absolute -right-2 -top-2 grid size-12 place-items-center">
        <span className="absolute inline-block size-12 animate-ping rounded-full bg-[#0048A8]/30" />
        <span className="relative inline-block size-4 rounded-full bg-[#0048A8]" />
      </div>
    </div>
  );
}

/* ---------- Mobile app section ---------- */

function MobileAppTeaser() {
  return (
    <section id="mobile" className="bg-[#0B1220] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
            <Smartphone className="size-3.5" /> iOS & Android
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-5xl">
            It listens. It warns. It texts you.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
            While your parent is on the phone, GuardLine quietly spots scam patterns and sends you a heads-up.
          </p>
        </div>

        <div className="mt-16 grid items-center gap-10 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col items-center gap-8">
            <IOSPhonePreview />
            <AppStoreButton size="lg" variant="light" label="Get the iOS app" />
            <p className="text-center text-sm text-white/50">
              Download on the App Store. Android version coming soon.
            </p>
          </div>

          <div className="grid gap-5">
            {[
              {
                icon: Phone,
                title: "Live call shield",
                body: "GuardLine listens passively. The moment it hears scam patterns, gift cards, fake warrants, urgency, it interrupts with a spoken warning only your parent hears.",
              },
              {
                icon: MessageCircle,
                title: "Text & email triage",
                body: "Forward a suspicious text or screenshot. GuardLine reads it, scores the risk, and replies in plain English: &apos;Yes, this is a scam. Don&apos;t click.&apos;",
              },
              {
                icon: Bell,
                title: "Family loop",
                body: "When risk crosses the danger line, your trusted contact gets a text with what happened and a one-tap callback. No more finding out three weeks later.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="grid size-11 place-items-center rounded-2xl bg-[#0048A8]/25 text-[#93C5FD]">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function IOSPhonePreview() {
  return (
    <div className="relative">
      <div className="phone-frame landing-mockup">
        <div className="phone-notch" />
        <div className="phone-screen bg-[#0B1220]">
          <video
            src="/phone-demo.mp4"
            poster="/phone-demo-poster.jpg"
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            className="h-full w-full object-contain"
            aria-label="GuardLine phone demo"
          />
        </div>
      </div>
    </div>
  );
}




function TrustBar() {
  const items = [
    { k: "Reads", v: "the page, not your keystrokes" },
    { k: "Stores", v: "nothing on our servers" },
    { k: "Updates", v: "every 6 hours with new scams" },
    { k: "Costs", v: "$5/mo, simple pricing" },
  ];
  return (
    <section className="border-y border-[#0B1220]/8 bg-white/60 px-6 py-10">
      <div className="mx-auto grid max-w-7xl gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.k} className="px-2 text-center sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0048A8]">
              {it.k}
            </p>
            <p className="mt-1.5 tracking-[-0.02em] text-lg font-semibold leading-snug text-[#0B1220]">
              {it.v}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      icon: Chrome,
      title: "Install in 10 seconds",
      body: "Add the GuardLine extension to Chrome, Edge, or Safari. No account, no setup.",
    },
    {
      n: "02",
      icon: Zap,
      title: "Browse like normal",
      body: "GuardLine quietly scans every email, text, and webpage for scam patterns in real time.",
    },
    {
      n: "03",
      icon: Bell,
      title: "Get instant warnings",
      body: "When something's off, you see a friendly warning, and your family gets a text.",
    },
  ];
  return (
    <section id="how" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>How the extension works</SectionEyebrow>
          <h2 className="mt-3 tracking-[-0.02em] text-4xl font-bold tracking-tight md:text-5xl">
            Protection that just shows up. Nothing to learn.
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(({ n, icon: Icon, title, body }) => (
            <div
              key={n}
              className="relative rounded-3xl border border-[#0B1220]/8 bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(11,18,32,0.3)]"
            >
              <span className="tracking-[-0.02em] text-sm font-bold text-[#0B1220]/30">
                {n}
              </span>
              <div className="mt-3 grid size-12 place-items-center rounded-2xl bg-[#0048A8]/10 text-[#0048A8]">
                <Icon className="size-6" strokeWidth={2.2} />
              </div>
              <h3 className="mt-5 tracking-[-0.02em] text-2xl font-bold">
                {title}
              </h3>
              <p className="mt-2 leading-relaxed text-[#0B1220]/65">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Feature rows ---------- */

function FeatureRows() {
  return (
    <section id="features" className="bg-white px-6 py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-28">
        <FeatureRow
          side="left"
          eyebrow="Browser extension, Real-time detection"
          title="Every page. Every email. Every text."
          body="GuardLine reads what's on your screen, never what you type, and flags scams the moment they appear. It works on banking sites, email, social DMs, and SMS forwarded from your phone."
          bullets={[
            "Catches phishing links and lookalike domains",
            "Spots urgency, threats, and gift-card asks",
            "Updates every 6 hours with new scam patterns",
          ]}
          visual={<DetectionMock />}
        />
        <FeatureRow
          side="right"
          eyebrow="Browser extension, One-tap scam check"
          title="Paste anything. Get plain-English answers."
          body="Got a weird text? Paste it into GuardLine and we'll tell you exactly what's wrong, no scary jargon, no guesswork. Built for parents, grandparents, and anyone who'd rather just ask."
          bullets={[
            "Verdict in under 3 seconds",
            "Spoken aloud at the tap of a button",
            "Works offline for the most common scams",
          ]}
          visual={<PhotoCard src={phoneImg} alt="Senior holding phone showing GuardLine safe screen" />}
        />
        <FeatureRow
          side="left"
          eyebrow="Every device, For the whole family"
          title="Loop in the people who care, automatically."
          body="Add a trusted contact, your daughter, son, neighbor, and GuardLine quietly sends them a heads-up the moment something serious happens. No more finding out three weeks later."
          bullets={[
            "One trusted family contact",
            "Encrypted, private alerts",
            "Weekly safety digest by email",
          ]}
          visual={<FamilyAlertMock />}
        />
      </div>
    </section>
  );
}

function FeatureRow({
  side,
  eyebrow,
  title,
  body,
  bullets,
  visual,
}: {
  side: "left" | "right";
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  visual: React.ReactNode;
}) {
  const textCol = (
    <div className={side === "right" ? "lg:order-2" : ""}>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h3 className="mt-3 tracking-[-0.02em] text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h3>
      <p className="mt-4 text-lg leading-relaxed text-[#0B1220]/70">{body}</p>
      <ul className="mt-6 space-y-3">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 text-[#0B1220]/80">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#0048A8] text-white">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
  const visualCol = (
    <div className={side === "right" ? "lg:order-1" : ""}>{visual}</div>
  );
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      {textCol}
      {visualCol}
    </div>
  );
}

function DetectionMock() {
  return (
    <div className="relative rounded-3xl border border-[#0B1220]/8 bg-[#F8F6EF] p-6 shadow-[0_30px_80px_-30px_rgba(11,18,32,0.2)]">
      <div className="space-y-3">
        {[
          { label: "chase-secure-login.co", risk: "Phishing", tone: "danger" },
          { label: "amazon.com/orders", risk: "Safe", tone: "safe" },
          { label: "irs-refund-2026.net", risk: "Scam", tone: "danger" },
          { label: "wellsfargo.com", risk: "Safe", tone: "safe" },
        ].map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div
                className={`grid size-8 place-items-center rounded-lg ${
                  r.tone === "danger"
                    ? "bg-[#FEF2F2] text-[#B91C1C]"
                    : "bg-[#EFF6FF] text-[#0048A8]"
                }`}
              >
                {r.tone === "danger" ? (
                  <ShieldAlert className="size-4" />
                ) : (
                  <ShieldCheck className="size-4" />
                )}
              </div>
              <span className="font-mono text-sm">{r.label}</span>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                r.tone === "danger"
                  ? "bg-[#EF4444] text-white"
                  : "bg-[#0048A8] text-white"
              }`}
            >
              {r.risk}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhotoCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#0B1220]/8 shadow-[0_30px_80px_-30px_rgba(11,18,32,0.3)]">
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}

function FamilyAlertMock() {
  return (
    <div className="relative rounded-3xl border border-[#0B1220]/8 bg-gradient-to-br from-[#0B1220] to-[#1B2740] p-8 shadow-[0_30px_80px_-30px_rgba(11,18,32,0.4)]">
      <div className="mx-auto w-full max-w-sm space-y-3">
        <div className="rounded-2xl bg-white/95 p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EF4444] text-white">
              <ShieldAlert className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                GuardLine Alert
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#0B1220]">
                Mom just got a call asking for gift cards.
              </p>
              <p className="mt-0.5 text-xs text-[#0B1220]/60">2 min ago · Tap to call her back</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-white/95 p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#0048A8] text-white">
              <ShieldCheck className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0048A8]">
                All clear
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#0B1220]">
                Dad reviewed and ignored the scam text. Nothing was sent.
              </p>
              <p className="mt-0.5 text-xs text-[#0B1220]/60">Today · 10:42 AM</p>
            </div>
          </div>
        </div>
        <p className="pt-3 text-center text-xs text-white/50">
          You only get pinged when it matters.
        </p>
      </div>
    </div>
  );
}

/* ---------- Use cases ---------- */

function UseCases() {
  const cases = [
    {
      icon: Mail,
      title: "Phishing emails",
      body: '"Your account has been compromised, click here to verify."',
    },
    {
      icon: Package,
      title: "Fake delivery texts",
      body: '"USPS: package undeliverable. Pay $1.99 to redirect."',
    },
    {
      icon: Monitor,
      title: "Tech support popups",
      body: '"Your computer is infected! Call Microsoft at 1-800…"',
    },
    {
      icon: Heart,
      title: "Romance & grandkid scams",
      body: '"Grandma, it\'s me. I\'m in jail, please don\'t tell mom."',
    },
  ];
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>What we catch</SectionEyebrow>
          <h2 className="mt-3 tracking-[-0.02em] text-4xl font-bold tracking-tight md:text-5xl">
            The 4 scams that empty bank accounts.
          </h2>
          <p className="mt-4 text-lg text-[#0B1220]/65">
            GuardLine is trained on millions of real scam reports, so it catches the ones your
            parents will actually see.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-3xl border border-[#0B1220]/8 bg-white p-6 transition hover:border-[#0048A8]/30"
            >
              <div className="grid size-11 place-items-center rounded-2xl bg-[#EFF6FF] text-[#0048A8]">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 tracking-[-0.02em] text-xl font-bold">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0B1220]/65">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Stat band ---------- */

function StatBand() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-[#0B1220] p-10 text-white md:grid-cols-3 md:p-16">
        {[
          { stat: "$10B+", label: "Lost to scams targeting seniors in 2024." },
          { stat: "98%", label: "Of scams GuardLine flags before a single click." },
          { stat: "<1s", label: "Average time from scam landing to alert." },
        ].map((s, i) => (
          <div
            key={s.stat}
            className={`text-center md:text-left ${
              i !== 0 ? "md:border-l md:border-white/10 md:pl-8" : ""
            }`}
          >
            <p className="tracking-[-0.02em] text-5xl font-black text-[#60A5FA] md:text-6xl">
              {s.stat}
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/70 md:text-lg">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Impact statement ---------- */

function ImpactStatement() {
  return (
    <section id="family" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <SectionEyebrow>The scale</SectionEyebrow>
        <p className="mt-4 text-[2.8rem] font-black leading-[1.05] tracking-[-0.03em] text-[#0B1220] sm:text-5xl md:text-6xl">
          Social engineering scams cost the world over
          <span className="text-[#0048A8]"> $1 trillion </span>
          every year.
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#0B1220]/65 md:text-xl">
          That is more than the global drug trade. Most victims are seniors, and most losses are never recovered.
        </p>
        <div className="mt-10">
          <AddToChromeButton size="lg" />
        </div>
      </div>
    </section>
  );
}


/* ---------- Pricing ---------- */

function PricingTeaser() {
  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 className="mt-3 tracking-[-0.02em] text-4xl font-bold tracking-tight md:text-5xl">
            Simple protection for every family.
          </h2>
          <p className="mt-4 text-lg text-[#0B1220]/65">
            Choose the plan that fits your household. Upgrade or cancel anytime.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border-2 border-[#0048A8] bg-white p-8 shadow-[0_30px_80px_-30px_rgba(0,72,168,0.4)]">
            <div className="flex items-center justify-between">
              <p className="tracking-[-0.02em] text-2xl font-bold">Personal</p>
              <span className="rounded-full bg-[#0048A8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Extension
              </span>
            </div>
            <p className="mt-2 text-[#0B1220]/60">Everything you need to stay safe online.</p>
            <p className="mt-6">
              <span className="tracking-[-0.02em] text-5xl font-black">$5</span>
              <span className="ml-1 text-[#0B1220]/60">/mo</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Real-time scam detection",
                "One-tap scam check",
                "1 trusted family contact",
                "Weekly safety digest",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-4 text-[#0048A8]" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <AddToChromeButton size="lg" />
            </div>
          </div>
          <div className="rounded-3xl border border-[#0B1220]/10 bg-[#F8F6EF] p-8">
            <div className="flex items-center justify-between">
              <p className="tracking-[-0.02em] text-2xl font-bold">Family</p>
              <span className="rounded-full bg-[#0B1220]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1220]/60">
                Extension + mobile
              </span>
            </div>
            <p className="mt-2 text-[#0B1220]/60">For households protecting multiple people.</p>
            <p className="mt-6">
              <span className="tracking-[-0.02em] text-5xl font-black">$15</span>
              <span className="ml-1 text-[#0B1220]/60">/mo</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Everything in Personal",
                "Up to 5 trusted contacts",
                "Live call monitoring (mobile)",
                "Priority human support",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-[#0B1220]/75">
                  <Lock className="size-4 text-[#0B1220]/40" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              disabled
              className="mt-7 inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#0B1220]/15 bg-white px-5 py-3 text-sm font-semibold text-[#0B1220]/50"
            >
              Join
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */

function FinalCta() {
  return (
    <section className="px-6 pb-24">
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-8 py-20 text-center md:px-16 md:py-28"
        style={{
          background:
            "radial-gradient(80% 100% at 50% 0%, rgba(59,130,246,0.25), transparent 60%), linear-gradient(180deg, #0B1220, #0048A8)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(2px 2px at 20% 30%, white, transparent), radial-gradient(2px 2px at 80% 70%, white, transparent), radial-gradient(1px 1px at 50% 50%, white, transparent)",
            backgroundSize: "120px 120px",
          }}
        />
        <h2 className="relative tracking-[-0.02em] text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
          One click. <br className="md:hidden" />
          A lifetime of protection.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/75">
          Install GuardLine on your browser today, and on your parent's tonight.
        </p>
        <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
          <AddToChromeButton size="lg" variant="light" label="Add to Chrome" />
          <AppStoreButton size="lg" variant="light" label="Get the iOS app" />
        </div>
        <p className="relative mt-6 text-sm text-white/60">
          No account. Uninstall anytime.
        </p>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function SiteFooter() {
  const cols = [
    {
      title: "Product",
      links: ["Browser extension", "Mobile app", "How it works", "Pricing"],
    },
    {
      title: "For Family",
      links: ["Set up a parent", "Family dashboard", "Alert history", "Help center"],
    },
    {
      title: "Company",
      links: ["About", "Press", "Careers", "Contact"],
    },
    {
      title: "Resources",
      links: ["Scam library", "Blog", "Safety tips", "Report a scam"],
    },
  ];
  return (
    <footer className="border-t border-[#0B1220]/10 bg-[#F8F6EF] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <BrandMark className="h-8" showWord />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-[#0B1220]/60">
              Scam protection for the people you love. Built for families, by a family.
            </p>
            <div className="mt-6">
              <AddToChromeButton size="md" />
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B1220]/50">
                {c.title}
              </p>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-[#0B1220]/75 transition hover:text-[#0048A8]"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#0B1220]/10 pt-6 text-sm text-[#0B1220]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GuardLine. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#0B1220]">Privacy</a>
            <a href="#" className="hover:text-[#0B1220]">Terms</a>
            <a href="#" className="hover:text-[#0B1220]">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
