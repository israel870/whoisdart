const participantModel = require('../models/participants.models')

const postParticipant = async (req, res)=>{
    try {
        console.log(req.body);
        const newParticipant = new participantModel(req.body);
        const savedParticipant = await newParticipant.save();

        res.status(200).json({message:"success", savedParticipant})
        
    } catch (error) {
        console.log(error);

        res.status(400).json({message:"failed", error:error.message || error})
        
    }
};

module.exports= {postParticipant};

