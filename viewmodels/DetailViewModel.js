// VIEWMODEL · Detail screen. One workshop by id.
// "Not found" is decided here with rows.length === 0, because Supabase answers 200 with [] for a wrong id.
import { fetchWorkshopById } from "../models/DetailModel.js";
import { useRequest } from "./useRequest.js";
import { withSeatBadge } from "./CatalogViewModel.js";

const isId = (id) => /^\d+$/.test(String(id));

export function useWorkshopDetail(id) {
  // A non-numeric id can't match any row, so it skips the request and goes straight to "not found".
  const request = useRequest(() => (isId(id) ? fetchWorkshopById(id) : Promise.resolve([])), [id]);
  const row = request.rows[0];
  return {
    id,
    status: request.status === "empty" ? "notFound" : request.status,
    error: request.error,
    retry: request.retry,
    workshop: row ? withSeatBadge(row) : null,
  };
}
