import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Wallet, Plus, 
  Trash2, Calendar, Tag, AlertTriangle, Sparkles, Filter, X,
  Search, FileDown, Target, HeartPulse, Home, Utensils, Car, 
  ShoppingBag, Receipt, BookOpen, Briefcase, Laptop, HelpCircle 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import api from '../services/api';

// Mapped visual colors for Pie chart segments
const COLORS = [
  '#8B5CF6', // Food - Purple
  '#3B82F6', // Rent - Blue
  '#10B981', // Travel - Emerald
  '#F59E0B', // Shopping - Amber
  '#EF4444', // Bills - Ruby
  '#EC4899', // Education - Pink
  '#14B8A6', // Salary - Teal
  '#6366F1', // Freelance - Indigo
  '#6B7280', // Other - Gray
];

// Mapped category icons for logs
const CATEGORY_ICONS = {
  Food: Utensils,
  Rent: Home,
  Travel: Car,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Education: BookOpen,
  Salary: Briefcase,
  Freelance: Laptop,
  Other: HelpCircle,
};

export default function Dashboard({ user, refreshTrigger, onRefresh }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Custom Savings Goal parameters (Stored in LocalStorage to persist)
  const [savingsGoal, setSavingsGoal] = useState(() => {
    return Number(localStorage.getItem('savingsGoal')) || 50000;
  });
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState(savingsGoal.toString());

  // Modal controllers
  const [transactionModalOpen, setTransactionModalOpen] = useState(false);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  
  // Form hooks
  const [txType, setTxType] = useState('expense');
  const [txAmount, setTxAmount] = useState('');
  const [txCategory, setTxCategory] = useState('Food');
  const [txDate, setTxDate] = useState(new Date().toISOString().slice(0, 10));
  const [txDescription, setTxDescription] = useState('');
  
  const [bgCategory, setBgCategory] = useState('Food');
  const [bgLimit, setBgLimit] = useState('');

  // Filtering & Search hooks
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/dashboard/summary');
      setData(res);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch dashboard summary.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [refreshTrigger]);

  const handleGoalSave = (e) => {
    e.preventDefault();
    const val = Number(tempGoal);
    if (!isNaN(val) && val > 0) {
      setSavingsGoal(val);
      localStorage.setItem('savingsGoal', val.toString());
      setIsEditingGoal(false);
    } else {
      alert('Please enter a valid target goal.');
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!txAmount || isNaN(txAmount) || Number(txAmount) <= 0) {
      return alert('Please enter a valid amount.');
    }
    try {
      await api.post('/transactions', {
        type: txType,
        amount: Number(txAmount),
        category: txCategory,
        date: txDate,
        description: txDescription
      });
      setTransactionModalOpen(false);
      setTxAmount('');
      setTxDescription('');
      setTxDate(new Date().toISOString().slice(0, 10));
      onRefresh();
    } catch (err) {
      alert('Failed to record transaction: ' + err.message);
    }
  };

  const handleSetBudget = async (e) => {
    e.preventDefault();
    if (!bgLimit || isNaN(bgLimit) || Number(bgLimit) <= 0) {
      return alert('Please enter a valid limit.');
    }
    try {
      await api.post('/budgets', {
        category: bgCategory,
        limit: Number(bgLimit)
      });
      setBudgetModalOpen(false);
      setBgLimit('');
      onRefresh();
    } catch (err) {
      alert('Failed to record budget limit: ' + err.message);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      onRefresh();
    } catch (err) {
      alert('Failed to remove transaction: ' + err.message);
    }
  };

  // CSV Exporter logic
  const handleExportCSV = () => {
    if (!data || !data.recentTransactions.length) {
      return alert('No transactions to export.');
    }
    const headers = ['Type', 'Amount (INR)', 'Category', 'Date', 'Description'];
    const rows = data.recentTransactions.map(tx => [
      tx.type.toUpperCase(),
      tx.amount,
      tx.category,
      new Date(tx.date).toLocaleDateString(),
      tx.description || ''
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "AuraFinance_Transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading && !data) {
    return (
      <div class="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <div class="h-12 w-12 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
        <p class="text-sm font-medium text-gray-400">Loading your Indian Rupee workspace...</p>
      </div>
    );
  }

  const { summary, categoryDistribution, monthlyTrend, budgetStatus, recentTransactions } = data || {
    summary: { totalIncome: 0, totalExpense: 0, netSavings: 0 },
    categoryDistribution: [],
    monthlyTrend: [],
    budgetStatus: [],
    recentTransactions: []
  };

  // Daily burn calculations
  const currentDay = new Date().getDate();
  const dailyBurnRate = Math.round(summary.totalExpense / currentDay);

  // Health Score calculations
  const savingsRate = summary.totalIncome > 0 
    ? Math.round((summary.netSavings / summary.totalIncome) * 100)
    : 0;

  let healthLabel = 'Stable Portfolio';
  let healthColor = 'text-brand-indigo bg-indigo-500/10 border-indigo-500/20';
  let healthGlow = 'glow-indigo';
  let healthDesc = 'Savings margins are matching inflation rates.';

  if (savingsRate > 40) {
    healthLabel = 'Excellent Health';
    healthColor = 'text-brand-emerald bg-emerald-500/10 border-emerald-500/20';
    healthGlow = 'glow-emerald';
    healthDesc = 'Superior capital preservation rate. Highly secured.';
  } else if (savingsRate >= 15) {
    healthLabel = 'Good Health';
    healthColor = 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    healthGlow = 'glow-indigo';
    healthDesc = 'Optimal financial buffer. Solid savings habits.';
  } else if (savingsRate >= 0) {
    healthLabel = 'Tight Margins';
    healthColor = 'text-brand-amber bg-amber-500/10 border-amber-500/20';
    healthGlow = 'glow-indigo'; // fallback glow
    healthDesc = 'Savings buffers are minimal. Check shopping logs.';
  } else {
    healthLabel = 'Negative Bleed';
    healthColor = 'text-brand-ruby bg-ruby bg-red-500/10 border-red-500/20';
    healthGlow = 'glow-ruby';
    healthDesc = 'Critical alert: Spending exceeds income reserves!';
  }

  // Savings Goal calculations
  const goalProgress = Math.max(0, Math.min(100, Math.round((summary.netSavings / savingsGoal) * 100)));

  // Filtration logic
  const filteredTransactions = recentTransactions.filter(tx => {
    const matchesCategory = filterCategory === 'All' || tx.category === filterCategory;
    const matchesSearch = 
      (tx.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div class="mx-auto max-w-7xl px-4 py-8 space-y-8 animate-fade-in">
      
      {/* Greetings Block */}
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl border border-white/5 bg-[#121824]/30 p-6 md:p-8 backdrop-blur-xl">
        <div>
          <div class="flex items-center gap-2 text-violet-400 text-sm font-semibold tracking-wide">
            <Sparkles class="h-4 w-4 text-violet-400" />
            LIVE INDIAN RUPEES (₹) WORKSPACE
          </div>
          <h1 class="text-2xl md:text-3xl font-extrabold tracking-tight mt-1 text-white">
            Namaste, <span class="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">{user.name}</span>
          </h1>
          <p class="text-gray-400 text-sm mt-1.5 max-w-xl">
            Track budgets, set savings goals, export files, and secure your finance parameters instantly.
          </p>
        </div>
        <div class="flex items-center gap-3">
          <button
            onClick={() => setTransactionModalOpen(true)}
            class="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:from-violet-500 hover:to-indigo-500 shadow-lg active:scale-95 transition-all"
          >
            <Plus class="h-4 w-4" />
            Add Transaction
          </button>
          <button
            onClick={() => setBudgetModalOpen(true)}
            class="flex items-center gap-1.5 rounded-xl border border-gray-800 bg-[#121824]/60 px-4 py-2.5 text-sm font-bold text-gray-200 hover:bg-gray-800 hover:text-white transition-all active:scale-95"
          >
            <Plus class="h-4 w-4 text-violet-400" />
            Set Budget
          </button>
        </div>
      </div>

      {/* Dynamic Budget Warnings Section */}
      {budgetStatus.some(b => b.isOver) && (
        <div class="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5 backdrop-blur-md animate-pulse-glow">
          <div class="flex items-start gap-3">
            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <AlertTriangle class="h-5 w-5" />
            </div>
            <div>
              <h3 class="text-base font-extrabold text-white">Critical Budget Breach Alerts</h3>
              <p class="text-xs text-gray-400 mt-0.5">The following spending limits have been breached. Review expenditures immediately:</p>
              <div class="mt-3 flex flex-wrap gap-2">
                {budgetStatus.filter(b => b.isOver).map((b, idx) => (
                  <span key={idx} class="inline-flex items-center gap-1.5 rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-1 text-xs font-bold text-red-400">
                    {b.category}: Limit ₹{b.limit.toLocaleString()} (Spent: ₹{b.spent.toLocaleString()})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid STAT Cards */}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Income Card */}
        <div class="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div class="absolute -right-4 -bottom-4 h-24 w-24 bg-brand-emerald/5 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
          <div class="flex items-center justify-between">
            <span class="text-sm font-semibold text-gray-400">Monthly Income</span>
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-brand-emerald">
              <TrendingUp class="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <div class="mt-4">
            <span class="text-3xl font-extrabold text-white">
              ₹ {summary.totalIncome.toLocaleString()}
            </span>
          </div>
          <p class="text-xs text-emerald-400/70 mt-2 font-medium">Safe spending capital loaded</p>
        </div>

        {/* Expense Card */}
        <div class="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div class="absolute -right-4 -bottom-4 h-24 w-24 bg-brand-ruby/5 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
          <div class="flex items-center justify-between">
            <span class="text-sm font-semibold text-gray-400">Monthly Expenditures</span>
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-brand-ruby">
              <TrendingDown class="h-5 w-5 text-red-400" />
            </div>
          </div>
          <div class="mt-4">
            <span class="text-3xl font-extrabold text-white">
              ₹ {summary.totalExpense.toLocaleString()}
            </span>
          </div>
          <p class="text-xs text-red-400/70 mt-2 font-medium">Daily Burn Rate: ₹{dailyBurnRate.toLocaleString()}/day</p>
        </div>

        {/* Savings Card */}
        <div class="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div class="absolute -right-4 -bottom-4 h-24 w-24 bg-brand-indigo/5 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
          <div class="flex items-center justify-between">
            <span class="text-sm font-semibold text-gray-400">Net Monthly Savings</span>
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-brand-indigo">
              <Wallet class="h-5 w-5 text-violet-400" />
            </div>
          </div>
          <div class="mt-4">
            <span class={`text-3xl font-extrabold ${summary.netSavings >= 0 ? 'text-white' : 'text-red-400'}`}>
              ₹ {summary.netSavings.toLocaleString()}
            </span>
          </div>
          <p class={`text-xs mt-2 font-medium ${summary.netSavings >= 0 ? 'text-indigo-400/70' : 'text-red-400/70'}`}>
            {summary.netSavings >= 0 ? `Savings Rate: ${savingsRate}% of Income` : 'Alert: Spending exceeds income!'}
          </p>
        </div>
      </div>

      {/* Advanced Visual Modules Row: Health Score & Savings Goals */}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Visual module 1: Portfolio Health Gauge */}
        <div class={`glass-card rounded-3xl p-6 border ${healthGlow} transition-all`}>
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-white flex items-center gap-1.5">
                <HeartPulse class="h-5 w-5 text-violet-400" />
                Portfolio Health Score
              </h3>
              <p class="text-xs text-gray-400 mt-0.5">Calculated from dynamic monthly savings rates</p>
            </div>
            <span class={`rounded-xl border px-3.5 py-1 text-xs font-extrabold ${healthColor}`}>
              {healthLabel}
            </span>
          </div>

          <div class="mt-6 flex items-center gap-4">
            {/* Savings Rate metric gauge */}
            <div class="relative flex items-center justify-center h-20 w-20 rounded-full border border-white/5 bg-gray-900/40">
              <span class="text-xl font-black text-white">{savingsRate}%</span>
              <div class="absolute inset-0 rounded-full border-2 border-dashed border-violet-500/20 animate-spin" style={{ animationDuration: '30s' }}></div>
            </div>
            <div class="space-y-1">
              <h4 class="text-sm font-bold text-gray-200">Current Capital Buffer</h4>
              <p class="text-xs text-gray-400 leading-relaxed max-w-xs">{healthDesc}</p>
            </div>
          </div>
        </div>

        {/* Visual module 2: Savings Target Goal Tracker */}
        <div class="glass-card rounded-3xl p-6 border border-white/5">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-white flex items-center gap-1.5">
                <Target class="h-5 w-5 text-violet-400" />
                Savings Goal Target
              </h3>
              <p class="text-xs text-gray-400 mt-0.5">Set a milestone goal to achieve</p>
            </div>
            {isEditingGoal ? (
              <form onSubmit={handleGoalSave} class="flex items-center gap-1.5">
                <input
                  type="number"
                  value={tempGoal}
                  onChange={(e) => setTempGoal(e.target.value)}
                  class="glass-input text-xs font-bold rounded-lg px-2 py-1 w-24"
                  autoFocus
                />
                <button type="submit" class="text-xs font-bold text-emerald-400 hover:text-emerald-300">Save</button>
              </form>
            ) : (
              <button 
                onClick={() => {
                  setTempGoal(savingsGoal.toString());
                  setIsEditingGoal(true);
                }} 
                class="text-xs font-bold text-violet-400 hover:text-violet-300 underline underline-offset-4"
              >
                Modify Target
              </button>
            )}
          </div>

          <div class="mt-6 space-y-2">
            <div class="flex items-center justify-between text-xs font-semibold">
              <span class="text-gray-400">Progress: ₹ {Math.max(0, summary.netSavings).toLocaleString()} saved</span>
              <span class="text-brand-indigo font-bold">{goalProgress}% Completed</span>
            </div>
            {/* Neon Goal Progress Bar */}
            <div class="w-full h-3 rounded-full bg-gray-900 border border-white/5 overflow-hidden">
              <div 
                class="h-full rounded-full bg-gradient-to-r from-violet-600 to-emerald-500 progress-bar-glow transition-all duration-500" 
                style={{ 
                  width: `${goalProgress}%`, 
                  '--progress-color': '#10B981' 
                }}
              ></div>
            </div>
            <div class="flex items-center justify-between text-[10px] text-gray-500">
              <span>Goal Target: ₹ {savingsGoal.toLocaleString()}</span>
              <span>Remaining: ₹ {Math.max(0, savingsGoal - summary.netSavings).toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Visual Analytics Charts Grid */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend Area Chart (6 Months) */}
        <div class="glass-panel rounded-3xl p-6 lg:col-span-2">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-lg font-bold text-white">6-Month Spending Trend</h2>
              <p class="text-xs text-gray-400 mt-0.5">Historical overview of income vs expense margins</p>
            </div>
            <div class="flex gap-4 text-xs font-bold">
              <span class="flex items-center gap-1 text-emerald-400">
                <span class="h-2 w-2 rounded-full bg-emerald-400"></span> Income
              </span>
              <span class="flex items-center gap-1 text-violet-400">
                <span class="h-2 w-2 rounded-full bg-violet-400"></span> Expense
              </span>
            </div>
          </div>

          <div class="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#6B7280" style={{ fontSize: 11 }} />
                <YAxis stroke="#6B7280" style={{ fontSize: 11 }} />
                <Tooltip 
                  formatter={(value) => [`₹ ${Number(value).toLocaleString()}`]}
                  contentStyle={{ 
                    backgroundColor: 'rgba(22, 31, 48, 0.9)', 
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    color: '#FFF',
                    backdropFilter: 'blur(10px)',
                    fontSize: 12
                  }} 
                />
                <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#8B5CF6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Pie Distribution */}
        <div class="glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 class="text-lg font-bold text-white">Expense Distribution</h2>
            <p class="text-xs text-gray-400 mt-0.5">Category shares for current month</p>
          </div>

          <div class="h-60 w-full flex items-center justify-center">
            {categoryDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`₹ ${Number(value).toLocaleString()}`]}
                    contentStyle={{ 
                      backgroundColor: 'rgba(22, 31, 48, 0.9)', 
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '12px',
                      color: '#FFF',
                      fontSize: 12
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p class="text-xs font-semibold text-gray-500">No expense records logged this month</p>
            )}
          </div>

          {/* Pie Legends */}
          <div class="mt-2 flex flex-wrap gap-2.5 justify-center max-h-24 overflow-y-auto pr-1">
            {categoryDistribution.map((entry, index) => (
              <span key={index} class="inline-flex items-center gap-1.5 text-[10px] font-bold text-gray-300">
                <span class="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                {entry.category}: ₹ {entry.value.toLocaleString()}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Budgets & Recent Transactions split grid */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Budget Limits Tracker */}
        <div class="glass-panel rounded-3xl p-6 lg:col-span-1 space-y-5">
          <div>
            <h2 class="text-lg font-bold text-white">Active Budget Tracker</h2>
            <p class="text-xs text-gray-400 mt-0.5">Real-time expenditure thresholds</p>
          </div>

          <div class="space-y-4 max-h-[400px] overflow-y-auto pr-1.5">
            {budgetStatus.length > 0 ? (
              budgetStatus.map((b, idx) => {
                const color = b.isOver ? '#EF4444' : b.percentage > 80 ? '#F59E0B' : '#10B981';
                return (
                  <div key={idx} class="space-y-1.5 border-b border-gray-800/30 pb-3 last:border-0 last:pb-0">
                    <div class="flex items-center justify-between text-xs font-bold">
                      <span class="text-gray-200">{b.category}</span>
                      <span style={{ color }}>{b.percentage}% Limit reached</span>
                    </div>
                    <div class="w-full h-2.5 rounded-full bg-gray-900 overflow-hidden relative border border-white/5">
                      <div 
                        class="h-full rounded-full transition-all duration-500 progress-bar-glow" 
                        style={{ 
                          width: `${Math.min(b.percentage, 100)}%`, 
                          backgroundColor: color,
                          '--progress-color': color 
                        }}
                      ></div>
                    </div>
                    <div class="flex items-center justify-between text-[10px] text-gray-500 font-semibold">
                      <span>Spent: ₹ {b.spent.toLocaleString()}</span>
                      <span>Total Limit: ₹ {b.limit.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div class="flex flex-col items-center justify-center py-12 text-center">
                <AlertTriangle class="h-6 w-6 text-gray-600 mb-2" />
                <p class="text-xs font-bold text-gray-400">No active budgets configured</p>
                <p class="text-[10px] text-gray-500 mt-0.5">Click Set Budget above to secure boundaries</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Transactions List with filtration & search */}
        <div class="glass-panel rounded-3xl p-6 lg:col-span-2 space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 class="text-lg font-bold text-white">Recent Log Entries</h2>
              <p class="text-xs text-gray-400 mt-0.5">Manage, filter, search, and export transactional logs</p>
            </div>
            
            <div class="flex flex-wrap items-center gap-3">
              {/* Export to CSV button */}
              <button
                onClick={handleExportCSV}
                class="flex items-center gap-1 border border-white/10 hover:border-white/20 bg-gray-900/40 hover:bg-gray-800/40 rounded-lg px-2.5 py-1 text-xs font-bold text-gray-300 transition-colors"
                title="Download spreadsheet report"
              >
                <FileDown class="h-3.5 w-3.5 text-violet-400" />
                CSV
              </button>

              {/* Filtration selector */}
              <div class="flex items-center gap-1.5">
                <Filter class="h-3.5 w-3.5 text-gray-500" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  class="glass-input text-xs font-bold rounded-lg px-2 py-1"
                >
                  <option value="All">All Categories</option>
                  <option value="Food">Food</option>
                  <option value="Rent">Rent</option>
                  <option value="Travel">Travel</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bills">Bills</option>
                  <option value="Education">Education</option>
                  <option value="Salary">Salary</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Search box overlay */}
          <div class="relative w-full">
            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <Search class="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by description or category name..."
              class="glass-input w-full rounded-xl py-2 pl-9 pr-4 text-xs"
            />
          </div>

          <div class="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((tx, idx) => {
                const IconComponent = CATEGORY_ICONS[tx.category] || HelpCircle;
                return (
                  <div key={idx} class="glass-card rounded-xl p-3.5 flex items-center justify-between border border-white/5 bg-[#121824]/20 hover:border-violet-500/20 transition-all duration-300">
                    <div class="flex items-center gap-3">
                      <div class={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        tx.type === 'income' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-violet-500/10 border-violet-500/20 text-violet-400'
                      }`}>
                        <IconComponent class="h-5 w-5" />
                      </div>
                      <div>
                        <h4 class="text-sm font-bold text-white">{tx.description || tx.category}</h4>
                        <div class="flex items-center gap-2 mt-0.5 text-[10px] text-gray-500 font-semibold">
                          <span class="inline-flex items-center gap-0.5 text-gray-400">
                            <Tag class="h-2.5 w-2.5" />
                            {tx.category}
                          </span>
                          <span>•</span>
                          <span class="inline-flex items-center gap-0.5">
                            <Calendar class="h-2.5 w-2.5" />
                            {new Date(tx.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="flex items-center gap-4">
                      <span class={`text-sm font-extrabold ${tx.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {tx.type === 'income' ? '+' : '-'} ₹ {tx.amount.toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleDeleteTransaction(tx._id)}
                        class="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 hover:text-red-300 transition-colors"
                      >
                        <Trash2 class="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div class="flex flex-col items-center justify-center py-16 text-center">
                <Tag class="h-6 w-6 text-gray-600 mb-2" />
                <p class="text-xs font-bold text-gray-400">No logs found matching parameters</p>
                <p class="text-[10px] text-gray-500 mt-0.5 font-medium">Clear filters or add entries above</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* ADD TRANSACTION GLASS MODAL */}
      {/* ======================================================== */}
      {transactionModalOpen && (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-lg rounded-3xl border border-white/5 bg-[#121824] p-6 shadow-2xl backdrop-blur-xl animate-scale-in">
            <div class="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <h3 class="text-base font-extrabold text-white flex items-center gap-2">
                <Plus class="h-5 w-5 text-violet-400" />
                Add New Transaction Entry
              </h3>
              <button 
                onClick={() => setTransactionModalOpen(false)} 
                class="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-850 hover:bg-gray-800 text-gray-400 hover:text-white"
              >
                <X class="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleAddTransaction} class="space-y-4">
              {/* Type toggle */}
              <div class="grid grid-cols-2 gap-2 p-1 bg-gray-900 rounded-xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setTxType('expense')}
                  class={`py-2 rounded-lg text-xs font-bold transition-all ${
                    txType === 'expense' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  Expense Outflow
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('income')}
                  class={`py-2 rounded-lg text-xs font-bold transition-all ${
                    txType === 'income' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  Income Inflow
                </button>
              </div>

              {/* Amount input */}
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Transaction Amount (₹)</label>
                <div class="relative">
                  <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    <span class="text-sm font-extrabold">₹</span>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    placeholder="2500"
                    class="glass-input w-full rounded-xl py-2.5 pl-8 pr-4 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Category input */}
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Category</label>
                  <select
                    value={txCategory}
                    onChange={(e) => setTxCategory(e.target.value)}
                    class="glass-input w-full rounded-xl py-2.5 px-3 text-sm font-semibold"
                  >
                    <option value="Food">Food</option>
                    <option value="Rent">Rent</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Bills">Bills</option>
                    <option value="Education">Education</option>
                    <option value="Salary">Salary</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                {/* Date input */}
                <div class="space-y-1">
                  <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Transaction Date</label>
                  <input
                    type="date"
                    value={txDate}
                    onChange={(e) => setTxDate(e.target.value)}
                    class="glass-input w-full rounded-xl py-2.5 px-3 text-sm font-semibold"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Log Description (Optional)</label>
                <input
                  type="text"
                  value={txDescription}
                  onChange={(e) => setTxDescription(e.target.value)}
                  placeholder="e.g. Organic monthly groceries"
                  class="glass-input w-full rounded-xl py-2.5 px-3 text-sm"
                />
              </div>

              <button
                type="submit"
                class="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-bold text-white hover:from-violet-500 hover:to-indigo-500 transition-all active:scale-95"
              >
                Record Log Entry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* SET BUDGET GLASS MODAL */}
      {/* ======================================================== */}
      {budgetModalOpen && (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-md rounded-3xl border border-white/5 bg-[#121824] p-6 shadow-2xl backdrop-blur-xl animate-scale-in">
            <div class="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <h3 class="text-base font-extrabold text-white flex items-center gap-2">
                <Plus class="h-5 w-5 text-violet-400" />
                Configure Category Budget Limit
              </h3>
              <button 
                onClick={() => setBudgetModalOpen(false)} 
                class="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-850 hover:bg-gray-800 text-gray-400 hover:text-white"
              >
                <X class="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSetBudget} class="space-y-4">
              {/* Category input */}
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Category</label>
                <select
                  value={bgCategory}
                  onChange={(e) => setBgCategory(e.target.value)}
                  class="glass-input w-full rounded-xl py-2.5 px-3 text-sm font-semibold"
                >
                  <option value="Food">Food</option>
                  <option value="Rent">Rent</option>
                  <option value="Travel">Travel</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bills">Bills</option>
                  <option value="Education">Education</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Limit input */}
              <div class="space-y-1">
                <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Monthly Limit Amount (₹)</label>
                <div class="relative">
                  <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    <span class="text-sm font-extrabold">₹</span>
                  </div>
                  <input
                    type="number"
                    value={bgLimit}
                    onChange={(e) => setBgLimit(e.target.value)}
                    placeholder="8000"
                    class="glass-input w-full rounded-xl py-2.5 pl-8 pr-4 text-sm"
                    required
                  />
                </div>
              </div>

              <p class="text-[10px] text-gray-500 italic">
                *Note: Setting a budget for an existing category will overwrite that category's budget limit for the current month.
              </p>

              <button
                type="submit"
                class="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-bold text-white hover:from-violet-500 hover:to-indigo-500 transition-all active:scale-95"
              >
                Secure Budget Boundary
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
