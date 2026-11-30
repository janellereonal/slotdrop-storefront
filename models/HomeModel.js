// MODEL · Home screen. Three workshops that still have seats, most seats first.
import { getRows } from "./supabase.js";

export function fetchFeatured() {
  return getRows(
    "products?select=id,name,category,studio,area,price,stock&stock=gt.0&order=stock.desc,name&limit=3"
  );
}
