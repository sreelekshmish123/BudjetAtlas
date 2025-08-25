const express = require('express')
const router = express.Router();
const {register, login} = require('../Contoller/auth_controller')

router.post('/register', register)
router.post('/login',login)


router.get('/',(req,res)=>{res.send('Hi router')})

module.exports = router;