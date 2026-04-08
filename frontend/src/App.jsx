import { useState } from "react";
import "./App.css";

function App() {
  const [start, setStart] = useState("WH");
  const [end, setEnd] = useState("C");
  const [routeData, setRouteData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const locations = [
    { id: "WH", label: "Warehouse" },
    { id: "A", label: "Stop A" },
    { id: "B", label: "Stop B" },
    { id: "C", label: "Stop C" },
    { id: "D", label: "Stop D" },
  ];

  async function handleFindRoute(e) {
    e.preventDefault();

    setError("");
    setRouteData(null);

    if (start === end) {
      setError("Start and End cannot be the same.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/route?start=${start}&end=${end}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch route");
      }

      const data = await response.json();
      setRouteData(data);
    } catch (err) {
      setError("Could not fetch route. Check backend/server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <div className="card">
        <p className="badge">RouteWise • Phase 1</p>

        <h1>
          Smart Delivery Route <span className="highlight">Optimizer</span>
        </h1>

        <p className="subtitle">
          Enter a start and end location to find the shortest delivery path.
        </p>

        <div className="layout">
          <div className="left">
            <h2>Input</h2>

            <form className="route-form" onSubmit={handleFindRoute}>
              <div className="input-group">
                <label htmlFor="start">Start</label>
                <select
                  id="start"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label htmlFor="end">End</label>
                <select
                  id="end"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  const temp = start;
                  setStart(end);
                  setEnd(temp);
                }}
              >
                Swap
              </button>

              <button type="submit" disabled={loading}>
                {loading ? "Finding Route..." : "Find Shortest Route"}
              </button>
            </form>

            {error && <p className="error">{error}</p>}
          </div>

          <div className="right">
            <h2>Result</h2>

            {routeData ? (
              <div className="result">
                <h2>Route Result</h2>

                <p className="hint">
                  Found using Dijkstra&apos;s Algorithm.
                  <br />
                  Note: If distance is Infinity, it means no path exists between
                  the selected locations.
                </p>

                <p>
                  <strong>Start:</strong> {routeData.start}
                </p>
                <p>
                  <strong>End:</strong> {routeData.end}
                </p>
                <p>
                  <strong>Distance:</strong>{" "}
                  {routeData.distance === Infinity
                    ? "No path"
                    : routeData.distance}
                </p>
                <p>
                  <strong>Path:</strong>{" "}
                  {routeData.path.length === 0
                    ? "No valid route"
                    : routeData.path.join(" → ")}
                </p>
              </div>
            ) : (
              <div className="result empty-result">
                <p className="hint">
                  Your shortest route result will appear here after you run the
                  optimizer.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
