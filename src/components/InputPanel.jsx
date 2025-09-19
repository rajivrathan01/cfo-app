import React from "react";
import "./Panel.css";

function InputPanel({ inputs, setInputs }) {
  const updateInput = (key, value) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="panel">
      <h2>⚙️ Adjust Inputs</h2>
      <div className="grid">
        <label>
          Employees: {inputs.employees}
          <input type="range" min="1" max="20" value={inputs.employees}
            onChange={(e) => updateInput("employees", parseInt(e.target.value))} />
        </label>

        <label>
          Marketing: ₹{inputs.marketing}
          <input type="range" min="0" max="50000" step="1000" value={inputs.marketing}
            onChange={(e) => updateInput("marketing", parseInt(e.target.value))} />
        </label>

        <label>
          Base Expenses: ₹{inputs.baseExpenses}
          <input type="range" min="10000" max="200000" step="5000" value={inputs.baseExpenses}
            onChange={(e) => updateInput("baseExpenses", parseInt(e.target.value))} />
        </label>

        <label>
          Initial Price: ₹
          <input type="number" value={inputs.initialPrice}
            onChange={(e) => updateInput("initialPrice", parseInt(e.target.value))} />
        </label>

        <label>
          Price Change: {inputs.priceChange}%
          <input type="range" min="-50" max="50" value={inputs.priceChange}
            onChange={(e) => updateInput("priceChange", parseInt(e.target.value))} />
        </label>

        <label>
          Quantity: {inputs.quantity}
          <input type="number" value={inputs.quantity}
            onChange={(e) => updateInput("quantity", parseInt(e.target.value))} />
        </label>
      </div>
    </div>
  );
}

export default InputPanel;
