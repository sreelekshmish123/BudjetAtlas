import React, { useEffect, useState } from 'react';

import styles from './dashboard.module.css';

import Navbar from './Navbar';

const Dashboard = ({ setToken }) => {
  


  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [transactions, setTransactions] = useState([]);

  // Fetch totals
  const fetchTotals = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:4000/transactions/summary', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setTotalIncome(data.totalIncome || 0);
        setTotalExpense(data.totalExpense || 0);
      } else {
        console.error(data.error || 'Failed to fetch summary');
      }
    } catch (err) {
      console.error('Error fetching summary:', err);
    }
  };

  // Fetch transaction history
  const fetchTransactions = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:4000/transactions', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setTransactions(sorted);
      } else {
        console.error(data.error || 'Failed to fetch transactions');
      }
    } catch (err) {
      console.error('Error fetching transactions:', err);
    }
  };

  useEffect(() => {
    fetchTotals();
    fetchTransactions();
  }, []);

 

  return (
    <div className={styles.dashboardContainer}>
      {/* Navbar */}

      <Navbar setToken={setToken} />


      {/* Dashboard Content */}
      <div className={styles.dashboardContent}>
        <h2 className={`${styles.dashboardHeading} ${styles.greeting}`}>Welcome , Here's Your financial snapshot</h2>

        {/* Summary Cards */}
        <div className={styles.summary}>
          <div className={`${styles.dashboardCard} ${styles.income}`}>Total Income: ₹{totalIncome}</div>
          <div className={`${styles.dashboardCard} ${styles.expense}`}>Total Expense: ₹{totalExpense}</div>
          <div className={`${styles.dashboardCard} ${styles.balance}`}>Balance: ₹{totalIncome - totalExpense}</div>
        </div>

        {/* Transaction History */}
        <div className={styles.transactionHistory}>
          <h3 className={styles.historyHeading}>TRANSACTION HISTORY</h3>
          {transactions.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            <ul className={styles.transactionList}>
              {transactions.map((t, index) => (
                <li key={index} className={styles.transactionItem}>
                  <span className={styles.date}>{new Date(t.date).toLocaleDateString()}</span>
                  <span className={styles.category}>{t.category}</span>
                  <span className={t.type === 'credit' ? styles.credit : styles.debit}>
                    ₹{t.amount}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
