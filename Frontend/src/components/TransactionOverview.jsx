// components/TransactionOverview.jsx
import React, { useEffect, useState } from "react";
import DebitCreditChart from "./Chart";
import styles from './overview.module.css'
import Navbar from "./Navbar";

const TransactionOverview = ({setToken}) => {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:4000/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (res.ok) {
          // Split transactions into incomes and expenses
          const incomeData = data.filter((t) => t.type === "credit");
          const expenseData = data.filter((t) => t.type === "debit");

          // Match Chart.jsx structure
          setIncomes(incomeData.map((t) => ({ source: t.category, amount: t.amount })));
          setExpenses(expenseData.map((t) => ({ category: t.category, amount: t.amount })));
        } else {
          console.error(data.error || "Failed to fetch transactions");
        }
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    };

    fetchTransactions();
  }, []);

  return (


    <div>
      <Navbar setToken={setToken} />

    <div className={styles.overview}>
        <h1 className={styles.heading1}>TRANSACTION OVERVIEW</h1>
    <div className={styles.overviewPage}>
      <h2 className={styles.heading2}>BAR CHART</h2>
     
      <DebitCreditChart incomes={incomes} expenses={expenses} />
    </div>
     </div>
      </div>
  );
};

export default TransactionOverview;








