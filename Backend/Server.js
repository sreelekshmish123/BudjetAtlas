require ('dotenv').config();

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

const env = process.env.PORT

app.get('/',(req,res)=>{res.send('Budjet')})

app.use(express.json());
app.use(cors());

// app.use(cors({
//   origin: 'http://localhost:5177', // your React app
//   credentials: true
// }));



mongoose.connect(process.env.MONGO_URL)
.then(()=>{console.log('MongoDB connected')})
.catch(()=>{console.log('error')})


app.use('/auth',require('./Routes/auth'));
app.use('/protected',require('./Routes/protected'));
app.use('/transactions', require('./Routes/transaction'));
app.use('/savings', require('./Routes/savings'));



app.listen(env, ()=>{console.log('Server running on port' , env)})