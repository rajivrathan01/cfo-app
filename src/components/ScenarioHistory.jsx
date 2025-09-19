import React, { useState } from "react";
import "./Panel.css";

function ScenarioHistory({ results }) {
  const [history, setHistory] = useState([]);
  const saveScenario = () => setHistory((prev) => [...prev, { ...results, date: new Date().toLocaleString() }]);

  return (
    <div className="panel">
      <h2>📜 Scenario History</h2>
      <button onClick={saveScenario}>Save Scenario</button>
      <ul className="history">
        {history.map((h, idx) => (
          <li key={idx}>{h.date} → Revenue: ₹{h.revenue}, Profit: ₹{h.profit}</li>
        ))}
      </ul>
    </div>
  );
}

export default ScenarioHistory;
