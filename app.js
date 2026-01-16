require('dotenv').config()
const mongoose = require('mongoose')
const express = require('express')
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => res.send("App works"))

mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Connected to MongoDB database");

            app.listen(process.env.PORT, () => console.log(`Running on http://localhost:${process.env.PORT}`))
        })