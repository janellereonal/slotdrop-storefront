// MODEL · Detail screen. One row by id.
// An unknown id comes back as 200 with [] (not a 404); the ViewModel decides "not found".
import { getRows } from "./supabase.js";

export function fetchWorkshopById(id) {
  return getRows(`products?select=*&id=eq.${encodeURIComponent(id)}`);
}
