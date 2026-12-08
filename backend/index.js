

import express from 'express'
import connectDB from './connect.js'
import itemModel from './models/item.js'
import cors from 'cors'
import authRoutes from "./routes/auth.js";

const app = express()

const port = 3000
connectDB()
//middleware allows you to add stuff to the database. 
//for cors
app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes)


app.get('/', async (req,res) =>{
    //looks for items
    const items = await itemModel.find()
    res.json(items)
})

app.post('/items', async (req, res) => {
    try {
        const newItem = await itemModel.create(req.body)
        console.log(req.body)

        res.status(201).json(newItem)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
app.listen(port, () => {
    console.log('servers running on ' + port)
})