# GuardLine Chrome Extension — Spec to hand to Claude

Copy everything below into your Claude prompt. It's written so Claude can build the extension end-to-end with no follow-up questions.

---

## What you're building

A Manifest V3 Chrome extension called **GuardLine** that protects seniors and non-technical users from online scams in real time. It watches the pages they visit, the emails they read, and the texts/messages on screen — and warns them in plain English before they click, pay, or share info.

Standalone extension. No login. No backend account. All settings and history stored locally with `chrome.storage.local`. Works in Chrome, Edge, Brave, Arc, Opera.

---

## Brand & visual design

- **Name:** GuardLine
- **Tagline:** "AI that catches scams before you do."
- **Primary color:** `#0051BA` (brand blue). Dark: `#003F8C`. Background cream: `#F8F6EF`. Text: `#0B1220`.
- **Danger color:** `#EF4444` / text `#7F1D1D` / bg `#FEF2F2`.
- **Safe color:** brand blue (not green).
- **Fonts:** Inter for body, Fraunces for display headings (load via Google Fonts in the popup/warning HTML).
- **Tone:** Calm, warm, plain-spoken. No jargon. Big tap targets. Generous spacing. Assume the user is 65+.

---

## Core features (must-have)

### 1. Real-time page scanner (content script)
- Runs on every page (`<all_urls>`).
- Extracts the visible page text, page title, and final URL.
- Scores it for scam risk 0–100 using:
  - **URL heuristics** (lookalike domains like `amaz0n`, `wells-fargo-secure`, IDN homoglyphs, suspicious TLDs `.zip .top .xyz .co`, recently-registered-looking patterns, IP-address URLs, no HTTPS on a login form).
  - **Page heuristics** (password + credit-card field on the same page, urgency words "verify now / 24 hours / suspended / arrest warrant", gift-card requests, wire-transfer language, fake antivirus popups, "Microsoft support call 1-800…").
  - **Email scanner** when on Gmail/Outlook/Yahoo: scan the currently open message DOM, flag sender-spoofing, suspicious links, and known scam patterns. Inject a red banner above the message with verdict + 1-line reason.
