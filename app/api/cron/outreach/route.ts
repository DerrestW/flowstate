import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { DO_NOT_EMAIL, sendOutreach } from "@/lib/email/sendOutreach";
import { houstonDate, noSendReason } from "@/lib/email/sendCalendar";

// Daily outreach job — Vercel runs it Mon–Fri (see vercel.json). Protected by CRON_SECRET in middleware.
//
// Sends the Summer 2027 email to DAILY_SUMMER_COUNT people a day (default 2, set 0 in Vercel to pause).
// Skips weekends and holidays (lib/email/sendCalendar.ts). Each person gets it once, one per city per day,
// Parks & Rec / events people first. Nobody who was emailed in the last 30 days, and nobody marked
// replied, unsubscribed, bounced, etc. The October pitch + follow-up sequence is finished and no longer runs.
export const maxDuration = 300;

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

function titleRank(title: string) {
  const t = (title || "").toLowerCase();
  if (/park|recreat|event|tourism|visitor|main street/.test(t)) return 0;
  if (/(city|town|township|village|county) (manager|administrator)/.test(t)) return 1;
  if (/economic dev/.test(t)) return 2;
  if (/mayor/.test(t)) return 4;
  return 3;
}

const TEMPLATE = "summer_2027";
const ELIGIBLE = ["uncontacted", "emailed", "opened", "clicked"];
const DAY_MS = 86_400_000;
// Never in the automatic queue: Arvada, Bowie, Scranton and Carlsbad asked to be removed by email in Oct 2026;
// Scottsbluff is an active conversation.
const BLOCKED_CITIES = /\b(arvada|bowie|scranton|carlsbad|scotts\s?bluff)\b/i;

export async function GET(req: NextRequest) {
  const now = new Date();
  const dryRun = req.nextUrl.searchParams.get("dry_run") === "1"; // lists who is next, sends nothing
  const blocked = noSendReason(now);
  if (blocked && !dryRun) return NextResponse.json({ skipped: blocked });

  const parsed = Number(process.env.DAILY_SUMMER_COUNT ?? 2);
  const dailyCount = Number.isFinite(parsed) ? Math.max(0, Math.min(200, Math.floor(parsed))) : 2;

  // Supabase returns at most 1,000 rows per request
  const all: any[] = [];
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await sb.from("prospects").select("*")
      .order("created_at", { ascending: true }).order("id").range(from, from + 999);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    all.push(...(data || []));
    if (!data || data.length < 1000) break;
  }

  // Counting today's sends keeps the daily limit even if the job is triggered twice
  const today = houstonDate(now);
  const sentToday = all.filter(p => p.last_template === TEMPLATE && p.last_emailed_at && houstonDate(new Date(p.last_emailed_at)) === today).length;
  const remaining = Math.max(0, dailyCount - sentToday);

  // An address that opted out, bounced or replied on any row is off limits on every row
  const norm = (e: unknown) => String(e || "").trim().toLowerCase();
  const stopped = new Set(all.filter(p => DO_NOT_EMAIL.includes(p.email_status) || p.last_template === TEMPLATE).map(p => norm(p.email)));
  const queue = all
    .filter(p => norm(p.email).includes("@") && !stopped.has(norm(p.email)) && ELIGIBLE.includes(p.email_status || "uncontacted"))
    .filter(p => !BLOCKED_CITIES.test(p.city || ""))
    .filter(p => !p.last_emailed_at || now.getTime() - new Date(p.last_emailed_at).getTime() > 30 * DAY_MS)
    .sort((a, b) => titleRank(a.title) - titleRank(b.title));

  const cities = new Set<string>();
  const picked: any[] = [];
  for (const p of queue) {
    if (picked.length >= (dryRun ? Math.max(dailyCount, 20) : remaining)) break;
    const key = `${(p.city || "").toLowerCase()}|${(p.state || "").toLowerCase()}`;
    if (cities.has(key)) continue;
    cities.add(key);
    picked.push(p);
  }

  if (dryRun) {
    return NextResponse.json({ dryRun, blocked, dailyCount, sentToday, queued: queue.length,
      next: picked.map(p => ({ name: p.name, title: p.title, city: p.city, state: p.state, email: p.email })) });
  }
  const results = await sendOutreach(sb, picked, TEMPLATE);
  return NextResponse.json({ ranAt: now.toISOString(), dailyCount, sentToday, queued: queue.length, results });
}
