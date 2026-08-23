import game_dal from "../DAL/game_dal.js";
import { getMap } from "../DAL/map_dal.js";
import { createError } from "../UTILS/validator.js";







export async function initGame(name) {

    if(!name || name.trim() === ""){
        
        throw createError(400,"cannot start whitout a player name")
    }
    const playerName = name.trim()
    const map = await getMap()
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






