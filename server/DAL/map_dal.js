import fs from "fs/promises"
import warDb from "../DB/mongo_connect.js";
import { initTerritories } from "../SERVICE/map_service.js";


const collection = warDb.collection('map')

export async function readMap() {
    try{
        const data = await fs.readFile("./DB/map.json");
        return JSON.parse(data)

    }catch(err){
        console.log(err)
    }
    
}



export async function getMap() {
    
    const currentmap = await initTerritories()
    let map = await collection.find().toArray()
    if(map.length === 0){
        await collection.insertOne({currentmap})
        map = await collection.find().toArray()
    }
    return map[0].currentmap
    
}

// const map  = await getMap();

// console.log(map);




// console.log(await readMap());