import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET /api/unsubscribe?id=<prospect_id>
// Called when someone clicks the unsubscribe link in an outreach email.
// Marks them unsubscribed in Supabase and redirects to the confirmation page.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.redirect(new URL("/unsubscribe?status=invalid", req.url));
  }

  const { error } = await sb
    .from("prospects")
    .update({ email_status: "unsubscribed" })
    .eq("id", id)
    .neq("email_status", "unsubscribed"); // idempotent

  if (error) {
    console.error("Unsubscribe error:", error);
    return NextResponse.redirect(new URL("/unsubscribe?status=error", req.url));
  }

  return NextResponse.redirect(new URL("/unsubscribe?status=done", req.url));
}

// POST /api/unsubscribe  (RFC 8058 one-click List-Unsubscribe-Post)
// Email clients that support one-click (Gmail, Apple Mail) POST here automatically
// when the user clicks "Unsubscribe" in the email header chrome.
export async function POST(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await sb
    .from("prospects")
    .update({ email_status: "unsubscribed" })
    .eq("id", id);

  if (error) {
    console.error("Unsubscribe POST error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
