import express from 'express';
import { registerUser,authUser, allUsers } from '../controllers/userControllers.js';
import { protect } from '../middleware/authMiddleware.js';
import { accessChat, addToGroup, createGroupChat, fetchChats, removeFromGroup, renameGroup } from '../controllers/chatControllers.js';
const chatRoute = express.Router();

//GET  --->/api/chat  --->get chats[] via token
//POST  --->/api/chat  --->get chatdata{} via token and other user's id
//POST  --->/api/chat/group  --->create groupchat via token and 

chatRoute.route("/").get(protect,fetchChats);
chatRoute.route("/").post(protect,accessChat);
chatRoute.route("/group").post(protect,createGroupChat);

chatRoute.route("/rename").put(protect,renameGroup);
chatRoute.route("/groupadd").put(protect,addToGroup); 
chatRoute.route("/groupremove").put(protect,removeFromGroup);

export default chatRoute;