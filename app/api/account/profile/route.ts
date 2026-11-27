import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function PATCH(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Profile service is not configured." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in to update your profile." }, { status: 401 });
  if (!user.email_confirmed_at) return NextResponse.json({ error: "Verify your email before updating your profile." }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request must contain valid JSON." }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid profile details." }, { status: 400 });
  const input = body as Record<string, unknown>;
  if (typeof input.fullName !== "string" || (input.phone !== null && typeof input.phone !== "string")) return NextResponse.json({ error: "Enter a valid name and phone number." }, { status: 400 });
  const fullName = input.fullName.trim();
  const phone = typeof input.phone === "string" ? input.phone.trim() : null;
  if (fullName.length < 2 || fullName.length > 100 || (phone && (phone.length > 30 || !/^[+\d().\s-]{7,30}$/.test(phone)))) return NextResponse.json({ error: "Enter a valid name and phone number." }, { status: 400 });
  const { error } = await supabase.from("profiles").update({ full_name: fullName, phone, updated_at: new Date().toISOString() }).eq("id", user.id);
  if (error) return NextResponse.json({ error: "Profile storage is not configured yet. Review and apply the profile migration." }, { status: 503 });
  return NextResponse.json({ success: true });
}
