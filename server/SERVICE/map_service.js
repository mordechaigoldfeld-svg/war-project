import { readMap } from "../DAL/map_dal.js";






export async function initTerritories(){

    try {

        const data = await readMap()
        data.forEach(territory => {
            if (territory.headquarters){
                territory.soldiers = 8
            }
            else{
            territory.soldiers = 3
            }
            territory.owner = territory.startOwner
        });

        return data
        
    } catch (error) {
        console.log(error);
        
    }


}

// console.log(await initTerritories());


// export async function addSoldiers(territoryId,soldiersNum){

//     try {

//         const data = await 

        
//     } catch (error) {
//         console.log(error);
        
//     }
// }

