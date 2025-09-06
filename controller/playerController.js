const formationData = require('../model/model')

exports.createPlayer = async (req,res) => {
    try {
        const{playerName,playerNumber,position,country,age} = req.body;
        console.log(req.body);
        
        const data = await formationData.create({
            playerName,
            playerNumber,
            country,
            position,
            age
        })
        await data.save();
        res.status(200).json({
            message:`player info successfully created`,
            data:data
        })
    } catch (error) {
        res.status(500).json({
            message: `pls check your info`,
            error:error.message
        });
        
    }
    
}

exports.getPlayer = async (req,res) => {
    try {
        const player = await formationData.find();
        res.status(200).json({
            message:'All user below',
            total: player.length,
            data:player
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
        
    }
    
}

exports.getPlayerName = async (req,res) => {
try{
    const {playerName}= req.params;
    console.log(req.params.playerName);
    
    const player = await formationData.find({
        playerName:playerName,
        // position:position
    })

    if (!player) {
        return res.status(404).json({message:"player not found"})
    }
    res.status(200).json({
        message: "find any only chelsea player ",
        data:player
    })
}catch (error){
    res.status(500).json({
        message: 'Error from the find by name check bro',
        error: error.message
    })
}
    
}

exports.getPlayerPosition = async (req,res) => {
try {
   const {position} = req.params;
    const player = await formationData.find({ position:position});
    if(!player){
        return res.status(404)({
            message:"user not found"
        })
    }
    res.status(200).json({
        message:" chelsea Player found successfully",
        data:player

    })
} catch (error) {
    res.status(500).json({
        message: "error getting player Position",
        error:error.message
    })
    
}    
}