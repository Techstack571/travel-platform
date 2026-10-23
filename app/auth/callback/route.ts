import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const next = getSafeRedirectPath(searchParams.get("next"));
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(new URL("/login?auth_error=callback", origin));
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.redirect(new URL("/login?auth_error=callback", origin));
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL("/login?auth_error=callback", origin));
  }

  return NextResponse.redirect(new URL(next, origin));
}
