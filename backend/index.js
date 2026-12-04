

import express from 'express'
import connectDB from './connect.js'
import itemModel from './models/item.js'
const app = express()

const port = 3000
connectDB()
app.listen(port, () => {
    console.log('servers running on ' + port)
})