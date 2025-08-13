const express = require('express');
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const authRoutes = require('./Routes/auth.routes')
const eventsRoutes = require('./Routes/events.routes')
const {respond} = require('./utils/respond')


dotenv.config()
const app = express()

connectDB()


app.use(cors())
app.use(express.json())
app.use(morgan('dev'))


app.use('/auth', authRoutes)
app.use('/events' ,eventsRoutes)

app.use((req,res)=> respond.ok(res, {message: "Event API are ON"}))

app.use((req,res) => respond.notFound(res,"Routes not found"))

app.use((err,req,res,next)=>{
    console.error(err);
    return respond.error("server error")
    
})
const port = 4000
app.listen(port,()=>{
    console.log(`API is running at http://localhost:${port}`);
    
})