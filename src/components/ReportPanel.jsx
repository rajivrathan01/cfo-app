import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./Panel.css";

function ReportPanel({ results }) {
  const exportPDF = () => {
    const input = document.getElementById("report-section");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("CFO_Report.pdf");
    });
  };

  return (
    <div className="panel">
      <h2>📑 Report</h2>
      <button onClick={exportPDF}>Export Report</button>
      <div id="report-section" className="report">
        <p>Revenue: ₹{results.revenue}</p>
        <p>Expenses: ₹{results.expenses}</p>
        <p>Profit: ₹{results.profit}</p>
        <p>Profit Margin: {results.profitMargin.toFixed(2)}%</p>
        <p>Burn Rate: ₹{results.burnRate}</p>
        <p>Runway: {results.runway.toFixed(1)} months</p>
      </div>
    </div>
  );
}

export default ReportPanel;
