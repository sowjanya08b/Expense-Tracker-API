const Expense = require("../models/Expense");

// Create Expense
const createExpense = async (req, res) => {
    try {
        const expense = await Expense.create(req.body);

        res.status(201).json(expense);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Get All Expenses
const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find();

        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Get Single Expense
const getExpenseById = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense Not Found",
            });
        }

        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Update Expense
const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense Not Found",
            });
        }

        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Delete Expense
const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense Not Found",
            });
        }

        res.status(200).json({
            message: "Expense Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense,
};