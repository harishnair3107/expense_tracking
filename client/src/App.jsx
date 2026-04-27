import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CurrencyProvider } from './context/CurrencyContext';
import AppRoutes from './routes/AppRoutes.jsx';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Styles
import './styles/index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider>
    <CurrencyProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar 
            isAuthenticated={isAuthenticated} 
            onLogout={handleLogout} 
          />
          <main className="main-content">
            <AppRoutes 
              isAuthenticated={isAuthenticated} 
              onLogin={handleLogin} 
              onRegister={handleLogin} 
            />
          </main>
          <Footer />
        </div>
      </Router>
    </CurrencyProvider>
    </ThemeProvider>
  );
}

export default App;
