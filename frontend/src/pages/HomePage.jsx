import { useEffect, useState } from "react";
import { fetchHealth } from "../services/api";

function HomePage() {
  const [status, setStatus] = useState("Checking backend...");

  useEffect(() => {
    let active = true;
    fetchHealth()
      .then((data) => {
        if (active) {
          setStatus(`Backend connected: ${data.status}`);
        }
      })
      .catch(() => {
        if (active) {
          setStatus("Backend not reachable (start Django server on port 8000)");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card">
      <h1>Welcome to Student Seva</h1>
      <p>React + Django REST Framework + PostgreSQL starter structure is ready.</p>
      <span className="status-badge">{status}</span>
    </section>
  );
}

export default HomePage;
