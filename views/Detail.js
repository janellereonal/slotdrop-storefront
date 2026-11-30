// VIEW · Detail screen. One workshop, or a readable "not found" for a wrong id.
// Import paths start from index.html, because Babel runs this file as an inline script there.
import { useWorkshopDetail } from "./viewmodels/DetailViewModel.js";
import { listHref } from "./viewmodels/RouteViewModel.js";

function Detail({ id }) {
  const vm = useWorkshopDetail(id);
  const { Loading, Empty, ErrorState, SeatBadge, peso, categoryName } = SlotDrop.views.ui;
  const w = vm.workshop;

  return (
    <main className="screen">
      <a className="back" href={listHref()}>← All workshops</a>

      {vm.status === "loading" && <Loading what="this workshop" />}
      {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}
      {vm.status === "notFound" && (
        <Empty title={`We couldn't find workshop "${vm.id}".`}>
          <p>The link may be old, or the workshop was removed.</p>
          <a className="btn btn-primary" href={listHref()}>Browse all workshops</a>
        </Empty>
      )}
      {vm.status === "ready" && (
        <article className="detail">
          <div className={`detail-art art-${w.category}`} aria-hidden="true">
            <span>{categoryName(w.category)}</span>
          </div>
          <p className="card-studio">{w.studio} · {w.area}</p>
          <h1>{w.name}</h1>
          <div className="detail-price">
            <span className="price">{peso(w.price)}</span>
            <span className="per">per person</span>
            <SeatBadge text={w.seatBadge} />
          </div>
          <dl className="facts">
            <div><dt>Technique</dt><dd>{categoryName(w.category)}</dd></div>
            <div><dt>Length</dt><dd>{w.duration_minutes / 60} hours</dd></div>
            <div><dt>Seats released</dt><dd>{w.stock}</dd></div>
            <div><dt>SKU</dt><dd>{w.sku}</dd></div>
          </dl>
          {w.stock === 0 ? (
            <div className="note note-soldout">
              <p>Every seat SlotDrop had for this class is taken. Studios release new seats weekly.</p>
              <a className="btn btn-primary" href={listHref({ category: w.category })}>
                See other {categoryName(w.category).toLowerCase()} classes
              </a>
            </div>
          ) : (
            <p className="note">Booking opens in the next build. For now, note the studio and the class you want.</p>
          )}
        </article>
      )}
    </main>
  );
}

SlotDrop.register("Detail", Detail);
