import React, { useState } from "react";
import InputPanel from "./components/InputPanel";
import ChartsPanel from "./components/ChartsPanel";
import ReportPanel from "./components/ReportPanel";
import ScenarioHistory from "./components/ScenarioHistory";
import { calculateFinancials } from "./utils/calculations";
import "./App.css";

function App() {
  const [inputs, setInputs] = useState({
    employees: 2,
    marketing: 10000,
    baseExpenses: 90000,
    salaryPerEmployee: 30000,
    initialPrice: 500,
    priceChange: 0,
    quantity: 200,
    cash: 1000000,
  });

  const results = calculateFinancials(inputs);

  const forecastValues = [
    { label: "Revenue", value: results.revenue },
    { label: "Expenses", value: results.expenses },
    { label: "Profit", value: results.profit },
    { label: "Profit Margin", value: results.profitMargin + "%" },
    { label: "Burn Rate", value: results.burnRate },
    { label: "Runway", value: results.runway + " months" },
  ];

  return (
    <div className="container">
      <h1> CFO Helper Dashboard</h1>

      {/* Input Panel */}
      <InputPanel inputs={inputs} setInputs={setInputs} />

      {/* Forecast Panel */}
      <div className="panel forecast-panel">
        <h2>Forecast Results</h2>

        {/* Forecast Cards */}
        <div className="forecast-cards">
          {forecastValues.map((item, idx) => (
            <div key={idx} className="forecast-card">
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

        {/* Charts side by side */}
        <div className="charts-container">
          <div className="chart-wrapper">
            <ChartsPanel results={results} type="bar" />
          </div>
          <div className="chart-wrapper">
            <ChartsPanel results={results} type="pie" />
          </div>
        </div>
      </div>

      {/* Report + History Row */}
      <div className="row">
        <div className="panel report-panel">
          <ReportPanel results={results} />
        </div>
        <div className="panel history-panel">
          <ScenarioHistory results={results} />
        </div>
      </div>
    </div>
  );
}

export default App;
