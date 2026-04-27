import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import '../../styles/Dashboard.css';

const SummaryCard = ({ title, amount, type, percentage, icon: Icon }) => {
  const { currentCurrency } = useCurrency();
  const sym = currentCurrency?.symbol || '$';
  const isPositive = percentage > 0;
  
  return (
    <div className="card summary-card">
      <div className="summary-header">
        <div className={`summary-icon-box ${type}`}>
          <Icon size={22} />
        </div>
        <div className="summary-trend">
          {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          <span className={isPositive ? 'trend-up' : 'trend-down'}>
            {Math.abs(percentage)}%
          </span>
        </div>
      </div>
      <div className="summary-info">
        <p className="summary-title">{title}</p>
        <h2 className="summary-amount">{sym}{amount.toLocaleString()}</h2>
      </div>
    </div>
  );
};

export default SummaryCard;
