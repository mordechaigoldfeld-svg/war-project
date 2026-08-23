import { initGame,currentGame } from "../SERVICE/game_service.js";






export async function initGameControler(req,res) {
    try {

        const { playerName } = req.body
        console.log(playerName);
        

        const game = await initGame(playerName)
        res.status(201).json(game)
    } catch (error) {
         if(err.status){
        return res.status(err.status).json(err.message)
        }
        res.status(500).json("server error")
    }
    

}


export async function currentGameControler(req,res) {

    try {
        
        const id = req.params

        const current = await currentGame(id)

        res.status(200).json(current)

    } catch (error) {
         if(error.status){
        return res.status(error.status).json(error.message)
        }
        res.status(500).json("server error")
    }
    
}