import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SPREADSHEET_ID = "1onxywYNCdEUWWA0c7k-3bREGldYgXJ7XeUXa_OePesg";
const RANGE = "Sheet1!A:O";
const GATEWAY = "https://connector-gateway.lovable.dev/google_sheets/v4";

const LeadSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string().optional().default(""),
  spa: z.string(),
  score: z.number(),
  tier: z.string(),
  estimatedLeak: z.number(),
  replyTime: z.string(),
  afterHours: z.string(),
  missedCalls: z.string(),
  followUp: z.string(),
  noShow: z.string(),
  monthlyInquiries: z.string(),
  apptValue: z.string(),
});

export const saveLead = createServerFn({ method: "POST" })
  .inputValidator((data) => LeadSchema.parse(data))
  .handler(async ({ data }) => {
    const lovableKey = process.env.LOVABLE_API_KEY;
    const sheetsKey = process.env.GOOGLE_SHEETS_API_KEY;
    if (!lovableKey || !sheetsKey) {
      throw new Error("Missing connector credentials");
    }
    const row = [
      new Date().toISOString(),
      data.name,
      data.email,
      data.phone,
      data.spa,
      data.score,
      data.tier,
      data.estimatedLeak,
      data.replyTime,
      data.afterHours,
      data.missedCalls,
      data.followUp,
      data.noShow,
      data.monthlyInquiries,
      data.apptValue,
    ];
    const url = `${GATEWAY}/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": sheetsKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [row] }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Sheets append failed ${res.status}: ${text}`);
    }
    return { ok: true };
  });