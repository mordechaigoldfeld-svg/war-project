import express from "express"
import { initGameControler,currentGameControler} from "../CONTROLER/game_cntrl.js"
import { bodyExists,notEmptyPlayer } from "../MIDLLEWEAR/bodyValidation.js"


const router = express.Router()


router.post("/",bodyExists,notEmptyPlayer,initGameControler)


router.get("/:id",currentGameControler)











export default router