const express = require('express');
const router = express.Router();
const authenticateJWT = require('../Utility/auth');

const {
    addIncome,
    addExpense,
    getTransactions,
    getSummary
} = require('../Contoller/transaction_controller');

router.post('/income', authenticateJWT, addIncome);
router.post('/expense', authenticateJWT, addExpense);
router.get('/', authenticateJWT, getTransactions);
router.get('/summary', authenticateJWT, getSummary);

module.exports = router;
