const Transaction = require('../Models/transaction');
const User = require('../Models/user');

exports.addIncome = async (req, res) => {
    const { amount, category } = req.body;
    const userId = req.user.userId;

    try {
        const transaction = await Transaction.create({
            userId,
            type: 'credit',
            amount,
            category
        });

        await User.findByIdAndUpdate(userId, { $inc: { savings: amount } });

        res.status(201).json({ message: 'Income added', transaction });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addExpense = async (req, res) => {
    const { amount, category } = req.body;
    const userId = req.user.userId;

    try {
        const transaction = await Transaction.create({
            userId,
            type: 'debit',
            amount,
            category
        });

        await User.findByIdAndUpdate(userId, { $inc: { savings: -amount } });

        res.status(201).json({ message: 'Expense added', transaction });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getTransactions = async (req, res) => {
    const userId = req.user.userId;

    try {
        const transactions = await Transaction.find({ userId }).sort({ date: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getSummary = async (req, res) => {
    const userId = req.user.userId;

    try {
        const transactions = await Transaction.find({ userId });


 // calculate totals
        const totalIncome = transactions
            .filter(tx => tx.type === 'credit')
            .reduce((sum, tx) => sum + tx.amount, 0);

        const totalExpense = transactions
            .filter(tx => tx.type === 'debit')
            .reduce((sum, tx) => sum + tx.amount, 0);

        res.json({
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};