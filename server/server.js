import express from "express"
import cors from "cors"
import "dotenv/config"
import { connectDB } from "./DB/mongo_connect.js"
import gameRouter from "./ROUTER/game_router.js"


const PORT = process.env.PORT

const app = express()

app.use(express.json())

app.use(cors())


app.use("/games",gameRouter)



async function startServer() {
    await connectDB()
    
    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}...`)
    })
}

startServer()