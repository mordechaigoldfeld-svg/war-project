import express from "express"
import { initGameControler,currentGameControler,reinforceControler,attackControler} from "../CONTROLER/game_cntrl.js"
import { bodyExists,notEmptyPlayer } from "../MIDLLEWEAR/bodyValidation.js"


const router = express.Router()


router.post("/",bodyExists,notEmptyPlayer,initGameControler)


router.get("/:id",currentGameControler)


router.post("/:id/reinforce",bodyExists,reinforceControler)


router.post("/:id/attack",bodyExists,attackControler)











export default router