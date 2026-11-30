// VIEWMODEL · which screen is showing. The URL hash is the source of truth, so Back and Refresh work.
//   #/                          → Home
//   #/workshops?q=...&category= → List
//   #/workshops/5               → Detail
export function parseRoute(hash) {
  const [path, query = ""] = (hash || "").replace(/^#/, "").split("?");
  const params = Object.fromEntries(new URLSearchParams(query));
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "workshops" && parts[1] !== undefined) return { screen: "detail", id: decodeURIComponent(parts[1]) };
  if (parts[0] === "workshops") return { screen: "list", q: params.q || "", category: params.category || "" };
  return { screen: "home" };
}

export function listHref({ q = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  const query = params.toString();
  return `#/workshops${query ? `?${query}` : ""}`;
}

export function detailHref(id) {
  return `#/workshops/${id}`;
}

export function useRoute() {
  const { useState, useEffect } = React;
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const go = (href) => { window.location.hash = href.replace(/^#/, ""); };
  return { route, go };
}
