import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import axios from 'axios';
import '../styles/Auth.css';

const Register = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error,setError] = useState('');
  const[passwordError,setPasswordError] = useState('');
  const[Response,setResponse] = useState('');
  const validatePassword = (value) => {
  if (value.length < 8) return "Min 8 characters";
  if (!/[A-Z]/.test(value)) return "1 uppercase required";
  if (!/[a-z]/.test(value)) return "1 lowercase required";
  if (!/[0-9]/.test(value)) return "1 number required";
  if (!/[!@#$%^&*]/.test(value)) return "1 special character required";
  return "";
};

 const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({ ...formData, [name]: value });

  if (name === "password") {
    setPasswordError(validatePassword(value));
  }
};

  const handleSubmit = async(e) => {
    e.preventDefault();
    setError('');
    setResponse('');
    
    const passErr = validatePassword(formData.password);
    if (passErr) {
      setPasswordError(passErr);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try{
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/auth/register`, formData);
      setResponse(response.data.message || 'Registration successful!');
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
    }catch(err){
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="auth-container fade-in">
      <div className="auth-card glass">
        <div className="auth-header">
          <h1>Join Expenso</h1>
          <p className="text-muted">Start tracking your financial journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <Input 
            label="Full Name"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            icon={User}
            required
          />
          <Input 
            label="Email Address"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            icon={Mail}
            required
          />
          <Input 
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            icon={Lock}
            required
          />
          <Input 
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
            icon={Lock}
            required
          />
          {passwordError && <p className="text-danger">{passwordError}</p>}
          <Button type="submit" className="w-full" size="lg">
            <UserPlus size={20} />
            Create Account
          </Button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
        {error && <p className="text-danger">{error}</p>}
        {Response && <p className="text-success">{Response}</p>}
      </div>
    </div>
  );
};

export default Register;
