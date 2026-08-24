import { log } from "node:console";
import game_dal from "../DAL/game_dal.js";
import  map_dal from "../DAL/map_dal.js";
import { createError } from "../UTILS/validator.js";
import { attackHandller,computerTurn } from "../UTILS/game_logic.js";
import { type } from "node:os";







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

    const game = {id:gameId,...fields}
    // console.log(game.id);
    
    return game
        
}


// console.log(await currentGame("6a8bf2ec1a339f37a232912b"));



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

// console.log(await reinforce("6a8bfd7b8b6b4c85e50f0d67",21));








function isInNeighbors(playerterritorie,comptTerritory){

    const neighbors = playerterritorie.neighbors
    if(neighbors.includes(comptTerritory.id)){
        return true
    }
    throw createError(400,"tehere are not in neighbors")
}



function isValidSoldiers(soldiers,territorie) {


    if(!Number.isInteger(soldiers)){

        throw createError(400,"soldier must to be a מספר שלם")
    }

    if(soldiers<1){

        throw createError(400,"cannot sent 0 soldiers")
    }
    
    
    if(territorie.soldiers - soldiers <= 0){

        throw createError(400,"territory cannot be empty")
    }

    return true

    
}



function isHeadquarters(territorie){

    if(territorie.headquarters){
        return true
    }
    return false
}

function isNotSameTerritory(from,to){

    if(from.id === to.id){

        throw createError(400,"cannot movo to the samr territory")
    }
    return true
}


export async function skipTrue(gameId) {

    const current = await currentGame(gameId)

    const isPhase = isInPhase(current,"attack")

    current.phase = "move"

    await game_dal.updatefields(current)
    
    
    const updatedGame ={

        game:current,
        playerEvent:null,
        computerEvents: []
    }
    
    return updatedGame

    
}

// console.log(await skipTrue("6a8af90d80a48d5ae9a91f65"));



export async function attack(gameId,fromId,toId,soldiers) {
    

    
    const current = await currentGame(gameId)

    const isPhase = isInPhase(current,"attack")

    const playerterritorie = current.territories.find((t)=>{return t.id === fromId})
    
    const isPlayerTerritory = isOwnerTerritory(playerterritorie,"player")

    const comptTerritory = current.territories.find((t)=>{return t.id === toId})

    const isComputerTerritory  = isOwnerTerritory(comptTerritory,"computer")

    const isInNeighborsList =  isInNeighbors(playerterritorie,comptTerritory)

    const validSoldiers = isValidSoldiers(soldiers,playerterritorie)

    const headquarters = isHeadquarters(comptTerritory)

    const {warWinner, survivors} = attackHandller(soldiers,comptTerritory.soldiers)

    let winner = "computer"

    if(warWinner && headquarters){

       current.phase = "finished"
       current.winner = "player"
        

    }
    else if(warWinner){

        comptTerritory.soldiers = survivors
        comptTerritory.owner = playerterritorie.owner
        winner = "player"

    }
    else{

        comptTerritory.soldiers = survivors

    }

    playerterritorie.soldiers -= soldiers
    current.phase = "move"

    await game_dal.updatefields(current)
    console.log(current);
    
    const updatedGame ={

        game:current,
        playerEvent:{type:"attack",fromId,toId,soldiers,winner},
        computerEvents: []
    }
    
    return updatedGame

    
    
}










export async function move(gameId,fromId,toId,soldiers) {
      
    const current = await currentGame(gameId)

    const isPhase = isInPhase(current,"move")

    const from = current.territories.find((t)=>{return t.id === fromId})
    
    const isPlayerTerritory = isOwnerTerritory(from,"player")

    const to = current.territories.find((t)=>{return t.id === toId})

    const istoPlayerTerritory  = isOwnerTerritory(to,"player")

    const isSameTerritory = isNotSameTerritory(from,to)

    const validSoldiers = isValidSoldiers(soldiers,from)

    const isInNeighborsList =  isInNeighbors(from,to)

    current.phase = "reinforce"

    current.round +=1

    await game_dal.updatefields(current)
    
    
    const updatedGame ={

        game:current,
        playerEvent:{type:"move",fromId,toId,soldiers},
        computerEvents: []
    }
    
    return updatedGame
}








export async function endTurn(gameId) {

    const current = await currentGame(gameId)

    const isPhase = isInPhase(current,"move")

    current.phase = "reinforce"

    current.round +=1

    await game_dal.updatefields(current)
    
    
    const updatedGame ={

        game:current,
        playerEvent:null,
        computerEvents: []
    }
    
    return updatedGame

    
}



export async function computerROund(gameId) {

    const current = await currentGame(gameId)

    const playerterritories = current.territories.find((t)=>{return t.owner === "player"})

    const comptTerritorys = current.territories.find((t)=>{return t.owner === "computer"})

    const round = computerTurn(playerterritories,comptTerritorys)

    console.log(round.id);
    
    
}

// console.log(await computerROund("6a8c3e62cd25b65fa026f162"));
