import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28CFF", "#FF6B6B"];

function ChartsPanel({ results, type }) {
  // Data for bar chart
  const barData = [
    { name: "Revenue", value: results.revenue },
    { name: "Expenses", value: results.expenses },
    { name: "Profit", value: results.profit },
  ];

  // Data for pie chart
  const pieData = [
    { name: "Revenue", value: results.revenue },
    { name: "Expenses", value: results.expenses },
    { name: "Profit", value: results.profit },
  ];

  if (type === "bar") {
    return (
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#007BFF" />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === "pie") {
    return (
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#00C49F" label>
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  return null;
}

export default ChartsPanel;
