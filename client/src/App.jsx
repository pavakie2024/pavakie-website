import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Landing from "./landing/Landing.jsx";
import Products from "./landing/Products.jsx";
import Legal from "./landing/Legal.jsx";
import { LEGAL_PAGES } from "./landing/legal.js";
import { api } from "./lib/api.js";

// Dev helper page: checks the API + database are reachable.
function Status() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api("/api/health").then(setHealth).catch((e) => setError(e.message));
  }, []);

  return (
    <main className="container">
      <h1>System status</h1>
      <div className="card">
        {error && <p className="err">API unreachable: {error}</p>}
        {!error && !health && <p>Checking…</p>}
        {health && <pre>{JSON.stringify(health, null, 2)}</pre>}
      </div>
      <Link to="/">← Home</Link>
    </main>
  );
}

function NotFound() {
  return (
    <main className="container">
      <h1>404</h1>
      <Link to="/">Go home</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/products" element={<Products />} />
      {Object.keys(LEGAL_PAGES).map((slug) => (
        <Route key={slug} path={`/${slug}`} element={<Legal key={slug} slug={slug} />} />
      ))}
      <Route path="/status" element={<Status />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
