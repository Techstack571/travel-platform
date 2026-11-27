import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const next = getSafeRedirectPath(searchParams.get("next"));
  const code = searchParams.get("code");

  if (!code) {
    const recovery = searchParams.get("type") === "recovery" || next === "/reset-password";
    return NextResponse.redirect(new URL(`/auth/error?kind=${recovery ? "recovery" : "link"}`, origin));
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.redirect(new URL("/auth/error?kind=link", origin));
  }

  let error: { message: string } | null = null;
  try {
    ({ error } = await supabase.auth.exchangeCodeForSession(code));
  } catch {
    return NextResponse.redirect(new URL("/auth/error?kind=link", origin));
  }
  if (error) {
    const recovery = searchParams.get("type") === "recovery" || next === "/reset-password";
    return NextResponse.redirect(new URL(`/auth/error?kind=${recovery ? "recovery" : "link"}`, origin));
  }

  if (searchParams.get("type") === "signup") {
    const verified = new URL("/auth/verified", origin);
    verified.searchParams.set("next", next);
    return NextResponse.redirect(verified);
  }
  return NextResponse.redirect(new URL(next, origin));
}
