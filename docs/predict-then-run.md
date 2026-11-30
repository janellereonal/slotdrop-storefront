# Predict, then run

**Function:** `computeSeatBadge(stock)` in `viewmodels/CatalogViewModel.js` (the one computed field).

It returns `"Sold out"` when stock is 0, `"Only N seat(s) left"` when stock is 3 or less, and `null` otherwise.

## Predictions (written before running anything)

| # | Input | What I predicted | Why |
|---|---|---|---|
| 1 | `computeSeatBadge(1)` | `"Only 1 seat left"` | 1 is low stock, and the function says "seat" (not "seats") for exactly one. |
| 2 | `computeSeatBadge(4)` | `null` | 4 is above the low-seat line of 3, so no badge. |
| 3 | `computeSeatBadge(-2)` | `"Sold out"` | A negative number means there are no seats, so I expected it to count as sold out. |

## How I ran it

In the browser Console, with the app served on `http://localhost:3000`:

```js
const vm = await import("./viewmodels/CatalogViewModel.js");
[1, 4, -2].map(vm.computeSeatBadge);
```

## Real output

```
computeSeatBadge(1)  → "Only 1 seat left"
computeSeatBadge(4)  → null
computeSeatBadge(-2) → "Only -2 seats left"
```

## Mismatches

**#3 did not match.** I predicted `"Sold out"` but got `"Only -2 seats left"`.

The function only says "Sold out" when stock is *exactly* 0 (`stock === 0`). The next check is `stock <= 3`, and -2 is less than 3, so it falls into the low-stock branch and prints the number as it is.

This can't happen with real data, because `schema.sql` has `check (stock >= 0)` on the products table, so the database refuses a negative stock before it ever reaches the page. The database is the guard here, not the function. If stock ever came from somewhere without that check (for example a form), I would change the first line to `if (stock <= 0) return "Sold out";`.

#1 and #2 matched.
