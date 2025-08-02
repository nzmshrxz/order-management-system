const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const connectDB = function (){
  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(console.log("Connected to mongoose"))
.catch((err)=> console.log("error connecting to mongose", err))
} 

module.exports = connectDB

