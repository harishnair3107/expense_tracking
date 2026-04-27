import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import Button from '../Button';
import Input from '../Input';
import axios from 'axios';
import { useCurrency } from '../../context/CurrencyContext';
import '../../styles/Dashboard.css';

const TransactionModal = ({ isOpen, onClose, onAdd }) => {
  const { currentCurrency, storeAmount } = useCurrency();
  const sym = currentCurrency?.symbol || '$';
  const [formData, setFormData] = useState({
    type: 'expense',
    category: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    note: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${apiUrl}/api/transactions`,
        { ...formData, amount: storeAmount(parseFloat(formData.amount)) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onAdd(response.data);
      setFormData({
        type: 'expense',
        category: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        note: ''
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass fade-in">
        <div className="modal-header">
          <h2>Add New Transaction</h2>
          <button onClick={onClose} className="close-btn"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="type-toggle">
            <button
              type="button"
              className={`toggle-btn ${formData.type === 'credit' ? 'active income' : ''}`}
              onClick={() => setFormData({ ...formData, type: 'credit' })}
            >
              <Plus size={16} /> Credit
            </button>
            <button
              type="button"
              className={`toggle-btn ${formData.type === 'expense' ? 'active expense' : ''}`}
              onClick={() => setFormData({ ...formData, type: 'expense' })}
            >
              <Minus size={16} /> Expense
            </button>
          </div>

          <Input
            label={`Amount (${sym})`}
            type="number"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />

          <div className="input-group">
            <label className="input-label">Category</label>
            <select
              className="input-wrapper input-field"
              style={{ width: '100%', padding: '0.75rem' }}
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              <option value="food">Food &amp; Drinks</option>
              <option value="rent">Rent</option>
              <option value="shopping">Shopping</option>
              <option value="salary">Salary</option>
              <option value="freelance">Freelance</option>
              <option value="transport">Transport</option>
              <option value="utilities">Utilities</option>
              <option value="other">Other</option>
            </select>
          </div>

          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />

          <div className="input-group">
            <label className="input-label">Note (optional)</label>
            <input
              className="input-wrapper input-field"
              style={{ width: '100%', padding: '0.75rem', boxSizing: 'border-box' }}
              placeholder="Add a short note..."
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
            />
          </div>

          {error && (
            <p className="text-danger" style={{ marginBottom: '1rem', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Saving...' : 'Save Transaction'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
