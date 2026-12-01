import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

if (!url || !key) {
  throw new Error("The application backend is not configured.");
}

export const supabase = createClient<Database>(url, key, {
  auth: {
    storage: typeof window === "undefined" ? undefined : window.localStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    flowType: "pkce",
  },
});

export async function isDiscordProviderEnabled(): Promise<boolean> {
  if (!url || !key) {
    throw new Error("The application backend is not configured.");
  }

  const response = await fetch(`${url}/auth/v1/settings`, {
    headers: { apikey: key },
  });

  if (!response.ok) {
    throw new Error("Unable to check Discord sign-in settings. Please try again.");
  }

  const settings = (await response.json()) as {
    external?: { discord?: boolean };
  };

  return settings.external?.discord === true;
}
