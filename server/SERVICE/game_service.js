import { log } from "node:console";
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
    const {_id,...fields} = current
    return {id:gameId,...fields}
    
}





export function isInPhase(game,phase) {

    if (game.phase === phase){

        return true
    }
    throw createError(400,`game not in ${phase} pahse`)
    
}

export function isOwnerTerritory(territorie,owner) {

    if(territorie.owner !== owner){
    throw createError(400,"you cannot chose this territory")
    }
    
}



export async function reinforce(gameId,territoryId) {

    const current = await currentGame(gameId)

    const phase = isInPhase(current,"reinforce")

    const territorie = current.territories.find((t)=>{return t.id === territoryId})

    const OwnerTerritory = isOwnerTerritory(territorie,"player")
    
    territorie.soldiers +=3
    
    current.phase = "attack"

    await game_dal.updatefields(current)
    const updatedGame ={

        game:current,
        playerEvent:{type:"reinforce",territoryId,soldiersAdded:3},
        computerEvents: []
    }
    
    return updatedGame
    
}









