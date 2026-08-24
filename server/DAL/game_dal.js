import { ObjectId } from "mongodb";
import warDb from "../DB/mongo_connect.js";

const collection = warDb.collection('games')



async function insertNewGame(game){

    const res = await collection.insertOne(game)
    return {_id:res.insertedId,...game}

}


async function getCurrentGame(gameId) {

    const res = await collection.findOne({_id:new ObjectId(gameId)})
    return res
    
}






async function updatefields(fields) {

    const {id,...updatefields}  = fields
    const res = collection.findOneAndUpdate(
        {_id:new ObjectId(id)},
        {$set:updatefields},
        {returnDocument:"after"})
    return fields

   
    
}





 



export default {
    insertNewGame,
    getCurrentGame,
    updatefields
}
