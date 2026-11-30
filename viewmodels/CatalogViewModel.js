// VIEWMODEL · List screen. Owns state, derived values and actions. Consumed as a hook: useCatalog().
// No DOM, no fetch: it asks the Model for rows and hands the View something ready to draw.
import { fetchWorkshops } from "../models/CatalogModel.js";
import { useRequest } from "./useRequest.js";

export const LOW_SEATS = 3;

// THE computed field: a seat badge worked out from stock. Not a column, not in the JSX.
//   0 seats      → "Sold out"
//   1–3 seats    → "Only N seat(s) left"
//   more seats   → null (no badge)
export function computeSeatBadge(stock) {
  if (stock === 0) return "Sold out";
  if (stock <= LOW_SEATS) return `Only ${stock} seat${stock === 1 ? "" : "s"} left`;
  return null;
}

export function withSeatBadge(row) {
  return { ...row, seatBadge: computeSeatBadge(row.stock) };
}

export const CATEGORIES = [
  { value: "", label: "All" },
  { value: "handbuilding", label: "Hand-building" },
  { value: "wheel-throwing", label: "Wheel-throwing" },
  { value: "painting", label: "Painting" },
];

// q and category come from the URL (so Back and Refresh keep the search).
// onSearch(next) is how the ViewModel asks the router to change the URL.
export function useCatalog({ q = "", category = "", onSearch }) {
  const { useState, useEffect } = React;
  const request = useRequest(() => fetchWorkshops({ q, category }), [q, category]);

  // The text in the search box before it is submitted.
  const [draft, setDraft] = useState(q);
  useEffect(() => setDraft(q), [q]);

  const categoryLabel = (CATEGORIES.find((c) => c.value === category) || CATEGORIES[0]).label;

  return {
    status: request.status,
    error: request.error,
    retry: request.retry,
    workshops: request.rows.map(withSeatBadge),
    q,
    category,
    categoryLabel,
    categories: CATEGORIES,
    draft,
    setDraft,
    submitSearch: () => onSearch({ q: draft.trim(), category }),
    chooseCategory: (value) => onSearch({ q, category: value }),
    clearSearch: () => onSearch({ q: "", category: "" }),
  };
}
