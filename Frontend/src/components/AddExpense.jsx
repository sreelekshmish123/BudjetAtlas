
import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';   //newly add

const AddExpense = ({ onSuccess }) => {
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');


   const navigate = useNavigate();   //newly added



  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:4000/transactions/expense', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  },
  body: JSON.stringify({
    category,
    amount: Number(amount)
  })
});


      const data = await res.json();

      if (res.ok) {
        alert('Expense added successfully!');
        setCategory('');
        setAmount('');
        if (onSuccess) onSuccess(); // ✅ trigger dashboard refresh
        navigate('/dashboard');

      } else {
        alert(data.error || 'Failed to add expense');
      }
    } catch (err) {
      console.error('Error:', err);
      alert('Something went wrong');
    }
  };

  return (
    <div className="main-content">
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddExpense;