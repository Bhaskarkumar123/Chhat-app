import Conversation from "../Models/conversationModels.js";
import User from "../Models/userModels.js";
export const getUserBySearch = async(req,res)=>{
    try {
         const search = req.query.search || '';
         const currentUserId = req.user._id;
         const user = await User.find({
            $and:[
                {
                    $or:[
                        {username:{$regex:'.*'+search+'.*',$options:'i'}},
                        {fullname:{$regex:'.*'+search+'.*',$options:'i'}}
                    ],
                },
                {
                    _id:{$ne:currentUserId}
                }
            ]
         }).select("-password -email")

         res.status(200).send(user)
    }
    catch(error) {
         res.status(500).send({
            success: false,
            message: error
        });
        console.log(error);
    }
}


export const getCorrentChatters = async(req,res)=>{
    try {
        const currentUserId = req.user._id;
        const currentchatters = await Conversation.find({
            participants:currentUserId
        }).sort({
            updatedAt: -1
        });

        if(!currentchatters || currentchatters.length ===0) return res.status(200).send([]);

        const participantsIDS = currentchatters.reduce((ids,Conversation)=>{
            const otherParticipants = Conversation.participants.filter(id => id !==currentUserId);
            return[...ids, ...otherParticipants]
        })

        const otherParticipantsIDS = participantsIDS.filter(id => id.toString() !== currentUserId.toString());

        const user = await User.find({_id:{$in:otherParticipantsIDS}}).select('-password -email');

        const users = participantsIDS .map(id => user.find(user => user._id.toString() === id.toString()));

        res.status(200).send(users)
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: error
        });
        console.log(error);
    }
}
