const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const mongoose = require('mongoose');

// @desc    Get dashboard metrics & aggregations
// @route   GET /api/dashboard/summary
// @access  Private
const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    // Define dates for current month bounds
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // 1. Calculate Monthly Income & Expense
    const monthlyStats = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          date: { $gte: startOfMonth, $lte: endOfMonth },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
        },
      },
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    monthlyStats.forEach((stat) => {
      if (stat._id === 'income') totalIncome = stat.total;
      if (stat._id === 'expense') totalExpense = stat.total;
    });

    const netSavings = totalIncome - totalExpense;

    // 2. Category-wise Expenses for Pie Chart
    const categoryStats = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          type: 'expense',
          date: { $gte: startOfMonth, $lte: endOfMonth },
        },
      },
      {
        $group: {
          _id: '$category',
          value: { $sum: '$amount' },
        },
      },
      {
        $project: {
          category: '$_id',
          value: 1,
          _id: 0,
        },
      },
      { $sort: { value: -1 } }
    ]);

    // 3. Last 6 Months Spending Trend for Area Chart
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const trendStats = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          date: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Format trends for frontend consumption (e.g. { name: 'Jan', income: 5000, expense: 2000 })
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const trendMap = {};

    // Initialize last 6 months in map to guarantee they appear even if empty
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      trendMap[key] = {
        name: monthNames[d.getMonth()],
        income: 0,
        expense: 0,
      };
    }

    trendStats.forEach((stat) => {
      const year = stat._id.year;
      const month = String(stat._id.month).padStart(2, '0');
      const key = `${year}-${month}`;
      const type = stat._id.type;

      if (trendMap[key]) {
        trendMap[key][type] = stat.total;
      }
    });

    const monthlyTrend = Object.values(trendMap);

    // 4. Budget Status mapping
    const currentMonthStr = now.toISOString().slice(0, 7); // 'YYYY-MM'
    const budgets = await Budget.find({ userId, month: currentMonthStr });

    // Sum actual expenses per category for the current month
    const expenseByCategory = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          type: 'expense',
          date: { $gte: startOfMonth, $lte: endOfMonth },
        },
      },
      {
        $group: {
          _id: '$category',
          totalSpent: { $sum: '$amount' },
        },
      },
    ]);

    const spentMap = {};
    expenseByCategory.forEach((item) => {
      spentMap[item._id] = item.totalSpent;
    });

    const budgetStatus = budgets.map((b) => {
      const spent = spentMap[b.category] || 0;
      return {
        _id: b._id,
        category: b.category,
        limit: b.limit,
        spent: spent,
        percentage: Number(((spent / b.limit) * 100).toFixed(1)),
        isOver: spent > b.limit,
      };
    });

    // 5. Recent 5 Transactions
    const recentTransactions = await Transaction.find({ userId })
      .sort({ date: -1 })
      .limit(5);

    res.json({
      summary: {
        totalIncome,
        totalExpense,
        netSavings,
      },
      categoryDistribution: categoryStats,
      monthlyTrend,
      budgetStatus,
      recentTransactions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error, failed to compile dashboard metrics' });
  }
};

