

import express from 'express'
import connectDB from './connect.js'
import itemModel from './models/item.js'
const app = express()

const port = 3000
connectDB()
app.use(express.json())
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