import { initGame } from "../SERVICE/game_service.js";






export async function initGameControler(req,res) {
    try {

        const { playerName } = req.body
        console.log(playerName);
        

        const game = await initGame(playerName)
        res.status(201).json(game)
    } catch (error) {
        res.status(error.status).res.json(error.message)
    }

}