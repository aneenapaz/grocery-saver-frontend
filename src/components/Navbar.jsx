// src/components/Navbar.jsx
import React from 'react';
import './Navbar.css';

const Navbar = ({ links, onLoginClick, onSignupClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">SaverCart</div>
      <ul className="navbar-links">
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.path}>{link.name}</a>
          </li>
        ))}
      </ul>
      <div className="navbar-auth-buttons">
        {/*
          TODO: Add logic here to conditionally render these buttons based on
          the `onLoginClick` and `onSignupClick` props.
          This makes the component more flexible.
        */}
        <button onClick={onLoginClick} className="btn nav-btn">Login</button>
        <button onClick={onSignupClick} className="btn nav-btn">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;