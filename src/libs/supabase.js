import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  console.warn("⚠️ NEXT_PUBLIC_SUPABASE_URL is missing. Please create a .env.local file with your credentials.");
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
