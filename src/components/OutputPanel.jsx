import React from "react";
import "./Panel.css";

function OutputPanel({ results }) {
  const items = [
    { label: "Revenue", value: `₹${results.revenue}` },
    { label: "Expenses", value: `₹${results.expenses}` },
    { label: "Profit", value: `₹${results.profit}` },
    { label: "Profit Margin", value: `${results.profitMargin.toFixed(2)}%` },
    { label: "Burn Rate", value: `₹${results.burnRate}` },
    { label: "Runway", value: `${results.runway.toFixed(1)} months` },
  ];

  return (
    <div className="panel">
      <h2>📊 Forecast Results</h2>
      <div className="grid">
        {items.map((item, idx) => (
          <div key={idx} className="card">
            <p>{item.label}</p>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OutputPanel;
