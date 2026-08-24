import { initGame, currentGame, reinforce, attack,skipTrue } from "../SERVICE/game_service.js";






export async function initGameControler(req, res) {
    try {

        const { playerName } = req.body
        console.log(playerName);


        const game = await initGame(playerName)
        res.status(201).json(game)
    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ "error": error.message })
        }
        res.status(500).json("server error")
    }


}


export async function currentGameControler(req, res) {

    try {

        const { id } = req.params

        const current = await currentGame(id)
        console.log(current.id);

        res.status(200).json(current)

    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ "error": error.message })
        }
        res.status(500).json("server error")
    }

}

export async function reinforceControler(req, res) {


    try {

        const { id } = req.params



        const { territoryId } = req.body

        const game = await reinforce(id, territoryId)

        res.status(200).json(game)

    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ "error": error.message })
        }
        res.status(500).json("server error")
    }

}

export async function attackControler(req, res) {

    try {

        const {id} = req.params
        const{fromId,toId,soldiers,skip =false} = req.body
        console.log(req.body.skip);
        
        if(skip){

            const result = await skipTrue(id)
            res.status(200).json(result)
        }
        
        
        const result = await attack(id,fromId,toId,soldiers)
        res.status(200).json(result)


    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ "error": error.message })
        }
        res.status(500).json("server error")
    }

}

// console.log(await currentGame("6a8bf2ec1a339f37a232912b"));
