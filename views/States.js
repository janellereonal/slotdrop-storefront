// VIEW · shared pieces every screen uses to draw its states. Drawing only: no fetch, no state, no rules.
const pesoFormat = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 });
const peso = (value) => pesoFormat.format(Number(value));

const CATEGORY_NAMES = { handbuilding: "Hand-building", "wheel-throwing": "Wheel-throwing", painting: "Painting" };
const categoryName = (value) => CATEGORY_NAMES[value] || value;

function Loading({ what }) {
  return (
    <div className="state state-loading" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      <p>Loading {what}…</p>
    </div>
  );
}

function Empty({ title, children }) {
  return (
    <div className="state state-empty" role="status">
      <p className="state-title">{title}</p>
      {children}
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <p className="state-title">Something went wrong while loading.</p>
      <p className="state-detail">{message}. Check your connection, then try again.</p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>Retry</button>
    </div>
  );
}

function SeatBadge({ text }) {
  if (!text) return null;
  const soldOut = text === "Sold out";
  return <span className={`badge ${soldOut ? "badge-soldout" : "badge-low"}`}>{text}</span>;
}

function WorkshopCard({ workshop, href }) {
  return (
    <a className={`card ${workshop.stock === 0 ? "card-soldout" : ""}`} href={href}>
      <div className={`card-art art-${workshop.category}`} aria-hidden="true">
        <span>{categoryName(workshop.category)}</span>
      </div>
      <div className="card-body">
        <p className="card-studio">{workshop.studio} · {workshop.area}</p>
        <h3 className="card-name">{workshop.name}</h3>
        <div className="card-foot">
          <span className="price">{peso(workshop.price)}</span>
          <SeatBadge text={workshop.seatBadge} />
        </div>
      </div>
    </a>
  );
}

SlotDrop.register("ui", { Loading, Empty, ErrorState, SeatBadge, WorkshopCard, peso, categoryName });
