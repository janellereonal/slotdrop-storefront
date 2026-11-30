// VIEWMODEL helper · turns one Model call into the four states a screen can draw.
// status: "loading" | "empty" | "error" | "ready". No DOM, no fetch here: the Model does the fetching.
export function useRequest(load, deps) {
  const { useState, useEffect, useCallback } = React;
  const [state, setState] = useState({ status: "loading", rows: [], error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true; // ignore answers that arrive after the user has moved on
    setState({ status: "loading", rows: [], error: null });
    load()
      .then((rows) => {
        if (current) setState({ status: rows.length === 0 ? "empty" : "ready", rows, error: null });
      })
      .catch((err) => {
        if (current) setState({ status: "error", rows: [], error: err.message });
      });
    return () => { current = false; };
  }, [...deps, attempt]);

  // Retry re-runs the same Model call.
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
