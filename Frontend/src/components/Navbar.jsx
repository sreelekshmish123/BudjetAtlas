// components/Navbar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./dashboard.module.css"; // reuse same styles

const Navbar = ({ setToken }) => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    setToken(null);
    localStorage.removeItem("token"); // ✅ clear token
    navigate("/");
  };

  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>BudgetAtlas</h2>
      <ul className={styles.navLinks}>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/transaction">Add Transaction</NavLink></li>
        <li><NavLink to="/transaction-overview">Transaction Overview</NavLink></li>
        <li><NavLink to="/" onClick={handleLogout}>Logout</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navbar;
