import { Conversation } from "../models/conversationModel.js";
import { Message } from "../models/messageModel.js"
import { userSocketMap } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const receiverId = req.params.id;
        const {message} = req.body;
        let gotConversation = await Conversation.findOne({
            participants: {$all: [senderId, receiverId]}
        })
        if(!gotConversation){
            gotConversation = await Conversation.create({
                participants:[senderId, receiverId]
            })
        };

        const newMessage = await Message.create({
            senderId,
            receiverId,
            message
        });
        if(newMessage){
            gotConversation.messages.push(newMessage._id);
        };
        await gotConversation.save();

        //SOCKET IO
        const receiverSocketId = userSocketMap[receiverId];

        if(receiverSocketId){
            const io = req.app.get("io");
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        return res.status(201).json({message: "Message sent successfully"});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"});
    }
};

export const getMessage = async ( req, res) => {
    try {
        const receiverId = req.params.id;
        const senderId = req.id;
        const conversation = await Conversation.findOne({
            participants:{$all : [senderId, receiverId]}
        }).populate("messages") //id ke through sare message return kar dega
        return res.status(200).json(conversation?.messages);
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        })
    }
};

