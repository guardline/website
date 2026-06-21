import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";

const InputSchema = z.object({
  text: z.string().min(1).max(4000),
});

const ResultSchema = z.object({
  verdict: z.enum(["safe", "suspicious", "scam"]),
  riskScore: z.number().min(0).max(100),
  headline: z.string(),
  flags: z.array(z.string()).max(5),
  explanation: z.string(),
  advice: z.string(),
});

export type ScamCheckResult = z.infer<typeof ResultSchema>;

const SYSTEM_PROMPT = `You are GuardLine, a kind, plain-spoken assistant that helps older adults spot phone, text, and email scams.

You will be given a message a senior received (a text, an email, or words a caller said).

Decide whether it is a scam, suspicious, or safe, then explain in WARM, SIMPLE language a 75-year-old would understand.

Rules:
- Short sentences. No jargon. No "phishing", "vishing", "social engineering". Say what scammers DO instead.
- "headline" is one short sentence (max 10 words) like "This looks like an IRS gift card scam."
- "flags" are 1-4 short phrases, each <= 6 words, quoted or paraphrased red flags from the message.
- "explanation" is 2-3 short sentences explaining WHY it's a scam in human terms.
- "advice" is one clear next step like "Hang up and call your daughter." or "Delete this text. Do not click the link."
- riskScore: 0-30 safe, 31-69 suspicious, 70-100 scam. Be willing to call obvious scams 90+.
- If clearly safe (e.g. a real message from a known service with no red flags), still be kind: "This looks okay, but..."`;

export const checkScam = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }): Promise<ScamCheckResult> => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key);

    const { text } = await generateText({
      model: gateway("google/gemini-3-flash-preview"),
      system: SYSTEM_PROMPT,
      prompt: `Message the senior received:\n\n"""${data.text}"""\n\nRespond with ONLY a JSON object matching this exact shape (no markdown, no commentary):\n{"verdict":"safe"|"suspicious"|"scam","riskScore":number 0-100,"headline":string,"flags":string[],"explanation":string,"advice":string}`,
    });

    // Strip code fences if the model added them, then parse.
    const cleaned = text
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "");
    const parsed = JSON.parse(cleaned);
    return ResultSchema.parse(parsed);
  });
