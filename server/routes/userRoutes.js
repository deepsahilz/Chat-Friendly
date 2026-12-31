import express from 'express';
import { registerUser,authUser, allUsers } from '../controllers/userControllers.js';
import { protect } from '../middleware/authMiddleware.js';
const userRoute = express.Router();

//GET  --->/api/user  --->get user details via token
//POST --->/api/user  --->signup new uservia formdata   
userRoute.route('/').post(registerUser).get(protect,allUsers);

//POST --->/api/user/login --->(returns token with userdata in localStorage)
userRoute.route('/login').post(authUser);

export default userRoute