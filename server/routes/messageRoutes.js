import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { allMessages, sendMessage } from '../controllers/messageController.js';


const messageRoute = express.Router();

//GET  --->/api/message/:chatid  --->get messages[] via token & chatid param
//POST --->/api/message/ --->sends body{sender,chatid,content} via token header



messageRoute.route("/:chatId").get(protect, allMessages);
messageRoute.route("/").post(protect, sendMessage);


export default messageRoute; 