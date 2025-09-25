import React from 'react';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage'; // This will be used later
import './App.css';

const App = () => {
  // TODO: Update this to check for user authentication state from your friend's login/signup
  // When authentication is implemented, you will conditionally render `HomePage`
  // when a user is logged in. For now, this is hardcoded to false.
  const userIsAuthenticated = false; 

  return (
    <div className="app">
      {userIsAuthenticated ? <HomePage /> : <LandingPage />}
    </div>
  );
};

export default App;
