import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useCurrency } from '../context/CurrencyContext';
import { Sun, Moon, Wallet, User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ isAuthenticated = false, onLogout }) => {
  const { theme, toggleTheme } = useTheme();
  const { currency, changeCurrency, currencies } = useCurrency();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <Wallet size={24} />
          </div>
          <span>Expenso</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links-container ${isMenuOpen ? 'open' : ''}`}>
          <div className="nav-links">
            {!isAuthenticated && (
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Features
              </NavLink>
            )}

            {isAuthenticated ? (
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <LayoutDashboard size={18} /> Dashboard
              </NavLink>
            ) : null}
          </div>

          <div className="nav-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              <span className="mobile-only-text">Toggle Theme</span>
            </button>

            {isAuthenticated && (
              <select
                className="currency-select"
                value={currency}
                onChange={(e) => changeCurrency(e.target.value)}
                title="Select Currency"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
            )}

            {isAuthenticated ? (
              <div className="user-profile-links">
                <Link to="/profile" className="profile-btn" onClick={closeMenu}>
                  <User size={20} />
                  <span className="mobile-only-text">Profile</span>
                </Link>
                <button className="logout-btn" onClick={() => { onLogout(); closeMenu(); }} title="Logout">
                  <LogOut size={20} />
                  <span className="mobile-only-text">Logout</span>
                </button>
              </div>
            ) : (
              <div className="auth-btns">
                <Link to="/login" className="nav-auth-link" onClick={closeMenu}>Login</Link>
                <Link to="/register" className="nav-register-btn" onClick={closeMenu}>Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
