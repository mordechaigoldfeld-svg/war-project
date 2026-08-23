


export function bodyExists(req,res,next){
    try{
        if(!req.body || Object.keys(req.body).length === 0){
            return res.status(400).json({"error":"invalid body cannot be empty"})
        }
  
        next()
  
    }catch(err){
        console.log(err)
    }

}
export function notEmptyPlayer(req,res,next){
    try{
        // if(req.body !== "playerName"){
        //     return res.status(400).json({"error":"invalid body field"})
        // }
        if(req.body.playerName.trim() ===""){
            return res.status(400).json({"error":"invalid by empty player"})
        }
  
        next()
  
    }catch(err){
        console.log(err)
    }

}