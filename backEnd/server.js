const express = require('express')
const connectDB = require('./config/db')
const dotenv = require('dotenv')
const orderRoutes = require('./routes/orderRoutes')
const path = require('path')
const cors = require('cors')


dotenv.config()
connectDB()

const app = express()


app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/', orderRoutes);

app.get('/', (req,res)=>{
  res.send("Server is running")
})


const PORT = process.env.PORT || 4000


app.listen(PORT, ()=>console.log(`Server is running at ${PORT}`))