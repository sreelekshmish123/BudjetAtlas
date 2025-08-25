import React, { useState } from 'react';
import axios from 'axios';
import styles from './auth.module.css';

import { useNavigate } from 'react-router-dom';

const Authorization = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const navigate = useNavigate();

  const handleSubmit = async () => {
    const endpoint = isLogin ? 'login' : 'register';
    try {
      const payload = isLogin
        ? { username, password }
        : { username, password, name, email };

      const res = await axios.post(`http://localhost:4000/auth/${endpoint}`, payload);

      if (isLogin) {
        // login success
        if (res.data.token) setToken(res.data.token);
          localStorage.setItem("token", res.data.token);  //newly added

        alert(res.data.message || 'Login Successful');

        navigate('/dashboard');

      } else {
        // register success → switch to login
        alert(res.data.message || 'Registration Successful! Please login.');
        setIsLogin(true);
        setUsername('');
        setPassword('');
        setName('');
        setEmail('');
      }
    } 
  
   catch (err) {
  const errorMsg = err.response?.data?.error || 'Error';
  if (isLogin && errorMsg.toLowerCase().includes('not found')) {
    alert('User does not exist. Please register first.');
  } else {
    alert(errorMsg);
  }
}

  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authWrapper}>
        {isLogin && <h1 className={styles.title}>BUDGET ATLAS</h1>}
      <div className={styles.authBox}>
       
        <h2 className={styles.heading}>{isLogin ? 'Login' : 'Register'}</h2>

        {/* Username */}
        <input
          className={styles.input}
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <br />

        {/* Show extra fields only for Register */}
        {!isLogin && (
          <>
            <input
              className={styles.input}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
            />
            <br />
            <input
               className={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
            <br />
          </>
        )}

        {/* Password */}
        <input
           className={styles.input}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <br />

        <button className={styles.button} onClick={handleSubmit}>{isLogin ? 'Login' : 'Register'}</button>
        <br />
        <button className={styles.switchButton} onClick={() => setIsLogin(!isLogin)}>
          Switch to {isLogin ? 'Register' : 'Login'}
        </button>
      </div>
    </div>
    </div>
  );
};

export default Authorization;
