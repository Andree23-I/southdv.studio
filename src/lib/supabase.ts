import { createClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://oywwwljhhbdatlecljos.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95d3d3bGpoaGJkYXRsZWNsam9zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQwNTM2MTIsImV4cCI6MjEwOTYyOTYxMn0.HhPs7wCjyUZTFyJbkwQI7v_z26NTk1q0X8449WqPSvo";

export const getSupabaseConfig = () => {
  const url =
    process.env.NEXT_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    DEFAULT_SUPABASE_URL;

  const key =
    process.env.NEXT_SUPABASE_ANON_KEY ||
    process.env.NEXT_SUPABASE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_KEY ||
    process.env.SUPABASE_API_KEY ||
    DEFAULT_SUPABASE_ANON_KEY;

  return { url, key };
};

export const isSupabaseConfigured = () => {
  const { url, key } = getSupabaseConfig();
  return Boolean(url && key);
};

export const getSupabaseClient = () => {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) {
    return null;
  }
  return createClient(url, key, {
    auth: {
      persistSession: false,
    },
  });
};