- If risk ≥ 70: open the full-screen warning overlay (see #3).
- If risk 40–69: just light up the toolbar icon badge red with `!`, no popup.
- If risk < 40: do nothing.

### 2. Toolbar icon (action)
- Default state: blue GuardLine shield, no badge.
- Suspicious: yellow badge.
- Danger: red badge with `!`, pulsing.
- Clicking the icon opens a 360×520 popup that shows:
  - Current page verdict (Safe / Suspicious / Risky) with risk score.
  - "Why" — 2–4 plain-English bullet points.
  - "Take me back to safety" button (closes tab → opens `https://www.google.com`).
  - "Recent activity" — last 5 scans from `chrome.storage.local`.
  - Settings link.

### 3. Full-screen warning overlay (content-script injected)
- Triggered when risk ≥ 70.
- Big red card centered, dims the page behind it.
- Headline: "This site is risky."
- Plain-English reason ("Lookalike domain pretending to be Amazon. Asks for your password and card on the same page.").
- Three bullet red-flags.
- Two buttons:
  1. **"Take me back to safety"** (primary, dark) → closes the tab.
  2. **"I understand, continue anyway"** (tiny grey underline link) → dismisses for that tab + remembers in storage for 1 hour.
- Match the style of the warning popup in `src/routes/demo.tsx` exactly so it feels like the same product.

### 4. One-tap text checker
- A second tab inside the popup labeled "Check a message."
- Big textarea ("Paste any text, email, or message").
- "Check it" button → runs the same local heuristic scanner on the pasted text.
- Returns: Safe / Suspicious / Scam verdict, risk score, 1-line headline, red flags list, what-to-do advice in plain English.
- All processed locally — no network calls.

### 5. Settings page (`options.html`)
- Toggle: "Show warnings on risky sites" (default on).
- Toggle: "Scan emails in Gmail/Outlook" (default on).
- Sensitivity slider: Gentle / Balanced / Strict (changes the risk thresholds).
- "Clear activity history" button.
- "About GuardLine" with link back to the main site.

### 6. Recent activity log
- Every scan with risk ≥ 40 gets logged to `chrome.storage.local` with `{ url, domain, riskScore, verdict, timestamp }`.
- Cap at 100 most-recent entries.
- Shown in popup "Recent activity" and in options page in full.

---

## File structure

```
extension/
├── manifest.json          (MV3)
├── background.js          (service worker — badge updates, message bus)
├── content/
│   ├── scanner.js         (page text/url scoring + email DOM scanning)
│   └── overlay.js         (injects the full-screen warning when risk ≥ 70)
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── options/
│   ├── options.html
│   ├── options.css
│   └── options.js
├── lib/
│   ├── scoring.js         (pure scam-detection logic, shared everywhere)
│   └── storage.js         (chrome.storage.local helpers)
└── icons/
    ├── icon-16.png
    ├── icon-48.png
    └── icon-128.png       (blue shield, matches site logo)
```

## manifest.json essentials

- `manifest_version: 3`
- `permissions: ["storage", "activeTab", "tabs", "scripting"]`
- `host_permissions: ["<all_urls>"]`
- `action: { default_popup: "popup/popup.html", default_icon: ... }`
- `background: { service_worker: "background.js" }`
- `content_scripts: [{ matches: ["<all_urls>"], js: ["content/scanner.js", "content/overlay.js"], run_at: "document_idle" }]`
- `options_page: "options/options.html"`

---

## Scam detection rules (concrete starter list)

Have Claude implement these in `lib/scoring.js`:

**URL signals (each adds risk):**
- Domain contains `0` substituted for `o`, `1` for `l`, `rn` for `m` (homoglyphs) → +40
- Brand name as subdomain of another domain (e.g. `paypal.com.secure-login.co`) → +50
- Suspicious TLD (`.zip .top .xyz .country .review .work`) → +20
- IP address instead of hostname → +30
- No HTTPS but page has a password input → +35
- More than 3 hyphens in the hostname → +10

**Page content signals:**
- Both password input AND credit-card-shaped input on the same page → +35
- Phrases: "arrest warrant", "suspended account", "verify within 24 hours", "wire transfer", "gift card", "iTunes card", "bitcoin payment", "call this number immediately" → +20 each (cap +50)
- "Microsoft has detected" / "Your computer is infected" / fake-virus alert pattern → +60
- Tech-support phone number pattern (`1-800-…` next to "support") → +25

**Email signals (Gmail/Outlook DOM):**
- Sender display name says one brand, email domain is another → +40
- Email contains a shortened link (`bit.ly`, `tinyurl`) → +15
- "Click here to verify" + sense of urgency → +25

Final verdict bands: 0–39 Safe · 40–69 Suspicious · 70–100 Scam.

---

## Backend / API

**None.** Everything runs locally in the extension. No API keys, no auth, no Lovable Cloud, no fetch calls to external services. This keeps it private and makes the install trivial (no permissions warnings beyond `<all_urls>`).

---

## Packaging & install

- Build into `extension/` directory.
- Zip it for distribution.
- Until Chrome Web Store publish: users load unpacked via `chrome://extensions` → Developer mode → Load unpacked.

---

## What the extension should NOT do

- Do not block navigation silently — always show the warning first and let the user choose.
- Do not log keystrokes, form values, or any PII. Only scan **rendered visible text** and the URL.
- Do not phone home. No analytics, no remote config.
- Do not auto-submit anything or modify the page beyond injecting the warning overlay and the email banner.
- Do not require an account, email, or sign-in.

---

## Acceptance test

After install, the user should be able to:
1. Visit `amazon.com` → toolbar icon stays blue, no popup.
2. Visit a known phishing URL (or `http://amaz0n-security-verify.co`) → full-screen red warning appears within 1s, "Take me back to safety" closes the tab.
3. Open the popup → see the current page verdict + last 5 scanned sites.
4. Switch to the "Check a message" tab, paste an IRS gift-card scam text → get a "SCAM, risk 95" verdict with red flags listed.
5. Open settings → toggle warnings off → revisit risky site → no warning shown (icon still red).
