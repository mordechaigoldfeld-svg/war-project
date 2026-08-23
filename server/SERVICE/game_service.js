import game_dal from "../DAL/game_dal.js";
import  map_dal from "../DAL/map_dal.js";
import { createError } from "../UTILS/validator.js";







export async function initGame(name) {

    if(!name || name.trim() === ""){
        
        throw createError(400,"cannot start whitout a player name")
    }
    const playerName = name.trim()
    const map = await map_dal.getMap()
    const game ={
        
        playerName,
        round:1,
        phase:"reinforce",
        status:"playing",
        winner:null,
        territories:map
    }

    return await game_dal.insertNewGame(game)
}


export async function currentGame(gameId) {

    const current  = await game_dal.getCurrentGame(gameId)
    if(!current){

        throw createError(404,"game not fonud")
    }
    return current
    
}

// console.log(await currentGame("6a8af90d80a48d5ae9a91f67"));






