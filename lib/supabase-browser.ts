"use client";
import { createBrowserClient } from "@supabase/ssr";

type BrowserSupabaseClient = ReturnType<typeof createBrowserClient>;
type TripGoGlobal = typeof globalThis & {
  __tripGoSupabaseBrowserClient?: BrowserSupabaseClient;
};

const tripGoGlobal = globalThis as TripGoGlobal;

export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;

  // Keep one auth client across browser components and Next.js Fast Refresh.
  tripGoGlobal.__tripGoSupabaseBrowserClient ??= createBrowserClient(url, key);
  return tripGoGlobal.__tripGoSupabaseBrowserClient;
}
