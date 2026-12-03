import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { solve } from "../solution.js";
import "./styles.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const runSolution = () => {
    try {
      setError("");
      setOutput(String(solve(input)));
    } catch (err) {
      setOutput("");
      setError(err.message);
    }
  };

  return (
    <main className="page-shell">
      <section className="aoc-card" aria-labelledby="page-title">
        <header className="card-header">
          <div>
            <p className="eyebrow">Advent of Code · 2026</p>
            <h1 id="page-title">Day 2 <span>Fulminating Farmland</span></h1>
          </div>
          <div className="year-badge" aria-label="Day 2">02</div>
        </header>

        <div className="content-grid">
          <section className="panel input-panel">
            <div className="panel-heading">
              <label htmlFor="puzzle-input">Puzzle input</label>
              <span className="character-count">{input.length} chars</span>
            </div>
            <textarea
              id="puzzle-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Enter your waypoints, for example: obbvb"
              spellCheck="false"
            />
            <button className="solve-button" type="button" onClick={runSolution}>
              <span>Calculate distance</span>
              <span aria-hidden="true">→</span>
            </button>
          </section>

          <section className="panel output-panel" aria-live="polite">
            <div className="panel-heading">
              <span>Answer</span>
              {output && <span className="status-dot">Solved</span>}
            </div>
            <div className={`answer-box ${error ? "has-error" : ""}`}>
              {error ? error : output || "—"}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