// @desc    Seed mock data for portfolio demonstration
// @route   POST /api/dashboard/seed
// @access  Private
const seedDashboardData = async (req, res) => {
  try {
    const userId = req.user._id;

    // Clear existing transactions and budgets to seed cleanly
    await Transaction.deleteMany({ userId });
    await Budget.deleteMany({ userId });

    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = now.getMonth();

    // Helper to calculate date relative to current month
    const makeDate = (monthsOffset, day, hours = 10) => {
      const d = new Date(curYear, curMonth - monthsOffset, day, hours, 0, 0);
      return d;
    };

    // 1. SEED BUDGETS for current month
    const monthStr = now.toISOString().slice(0, 7); // YYYY-MM
    await Budget.insertMany([
      { userId, category: 'Food', limit: 8000, month: monthStr },
      { userId, category: 'Rent', limit: 22000, month: monthStr },
      { userId, category: 'Shopping', limit: 6000, month: monthStr },
      { userId, category: 'Travel', limit: 3000, month: monthStr },
      { userId, category: 'Bills', limit: 5000, month: monthStr },
    ]);

    // 2. SEED TRANSACTIONS
    const transactions = [];

    // Current Month Income
    transactions.push(
      { userId, type: 'income', amount: 85000, category: 'Salary', date: makeDate(0, 1), description: 'Monthly primary job salary' },
      { userId, type: 'income', amount: 18000, category: 'Freelance', date: makeDate(0, 15), description: 'UI consulting contract payment' }
    );

    // Current Month Expenses
    transactions.push(
      { userId, type: 'expense', amount: 22000, category: 'Rent', date: makeDate(0, 2), description: 'Appartement rent lease' },
      { userId, type: 'expense', amount: 3600, category: 'Bills', date: makeDate(0, 5), description: 'Electricity & High-speed fiber internet' },
      { userId, type: 'expense', amount: 1800, category: 'Food', date: makeDate(0, 4), description: 'Organic weekly groceries' },
      { userId, type: 'expense', amount: 3500, category: 'Food', date: makeDate(0, 12), description: 'Elegant dining with colleagues' },
      { userId, type: 'expense', amount: 5200, category: 'Food', date: makeDate(0, 20), description: 'Costco whole food stock' }, // Total Food = 10500 (Breaches budget!)
      { userId, type: 'expense', amount: 1500, category: 'Travel', date: makeDate(0, 8), description: 'Weekly gas fill-up' },
      { userId, type: 'expense', amount: 2200, category: 'Travel', date: makeDate(0, 19), description: 'Train tickets for weekend trip' },
      { userId, type: 'expense', amount: 4500, category: 'Shopping', date: makeDate(0, 11), description: 'Noise-cancelling wireless headphones' },
      { userId, type: 'expense', amount: 2800, category: 'Shopping', date: makeDate(0, 22), description: 'Winter knit sweater and shoes' },
      { userId, type: 'expense', amount: 4000, category: 'Education', date: makeDate(0, 18), description: 'Next.js SaaS Developer masterclass' }
    );

    // Month -1 Data (Income & Expenses)
    transactions.push(
      { userId, type: 'income', amount: 85000, category: 'Salary', date: makeDate(1, 1), description: 'H1 Salary pay' },
      { userId, type: 'income', amount: 12000, category: 'Freelance', date: makeDate(1, 14), description: 'Design assets export' },
      { userId, type: 'expense', amount: 22000, category: 'Rent', date: makeDate(1, 2), description: 'Appartement rent' },
      { userId, type: 'expense', amount: 3200, category: 'Bills', date: makeDate(1, 5), description: 'Water & Internet bills' },
      { userId, type: 'expense', amount: 6800, category: 'Food', date: makeDate(1, 10), description: 'Weekly restaurant & groceries' },
      { userId, type: 'expense', amount: 2500, category: 'Travel', date: makeDate(1, 7), description: 'Uber rides and gas' },
      { userId, type: 'expense', amount: 5500, category: 'Shopping', date: makeDate(1, 15), description: 'Ergonomic office chair' }
    );

    // Month -2 Data
    transactions.push(
      { userId, type: 'income', amount: 85000, category: 'Salary', date: makeDate(2, 1), description: 'Month -2 Salary' },
      { userId, type: 'expense', amount: 22000, category: 'Rent', date: makeDate(2, 2) },
      { userId, type: 'expense', amount: 6100, category: 'Food', date: makeDate(2, 12) },
      { userId, type: 'expense', amount: 2400, category: 'Travel', date: makeDate(2, 8) },
      { userId, type: 'expense', amount: 1500, category: 'Shopping', date: makeDate(2, 19) }
    );

    // Month -3 Data
    transactions.push(
      { userId, type: 'income', amount: 85000, category: 'Salary', date: makeDate(3, 1) },
      { userId, type: 'income', amount: 15000, category: 'Freelance', date: makeDate(3, 10) },
      { userId, type: 'expense', amount: 22000, category: 'Rent', date: makeDate(3, 2) },
      { userId, type: 'expense', amount: 7200, category: 'Food', date: makeDate(3, 14) },
      { userId, type: 'expense', amount: 4800, category: 'Shopping', date: makeDate(3, 20) },
      { userId, type: 'expense', amount: 2150, category: 'Bills', date: makeDate(3, 25) }
    );

    // Month -4 Data
    transactions.push(
      { userId, type: 'income', amount: 80000, category: 'Salary', date: makeDate(4, 1) },
      { userId, type: 'expense', amount: 22000, category: 'Rent', date: makeDate(4, 2) },
      { userId, type: 'expense', amount: 6500, category: 'Food', date: makeDate(4, 9) },
      { userId, type: 'expense', amount: 3500, category: 'Bills', date: makeDate(4, 14) }
    );

    // Month -5 Data
    transactions.push(
      { userId, type: 'income', amount: 80000, category: 'Salary', date: makeDate(5, 1) },
      { userId, type: 'expense', amount: 22000, category: 'Rent', date: makeDate(5, 2) },
      { userId, type: 'expense', amount: 5900, category: 'Food', date: makeDate(5, 11) },
      { userId, type: 'expense', amount: 3100, category: 'Shopping', date: makeDate(5, 17) }
    );

    await Transaction.insertMany(transactions);

    res.status(201).json({ message: 'Success! Dashboard data seeded beautifully with rich trends, active budgets, and budget breaches!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error, seeding failed', error: error.message });
  }
};

module.exports = {
  getDashboardSummary,
  seedDashboardData,
};
