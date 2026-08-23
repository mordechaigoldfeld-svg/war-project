import warDb from "../DB/mongo_connect.js";
import { getMap } from "./map_dal.js";

const collection = warDb.collection('games')



async function insertNewGame(game){

    const res = await collection.insertOne(game)
    return {_id:res.insertedId,...game}

}


export default {
    insertNewGame
}
// console.log(await insertNewGame({name:"one"}));
