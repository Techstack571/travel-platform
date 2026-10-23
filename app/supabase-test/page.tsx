
"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export default function SupabaseTestPage() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    async function testConnection() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setStatus("Supabase is not configured. Add the public URL and publishable key to .env.local.");
        return;
      }
      const { error } = await supabase
        .from("destinations")
        .select("id")
        .limit(1);

      if (error?.code === "42P01" || error?.code === "PGRST205") {
        setStatus(
          "Supabase connected, but the destinations table has not been created yet."
        );
      } else if (error) {
        setStatus(`Connection check returned: ${error.message}`);
      } else {
        setStatus("Connected successfully! The destinations table is accessible.");
      }
    }

    testConnection();
  }, []);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold">TripGo — Supabase Test</h1>
      <p className="mt-4">{status}</p>
    </main>
  );
}
