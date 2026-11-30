// MODEL · List screen. Builds the PostgREST query and returns raw rows.
import { getRows } from "./supabase.js";

const LIST_COLUMNS = "id,sku,name,category,studio,area,price,stock";

// Characters that would break the PostgREST filter syntax are dropped from the search text.
function cleanSearch(q) {
  return (q || "").replace(/[*,()"\\]/g, " ").trim();
}

// List, narrowed by two query parameters:
//   q        → workshop name OR studio contains the text (ilike, * stands in for %)
//   category → exact match on category
export function fetchWorkshops({ q = "", category = "" } = {}) {
  const params = [`select=${LIST_COLUMNS}`, "order=name"];
  const text = cleanSearch(q);
  if (text) {
    const like = encodeURIComponent(`*${text}*`);
    params.push(`or=(name.ilike.${like},studio.ilike.${like})`);
  }
  if (category) params.push(`category=eq.${encodeURIComponent(category)}`);
  return getRows(`products?${params.join("&")}`);
}
