# AI usage

| Date | Tool | What I asked for | What I kept or changed | How I checked it |
|---|---|---|---|---|
| Nov 30 | Claude | The database: `db/schema.sql`, `db/seed.sql` and the RLS setup in my Supabase project | Kept the spec's three tables and its RLS policy SQL; added `studio`, `area` and `duration_minutes`; picked Bumi & Ashe mug-making as sold out and AMT hand-building as low stock | The Workshops page loads all 8 rows live from Supabase; with the publishable key, orders and order_items are denied |
| Nov 30 | Claude | The app code: Models, ViewModels (four states and the seat badge), Views and the 375px CSS | Kept the MVVM split: Supabase calls only in `models/`, state and `computeSeatBadge()` in `viewmodels/`, Views only draw | In my recording: the search returns 200 with JSON, the badges show Only 2 seats left and Sold out, and Offline shows the error state until Retry |
| Nov 30 | Claude | Drafts of the README, reflection, predict-then-run and this file, plus the two DevTools screenshots in `docs/` (Claude captured them from my app) | Kept the drafts after reviewing them against the spec | Compared the reflection's six questions and 400-word limit with the spec, and the screenshots with what I see in DevTools |
