import React, { useEffect, useState } from 'react'
import { UserState } from '../context/UserContext';
import axios from 'axios';

const dummychats = [ 
  {
    chatName:"chatname",
    isGroupChat:false,
    users:[
      {_id:"1",name:"karan"},
      {_id:"2",name:"harsh"}
    ],
    latestMessage:{sender:"1",content:"whatsup buddy cool you etc how i am doing good",chatId:"12"},
    groupAdmin:{_id:"2",name:"harsh"},
  },
  {
    chatName:"chatname",
    isGroupChat:false,
    users:[
      {_id:"1",name:"karan"},
      {_id:"2",name:"vansh"}
    ],
    latestMessage:{sender:"1",content:"whatsup buddy",chatId:"12"},
    groupAdmin:{_id:"2",name:"harsh"},
  },
]

const MyChats = () => {
  // const [chats,setChats] = useState([]);
  const {user,setSelectedChat,selectedChat,chats,setChats,showGroupModal,setShowGroupModal,setShowUpdateGroupModal} = UserState();
  const [loading,setLoading]= useState(false);
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true, // Set to false for 24-hour format
    });
  };

  axios.defaults.baseURL = "http://localhost:5000";
  const fetchChats = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/chat", {
        headers: { Authorization: `Bearer ${user.token}` },
       });
  
      // setChats(Array.isArray(data) ? data : []); 
      setChats(data); 
      console.log(chats);
    } catch (error) {
      console.log("Error in fetchchat:", error);
      setChats([]); 
    } finally {
      setLoading(false);
    }
  };
  
  

  useEffect(()=>{
    fetchChats();
  },[])

//setselected chat should be a global state so that when its selected i this current component , the chatbox can rerender.


return (
  <div className='lg:w-[20rem] min-w-[20rem] bg-zinc-800 border border-zinc-700 p-3 rounded-lg'>
    <div className='flex justify-between items-center'>
      <h1 className='text-lg font-medium '>My Chats</h1>
      <button onClick={() => setShowGroupModal(true)} className='px-2 py-1 border bg-zinc-700 rounded-lg border-zinc-600 text-sm'> 
        Create group
      </button>
    </div>
    <div className='flex flex-col gap-2 mt-4 overflow-y-auto max-h-[90%]'>
      {loading ? (
        <p className="text-zinc-400">Loading chats...</p> // ✅ Show loading state
      ) : (
        chats.length > 0 ? (
          chats.map((chat) => (
            <div 
              key={chat._id}
              onClick={() => { setSelectedChat(chat)}}
              className='flex items-center cursor-pointer transition-colors gap-4 p-2 bg-zinc-700 border border-zinc-600 hover:bg-zinc-600 rounded-lg'
            >
              <div className='w-9 h-9 min-w-9 bg-bloopy rounded-full'></div>
              <div className='w-full'>
                <button className={`${chat.isGroupChat&&"hover:underline"}`} onClick={()=>{chat.isGroupChat&&setShowUpdateGroupModal(true)}}>
                {chat.isGroupChat ? chat.chatName : chat.users.find((u) => u._id !== user._id)?.name || "Unknown"}                  
                </button>
                <div className='flex justify-between w-full items-end'>
                <p className='text-sm text-zinc-400 truncate max-w-[10rem]'>
                  {chat.latestMessage?.content || "No messages yet"}
                </p>
                <h1 className='text-xs text-zinc-300'>{formatTime(chat.createdAt)}</h1>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-zinc-400">No chats found</p> // ✅ Handle empty chats gracefully
        )
      )}
    </div>
  </div>
);
}

export default MyChats