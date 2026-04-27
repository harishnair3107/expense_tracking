import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import axios from 'axios';
import '../styles/Auth.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    setError('');
    try{  
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/auth/login`, {email, password});
      
      if(response.data.token) {
        localStorage.setItem('token', response.data.token);
        if (onLogin) onLogin();
        navigate('/dashboard');
      }
    }catch(err){
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="auth-container fade-in">
      <div className="auth-card glass">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p className="text-muted">Enter your details to access your account</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <Input 
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={Mail}
            required
          />
          <Input 
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={Lock}
            required
          />
          
          <div className="auth-options">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>

          {error && <p className="text-danger" style={{marginBottom: '1rem', textAlign: 'center'}}>{error}</p>}

          <Button type="submit" className="w-full" size="lg">

            <LogIn size={20} />
            Sign In
          </Button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/register">Create one</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
