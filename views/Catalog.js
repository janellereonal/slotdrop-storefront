// VIEW · List screen. Draws one of four states from useCatalog(). No fetch, no state, no rules here.
// Import paths start from index.html, because Babel runs this file as an inline script there.
import { useCatalog } from "./viewmodels/CatalogViewModel.js";
import { detailHref } from "./viewmodels/RouteViewModel.js";

function Catalog({ q, category, onSearch }) {
  const vm = useCatalog({ q, category, onSearch });
  const { Loading, Empty, ErrorState, WorkshopCard } = SlotDrop.views.ui;

  // What was searched for, e.g. ' for "laro" in Wheel-throwing'
  const searchedFor = (vm.q ? ` for "${vm.q}"` : "") + (vm.category ? ` in ${vm.categoryLabel}` : "");

  return (
    <main className="screen">
      <h1>All workshops</h1>

      <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); vm.submitSearch(); }}>
        <label htmlFor="search-input" className="sr-only">Search workshops or studios</label>
        <input
          id="search-input"
          type="search"
          placeholder="Search a workshop or studio"
          value={vm.draft}
          onChange={(e) => vm.setDraft(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      <div className="chips" role="group" aria-label="Filter by category">
        {vm.categories.map((c) => (
          <button
            key={c.value || "all"}
            type="button"
            className={`chip ${vm.category === c.value ? "chip-on" : ""}`}
            aria-pressed={vm.category === c.value}
            onClick={() => vm.chooseCategory(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {vm.status === "loading" && <Loading what="workshops" />}
      {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}
      {vm.status === "empty" && (
        <Empty title={`No workshops found${searchedFor}.`}>
          <p>Try a studio name like "Laro" or a different category.</p>
          <button type="button" className="btn" onClick={vm.clearSearch}>Clear search</button>
        </Empty>
      )}
      {vm.status === "ready" && (
        <>
          <p className="count">
            {vm.workshops.length} workshop{vm.workshops.length === 1 ? "" : "s"}{searchedFor}
          </p>
          <div className="grid">
            {vm.workshops.map((w) => <WorkshopCard key={w.id} workshop={w} href={detailHref(w.id)} />)}
          </div>
        </>
      )}
    </main>
  );
}

SlotDrop.register("Catalog", Catalog);
