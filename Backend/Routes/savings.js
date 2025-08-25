const express = require('express');
const router = express.Router();
const authenticateJWT = require('../Utility/auth');
const { getSavings } = require('../Contoller/savings_controller');

router.get('/', authenticateJWT, getSavings);

module.exports = router;
