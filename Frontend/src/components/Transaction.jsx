// components/Transaction.jsx
import React from 'react';
import AddIncome from './AddIncome';
import AddExpense from './AddExpense';
import styles from './transaction.module.css';
import Navbar from './Navbar';

const Transaction = ({ onIncomeAdded , setToken }) => {
  return (

    <div>
        <Navbar setToken={setToken} />

    <div className={styles.addTransaction}>
       <h1 className={styles.heading4}>Add New Transaction</h1>
 
    <div className={styles.formsContainer}>
    <div className={styles.formCard}>
      <AddIncome onSuccess={onIncomeAdded} /> {/* ✅ Pass the function here */}
      </div>

      <div className={styles.formCard}>
      <AddExpense />
    </div>
    </div>
    </div>
    </div>
  );
};

export default Transaction;

