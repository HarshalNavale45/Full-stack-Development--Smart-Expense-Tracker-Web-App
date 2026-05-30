const Budget = require('../models/Budget');

// @desc    Get all budgets for a specific month
// @route   GET /api/budgets
// @access  Private
const getBudgets = async (req, res) => {
  try {
    const currentMonth = new Date().toISOString().slice(0, 7); // Format: YYYY-MM
    const month = req.query.month || currentMonth;

    const budgets = await Budget.find({
      userId: req.user._id,
      month: month,
    });

    res.json(budgets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error, failed to retrieve budgets' });
  }
};

// @desc    Set or update a budget (Upsert)
// @route   POST /api/budgets
// @access  Private
const setBudget = async (req, res) => {
  try {
    const { category, limit, month } = req.body;

    if (!category || !limit) {
      return res.status(400).json({ message: 'Please provide category and budget limit' });
    }

    const currentMonth = new Date().toISOString().slice(0, 7);
    const targetMonth = month || currentMonth;

    // Atomic Upsert: find budget matching userId, category, month, and replace limit or create new
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id, category, month: targetMonth },
      { limit },
      { upsert: true, new: true, runValidators: true }
    );

    res.status(200).json(budget);
  } catch (error) {
    console.error(error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error, failed to record budget' });
  }
};

// @desc    Delete a budget
// @route   DELETE /api/budgets/:id
// @access  Private
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget target not found' });
    }

    // Check ownership
    if (budget.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to delete this budget' });
    }

    await budget.deleteOne();
    res.json({ message: 'Budget removed successfully', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error, failed to delete budget' });
  }
};

module.exports = {
  getBudgets,
  setBudget,
  deleteBudget,
};
