import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { flights, hotels } from "@/lib/travel-data";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Booking service is not configured. Set up Supabase to create demo records." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in to save a demo booking." }, { status: 401 });
  if (!user.email_confirmed_at) return NextResponse.json({ error: "Verify your email before saving a demo booking." }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request must contain valid JSON." }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid booking details." }, { status: 400 });
  const input = body as Record<string, unknown>;
  if ((input.type !== "flight" && input.type !== "hotel") || typeof input.itemId !== "string" || typeof input.name !== "string" || typeof input.email !== "string") return NextResponse.json({ error: "Please provide valid booking details." }, { status: 400 });
  const name = input.name.trim(); const email = input.email.trim().toLowerCase();
  if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return NextResponse.json({ error: "Please provide a valid name and email." }, { status: 400 });
  const item = input.type === "flight" ? flights.find(x => x.id === input.itemId) : hotels.find(x => x.id === input.itemId);
  if (!item) return NextResponse.json({ error: "This sample option is no longer available." }, { status: 400 });
  const reference = `TG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const { error } = await supabase.rpc("create_demo_booking", { p_type: input.type, p_item_id: item.id, p_name: name, p_email: email, p_reference: reference });
  if (error) return NextResponse.json({ error: "We couldn't save your demo booking. Check your account setup and try again." }, { status: 500 });
  return NextResponse.json({ reference, status: "pending_demo" }, { status: 201 });
}
