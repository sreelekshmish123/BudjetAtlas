import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Authorization from './components/Authorization';
import Protected from './components/Protected';
import Dashboard from './components/Dashboard';
import TransactionOverview from './components/TransactionOverview';
import Transaction from './components/Transaction';


function App() {
  
     const [token, setToken] = useState(null);


     
const handleIncomeAdded = (newIncome) => {
console.log("Income added:", newIncome);
  
 };


  return (
    <>
        
         <Router>
      
      <Routes>
         <Route
          path="/"
          element={!token ? <Authorization setToken={setToken} /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/dashboard"
          element={token ? <Dashboard setToken={setToken} /> : <Navigate to="/" />}
        />
        <Route
          path="/protected"
          element={token ? <Protected token={token} /> : <Navigate to="/" />}

        />


  <Route
    path="/transaction-overview"
    element={token ? <TransactionOverview setToken={setToken} /> : <Navigate to="/" />}   
  />

  <Route
  path="/transaction"
  element={token ? <Transaction onIncomeAdded={handleIncomeAdded} setToken={setToken} /> : <Navigate to="/" />}
/>


      </Routes>
    </Router> 
    </>
  )
}

export default App



