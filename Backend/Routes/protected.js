const express = require('express');
const router = express.Router();
const authenticateJWT = require('../Utility/auth');

router.post('/data', authenticateJWT, (req,res) => {
    res.json({ message: 'This is protected data', userId: req.user.userId });
});

module.exports = router;