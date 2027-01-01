import { createClient, SupabaseClient } from "@supabase/supabase-js/dist/index.cjs";

const VITE_SUPABASE_URL = "https://sxaaniukjxmgqhkfoqoy.supabase.co";
const VITE_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_i4UC8BazL9JzUcoLF6FHuA_ok4yHVnW";

export const SUPABASE = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY);