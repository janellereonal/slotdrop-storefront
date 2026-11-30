# AI usage

| Date | Tool | What I asked for | What I kept or changed | How I checked it |
|---|---|---|---|---|
| Nov 30 | Claude | Read the Individual Finals spec and list every requirement and the rubric layers | Used it as my checklist; reread the spec myself for §3, §5 and §11 | Compared the checklist with the Notion spec line by line |
| Nov 30 | Claude | `db/schema.sql` and `db/seed.sql` for SlotDrop, using our group's 8 real studio workshops | Kept the spec's three-table shape; added `studio`, `area` and `duration_minutes` to products; chose Bumi & Ashe mug-making as sold out and AMT hand-building as low stock | Ran both files in a blank Supabase project and opened the Table Editor: 8 rows |
| Nov 30 | Claude | RLS policies and grants | Kept a read policy + grant on products only; turned off Supabase's "grant API access to new tables automatically" so nothing else is exposed | With the publishable key: products returns rows, orders and order_items return "permission denied", inserting a product is refused |
| Nov 30 | Claude | The Model files (`models/`) and the three Supabase calls | Kept one shared `getRows()` so the Supabase URL only lives in `models/supabase.js`; search covers name or studio | Network tab: `products?select=...&or=(name.ilike.*laro*,...)` returns 200 with the two Laro rows |
| Nov 30 | Claude | The ViewModels as hooks, including the four states and the seat badge | Kept `useRequest()` for loading/empty/error/ready; the seat badge is computed only in `CatalogViewModel.js` | Searched "zzz" (empty), went offline (error), clicked Retry (ready again), opened id 999 (not found) |
| Nov 30 | Claude | The three View files and the CSS for 375px | Kept the layout; Views only draw, no fetch and no state | DevTools device mode at 375px: no sideways scrolling, all buttons at least 44px tall |
| Nov 30 | Claude | Drafts of the README and this file | Rewrote parts in my own words | Word count under the limits |
| Nov 30 | Claude | The two DevTools screenshots in `docs/` | Claude served my app, opened Chrome DevTools, and captured the List request (query string, 200, JSON) and the Offline error state next to the Console | Checked each image against §7; switched back online and Retry brought the rows back |
