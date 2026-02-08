import Conversation from "../Models/conversationModels.js";
import Message from "../Models/messageSchema.js";

const sendMessage = async(req,res)=>{
    try{
       const {message} = req.body;
       const {_id:reciverId} = req.params;
       const senderId = req.user._id;    //_conditions

       let chats = await Conversation.findOne({
        participants:{$all:[senderId, reciverId]},
       });
       if(!chats){
        chats = await Conversation.create({
            participants:[senderId, reciverId],
            message:[],     //add
        });

       }

       const newMessage = new Message({
        senderId,
        reciverId,
        message,
        conversationId:chats._id
       })

       if(newMessage){
        chats.messages.push(newMessage._id);
       }

       //sockt.io function
       //await Promise.all([chats.save(),newMessage.save()]);

       res.status(201).send(newMessage)
    }
    catch(error){
        console.log(error);    //add
           res.status(500).send({
            success: false,
            message: error
        })
    }
}


const getMessages=async(req,res)=>{
    try {
       const {_id:reciverId} = req.params;
       const senderId = req.user._id;      //_conditions

       const chats = await Conversation.findOne({
        participants:{$all:[senderId,reciverId]}
       }).populate('message')

       if(!chats) return res.status(200).send([]);
       const message = chats.messages;
       res.status(200).send(message)
      }
    catch(error) {
         res.status(500).send({
            success: false,
            message: error
        })
        console.log(error);
    }
}

export { sendMessage, getMessages };
