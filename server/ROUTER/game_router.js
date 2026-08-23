import express from "express"
import { initGameControler } from "../CONTROLER/game_cntrl.js"
import { bodyExists,notEmptyPlayer } from "../MIDLLEWEAR/bodyValidation.js"


const router = express.Router()


router.post("/",bodyExists,notEmptyPlayer,initGameControler)














export default router