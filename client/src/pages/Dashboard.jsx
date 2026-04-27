import React, { useState, useEffect, useCallback } from 'react';
import { Plus, TrendingUp, TrendingDown, DollarSign, Calendar, History } from 'lucide-react';
import SummaryCard from '../components/dashboard/SummaryCard';
import { ExpenseBarChart, CategoryPieChart } from '../components/dashboard/Charts';
import InsightBanner from '../components/dashboard/InsightBanner';
import TransactionModal from '../components/dashboard/TransactionModal';
import HistoryModal from '../components/dashboard/HistoryModal';
import CurrencyConverter from '../components/dashboard/CurrencyConverter';
import { useCurrency } from '../context/CurrencyContext';
import Button from '../components/Button';
import axios from 'axios';
import '../styles/Dashboard.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Dashboard = () => {
  const { currentCurrency, displayAmount } = useCurrency();
  const sym = currentCurrency?.symbol || '$';
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  });

  // Fetch all transactions from DB
  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/transactions`, authHeaders());
      setTransactions(res.data);
    } catch (err) {
      console.error('Failed to fetch transactions', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Called when TransactionModal saves a new transaction
  const handleAdd = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  // Delete a transaction
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/api/transactions/${id}`, authHeaders());
      setTransactions((prev) => prev.filter((t) => (t._id || t.id) !== id));
    } catch (err) {
      console.error('Failed to delete transaction', err);
    }
  };

  // Computed summary values
  const totalCredit = transactions
    .filter((t) => t.type === 'credit')
    .reduce((sum, t) => sum + displayAmount(t.amount), 0);
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + displayAmount(t.amount), 0);
  const balance = totalCredit - totalExpense;

  // Only show last 5 for Recent Transactions panel
  const recentTx = transactions.slice(0, 5);

  const insightMsg =
    totalExpense > totalCredit
      ? `⚠️ Your expenses (${sym}${totalExpense.toLocaleString()}) exceed your credits. Consider reviewing your spending.`
      : `✅ Great job! You're ${((totalCredit - totalExpense) / (totalCredit || 1) * 100).toFixed(0)}% ahead — keep it up!`;

  return (
    <div className="dashboard-container fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Financial Overview</h1>
          <p className="text-muted">Welcome back! Here's what's happening with your money.</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)} size="lg">
          <Plus size={20} /> Add Transaction
        </Button>
      </header>

      <InsightBanner message={insightMsg} />

      <section className="summary-grid">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          type="balance"
          percentage={0}
          icon={DollarSign}
        />
        <SummaryCard
          title="Total Credits"
          amount={totalCredit}
          type="income"
          percentage={0}
          icon={TrendingUp}
        />
        <SummaryCard
          title="Total Expenses"
          amount={totalExpense}
          type="expense"
          percentage={0}
          icon={TrendingDown}
        />
      </section>

      <div className="dashboard-main-grid">
        <div className="charts-section">
          <ExpenseBarChart />
          <CategoryPieChart />
          <CurrencyConverter />
        </div>

        <section className="card transactions-section">
          <div className="section-header">
            <h3>Recent Transactions</h3>
            <span className="text-muted" style={{ fontSize: '0.8rem' }}>
              Last {recentTx.length} of {transactions.length}
            </span>
          </div>

          <div className="transaction-list">
            {loading ? (
              <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                Loading...
              </p>
            ) : recentTx.length === 0 ? (
              <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                No transactions yet. Add your first one!
              </p>
            ) : (
              recentTx.map((tx) => (
                <div key={tx._id || tx.id} className="transaction-item">
                  <div className="tx-info">
                    <div className={`tx-icon ${tx.type === 'credit' ? 'income' : 'expense'}`}>
                      {tx.type === 'credit'
                        ? <TrendingUp size={18} />
                        : <TrendingDown size={18} />}
                    </div>
                    <div>
                      <p className="tx-category" style={{ textTransform: 'capitalize' }}>
                        {tx.category}
                      </p>
                      <p className="tx-date text-muted">
                        <Calendar size={12} /> {tx.date}
                      </p>
                    </div>
                  </div>
                  <p className={`tx-amount ${tx.type === 'credit' ? 'income' : 'expense'}`}>
                    {tx.type === 'credit' ? '+' : '-'}{sym}{displayAmount(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              ))
            )}
          </div>

          <button className="view-all" onClick={() => setIsHistoryOpen(true)}>
            <History size={16} style={{ marginRight: '0.4rem' }} />
            View All History
          </button>
        </section>
      </div>

      {/* Add Transaction Modal */}
      <TransactionModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAdd}
      />

      {/* History Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        transactions={transactions}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Dashboard;
