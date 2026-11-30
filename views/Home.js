// VIEW · Home screen. Draws whichever state useHome() is in.
// Import paths start from index.html, because Babel runs this file as an inline script there.
import { useHome } from "./viewmodels/HomeViewModel.js";
import { listHref, detailHref } from "./viewmodels/RouteViewModel.js";

function Home() {
  const vm = useHome();
  const { Loading, Empty, ErrorState, WorkshopCard } = SlotDrop.views.ui;

  return (
    <main className="screen">
      <section className="hero">
        <p className="eyebrow">Pottery and painting near Katipunan</p>
        <h1>Grab a released seat at a real studio class, without the group-chat chase.</h1>
        <a className="btn btn-primary" href={listHref()}>Browse all workshops</a>
      </section>

      <section aria-labelledby="featured-title">
        <h2 id="featured-title">Seats open this week</h2>
        {vm.status === "loading" && <Loading what="featured workshops" />}
        {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}
        {vm.status === "empty" && (
          <Empty title="No workshop has open seats right now.">
            <a className="btn" href={listHref()}>See every workshop</a>
          </Empty>
        )}
        {vm.status === "ready" && (
          <div className="grid">
            {vm.featured.map((w) => <WorkshopCard key={w.id} workshop={w} href={detailHref(w.id)} />)}
          </div>
        )}
      </section>
    </main>
  );
}

SlotDrop.register("Home", Home);
