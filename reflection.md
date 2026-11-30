# Reflection

**1. What does Row Level Security do that hiding the key does not?**
The publishable key ships inside my page, so anyone can copy it from DevTools. RLS decides what that key can actually do on each table: anon can read products, but orders and order_items have no policy and no grant, so a request for them gets "permission denied" no matter who sends it.

**2. Why does the computed field belong in the ViewModel and not in a column?**
The seat badge depends on stock, which changes every time a seat is booked. A badge column could go stale and disagree with stock. Computing it in `CatalogViewModel.js` means it is always worked out from the current number, and Home, List and Detail all reuse the same `computeSeatBadge()` instead of repeating the rule in JSX.

**3. Why is a search with no matches 200 with an empty array?**
The request itself worked: the table exists, the key is allowed, and the query ran. It just found zero rows. An error code would mean something broke. That is why my empty state says "No workshops found for 'zzz'" and offers Clear search, while the error state offers Retry.

**4. Which state was hardest, and what did I learn?**
Error with a working Retry. A stack trace in the Console is not an error state. I had to catch the failure in the ViewModel, keep the message, and make Retry re-run the same Model call. I also learned that a wrong id is not an error: Supabase still answers 200 with `[]`, so Detail decides "not found" with `rows.length === 0`.

**5. The file holding each layer**
- Model, `models/CatalogModel.js` (with `supabase.js`, `HomeModel.js`, `DetailModel.js`): builds the Supabase URL and fetches rows.
- ViewModel, `viewmodels/CatalogViewModel.js`: the `useCatalog()` hook holding status, search text, category and the seat badge.
- View, `views/Catalog.js`: draws whichever of the four states the hook is in.

**6. One thing worse than our GC2 build**
Our GC2 SlotDrop has an Express server between the browser and the database, so business rules and the booking flow run on the server with 164 automated tests behind them. This build has no server, so the browser talks straight to Supabase, there are no tests, and nobody can book a seat yet.
