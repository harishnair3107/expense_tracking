import React, { useState } from 'react';
import { X, TrendingUp, TrendingDown, Calendar, Trash2, Filter } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';

const HistoryModal = ({ isOpen, onClose, transactions, onDelete }) => {
  const { currentCurrency, displayAmount } = useCurrency();
  const sym = currentCurrency?.symbol || '$';
  const [filter, setFilter] = useState('all'); // 'all' | 'credit' | 'expense'

  if (!isOpen) return null;

  const filtered = transactions.filter((tx) => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  const totalCredit = transactions
    .filter((t) => t.type === 'credit')
    .reduce((sum, t) => sum + displayAmount(t.amount), 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + displayAmount(t.amount), 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content glass history-modal fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2>Transaction History</h2>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
              {transactions.length} total transactions
            </p>
          </div>
          <button onClick={onClose} className="close-btn">
            <X size={22} />
          </button>
        </div>

        {/* Summary Row */}
        <div className="history-summary-row">
          <div className="history-summary-chip income">
            <TrendingUp size={16} />
            <span>Credit: <strong>{sym}{totalCredit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></span>
          </div>
          <div className="history-summary-chip expense">
            <TrendingDown size={16} />
            <span>Expense: <strong>{sym}{totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></span>
          </div>
          <div className="history-summary-chip balance">
            <span>Balance: <strong>{sym}{(totalCredit - totalExpense).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="history-filter-tabs">
          {['all', 'credit', 'expense'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''} ${f}`}
              onClick={() => setFilter(f)}
            >
              <Filter size={13} />
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Transaction List */}
        <div className="history-list">
          {filtered.length === 0 ? (
            <div className="history-empty">
              <p className="text-muted">No transactions found.</p>
            </div>
          ) : (
            filtered.map((tx) => (
              <div key={tx._id || tx.id} className="history-item">
                <div className="tx-info">
                  <div className={`tx-icon ${tx.type}`}>
                    {tx.type === 'credit'
                      ? <TrendingUp size={16} />
                      : <TrendingDown size={16} />}
                  </div>
                  <div>
                    <p className="tx-category" style={{ textTransform: 'capitalize' }}>
                      {tx.category}
                    </p>
                    {tx.note && (
                      <p className="text-muted" style={{ fontSize: '0.75rem' }}>{tx.note}</p>
                    )}
                    <p className="tx-date text-muted">
                      <Calendar size={11} /> {tx.date}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <p className={`tx-amount ${tx.type}`}>
                    {tx.type === 'credit' ? '+' : '-'}{sym}{displayAmount(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  {onDelete && (
                    <button
                      className="delete-tx-btn"
                      onClick={() => onDelete(tx._id || tx.id)}
                      title="Delete transaction"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;
