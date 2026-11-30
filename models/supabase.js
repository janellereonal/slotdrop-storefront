// MODEL LAYER · the only place that talks to Supabase.
// No DOM, no React state, no business rules here.
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "../config.js";

// GET /rest/v1/<path> with the publishable key. Always resolves to an array of rows.
export async function getRows(path) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
  });
  if (!res.ok) throw new Error(`Could not load workshops (${res.status})`);
  const rows = await res.json(); // always an array, even for "no match"
  return rows;
}
