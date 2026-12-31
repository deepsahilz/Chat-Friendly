import express from 'express';
const app = express();
import cors from 'cors'
import dotenv from 'dotenv';
import connectDB, { getDBStatus, isDBConnected } from './config/db.js';
import userRoute from './routes/userRoutes.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';
import chatRoute from './routes/chatRoutes.js';
import messageRoute from './routes/messageRoutes.js';
import { Server, Socket } from 'socket.io';

dotenv.config();
connectDB();

const corsOptions = {
    origin: "http://localhost:5173", // Frontend URL (Update as needed)
    methods: "GET,POST,PUT,DELETE,PATCH",
    allowedHeaders: "Content-Type,Authorization",
    credentials: true, // Allow cookies & auth headers
  };

app.use(cors(corsOptions));
app.use(express.json())


const chat = ["yo","yoyo"];

app.get('/api/health', (req, res) => {
    const database = getDBStatus();
    res.status(database.connected ? 200 : 503).json({
        server: 'ok',
        database,
    });
});

const requireDB = (req, res, next) => {
    if (!isDBConnected()) {
        const database = getDBStatus();
        return res.status(503).json({
            message: database.message,
            code: 'DB_UNAVAILABLE',
        });
    }
    next();
};

app.use('/api/user', requireDB, userRoute)
app.use('/api/chat', requireDB, chatRoute)
app.use('/api/message', requireDB, messageRoute)

app.get("/",(req,res)=>{
    res.send("chatFriendly server running")
})

app.use(notFound);
app.use(errorHandler);




const port = process.env.PORT
const server  = app.listen(port,()=>{
    console.log(`app running on http://localhost:${port}`)
})

const io = new Server(server, {
    pingTimeout :60000,
    cors: {
      origin: "http://localhost:5173", // Update for production
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

io.on("connection",(socket)=>{
    // console.log(`User connected: ${socket.id}`);
    console.log(`Socket io connected`);
    
    socket.on('setup',(userData)=>{
        socket.join(userData._id); 
        console.log(userData._id);
        socket.emit('connected');
    })

    socket.on('join chat',(room)=>{
        socket.join(room);
        console.log("user joined room: "+room);
    })
    socket.on("new message",(newMessageRecieved)=>{
        var chat = newMessageRecieved.chat;
        if(!chat.users) return console.log("chat.users is not defined");
        chat.users.forEach(user => {
            if(user._id == newMessageRecieved.sender._id) return;
            socket.in(user._id).emit("message recieved",newMessageRecieved);
        });

    })
    socket.on("typing",(room)=>{
        socket.in(room).emit("typing")
    })
    socket.on("stop typing",(room)=>{
        socket.in(room).emit("stop typing")
    })
})