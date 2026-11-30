// VIEWMODEL · Home screen. Featured workshops, with the same seat badge as the List.
import { fetchFeatured } from "../models/HomeModel.js";
import { useRequest } from "./useRequest.js";
import { withSeatBadge } from "./CatalogViewModel.js";

export function useHome() {
  const request = useRequest(() => fetchFeatured(), []);
  return {
    status: request.status,
    error: request.error,
    retry: request.retry,
    featured: request.rows.map(withSeatBadge),
  };
}
