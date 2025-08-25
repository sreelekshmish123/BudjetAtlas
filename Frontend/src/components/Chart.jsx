// components/Chart.jsx
import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const DebitCreditChart = ({ incomes = [], expenses = [] }) => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext("2d");

    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    const incomeLabels = incomes.map((i) => i.source);
    const expenseLabels = expenses.map((e) => e.category);
    const allLabels = [...new Set([...incomeLabels, ...expenseLabels])];

    const incomeData = allLabels.map((label) => {
      const inc = incomes.find((i) => i.source === label);
      return inc ? inc.amount : 0;
    });

    const expenseData = allLabels.map((label) => {
      const exp = expenses.find((e) => e.category === label);
      return exp ? exp.amount : 0;
    });

    chartInstanceRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: allLabels,
        datasets: [
          {
            label: "Income",
            data: incomeData,
            backgroundColor: "rgba(34,197,94,0.5)",
            borderColor: "rgba(34,197,94,1)",
            borderWidth: 1,
          },
          {
            label: "Expenses",
            data: expenseData,
            backgroundColor: "rgba(239,68,68,0.5)",
            borderColor: "rgba(239,68,68,1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "top" },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) chartInstanceRef.current.destroy();
    };
  }, [incomes, expenses]);

  return <canvas ref={chartRef} style={{ width: "100%", height: "400px" }} />;
};

export default DebitCreditChart;
