import express from "express"
import cors from "cors"
import "dotenv/config"
import { connectDB } from "./DB/mongo_connect.js"

const PORT = process.env.PORT

const app = express()

app.use(express.json())

app.use(cors())


async function startServer() {
    await connectDB()
    
    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}...`)
    })
}

startServer()