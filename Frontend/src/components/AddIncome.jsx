
import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';  //newly add




const AddIncome = ({ onSuccess }) => {
  const [source, setSource] = useState('');
  const [amount, setAmount] = useState('');
    
 const navigate = useNavigate();   //newly add



  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:4000/transactions/income', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          category: source,
          amount: Number(amount)
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert('Income added successfully!');
        setSource('');
        setAmount('');
        // onSuccess(); //  Trigger dashboard refresh

        if (onSuccess) onSuccess();    //newly add from here
        navigate('/dashboard');
      // end new add

      } else {
        alert(data.error || 'Failed to add income');
      }
    } catch (err) {
      console.error('Error:', err);
      alert('Something went wrong');
    }
  };

  return (
    <div className="main-content">
      <h2>Add Income</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Category"
          value={source}
          onChange={(e) => setSource(e.target.value)}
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

export default AddIncome;