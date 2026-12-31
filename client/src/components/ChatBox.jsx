import React, { useEffect, useRef, useState } from "react";
import { UserState } from "../context/UserContext";
import loader_icon from "../assets/images/loader_icon2.svg";
import axios from "axios";
import doodles_bg from "../assets/images/bg3.jpg";

const dummyMessage = [
  {
    sender: {
      _id: "67962ae9e1c375bfa8d7ec0d",
      name: "broski",
      profile_image: "yoyo",
    },
    content: "hi bro, whatsup",
    chat: "12",
  },
  {
    sender: { _id: "2", name: "broski", profile_image: "yoyo" },
    content: "Hi one, how are you",
    chat: "12",
  },
  {
    sender: { _id: "2", name: "broski", profile_image: "yoyo" },
    content: "Hi one, how are you",
    chat: "12",
  },
  {
    sender: { _id: "2", name: "broski", profile_image: "yoyo" },
    content: "Hi one, how are you",
    chat: "12",
  },
  {
    sender: {
      _id: "67962ae9e1c375bfa8d7ec0d",
      name: "broski",
      profile_image: "yoyo",
    },
    content: "hi bro, whatsup",
    chat: "12",
  },
  {
    sender: {
      _id: "67962ae9e1c375bfa8d7ec0d",
      name: "broski",
      profile_image: "yoyo",
    },
    content: "hi bro, whatsup",
    chat: "12",
  },
  {
    sender: {
      _id: "67962ae9e1c375bfa8d7ec0d",
      name: "broski",
      profile_image: "yoyo",
    },
    content: "hi bro, whatsup",
    chat: "12",
  },
];
import io from 'socket.io-client'
const ENDPOINT = "http://localhost:5000";
var socket,selectedChatCompare;

const ChatBox = () => {
  const messagesEndRef = useRef(null);
  const { user, selectedChat, setShowUpdateGroupModal,notification, setNotification } = UserState();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [socketConnected, setSocketConnected] = useState(false);
  const [typing, setTyping] = useState(false)
  const [isTyping, setIsTyping] = useState(false)


  axios.defaults.baseURL = "http://localhost:5000";

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true, // Set to false for 24-hour format
    });
  };

  useEffect(()=>{
    socket = io(ENDPOINT);
    socket.emit("setup",user);
    socket.on("connected",()=>setSocketConnected(true));
    socket.on("typing",()=>setIsTyping(true));
    socket.on("stop typing",()=>setIsTyping(false));
    // socket.
  },[]);

  const fetchMessages = async () => {
    if (!selectedChat) return;
    setLoading(true);
    try {
      // console.log(selectedChat);
      const { data } = await axios.get(`/api/message/${selectedChat._id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      setMessages(data);
      setLoading(false);
      socket.emit('join chat',selectedChat._id)
      // setMessages(dummyMessage);
      // console.log(messages)
    } catch (error) {
      console.log("Error in fetchchat:", error);
      // setChats([]);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return;
      socket.emit('stop typing',selectedChat._id)
    try {
      const { data } = await axios.post(
        `/api/message`,
        { content: newMessage, chatId: selectedChat._id },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      
      socket.emit("new message",data);
      setMessages([...messages, data]);

      setNewMessage("");
    } catch (error) {
      console.log("Error sending message:", error);
    }
  };

  const typingHandler = (e) => {
    setNewMessage(e.target.value);

    if (!socketConnected) return;

    if (!typing) {
      setTyping(true);
      socket.emit("typing", selectedChat._id);
    }

    let lastTypingTime = new Date().getTime();
    var timerLength = 2000;
    setTimeout(() => {
      var timeNow = new Date().getTime();
      var timeDiff = timeNow - lastTypingTime;
      if (timeDiff >= timerLength && typing) {
        socket.emit("stop typing", selectedChat._id);
        setTyping(false);
      }
    }, timerLength);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  useEffect(() => {
    fetchMessages();
    selectedChatCompare = selectedChat;
  }, [selectedChat]);

  useEffect(() => {
    socket.on("message recieved",(newMessageRecieved)=>{
      if(!selectedChatCompare|| selectedChatCompare._id !==newMessageRecieved.chat._id){
        //give noti
        if(!notification.includes(newMessageRecieved)){
          setNotification([newMessageRecieved,...notification]);
          console.log("here",notification)
        }
      }else{
        setMessages([...messages,newMessageRecieved]);
      }
    })
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      // style={{ backgroundImage: `url(${doodles_bg})`,backgroundBlendMode:"multiply"}}
      className={`bg-zinc-800 md:relative w-full overflow-hidden rounded-lg h-[85vh]  mb-20 md:mb-0`}
    >
      {selectedChat && (
        <>
          <div className="px-5 py-2 flex items-center gap-2 bg-zinc-700">
            <div className="w-6 h-6 rounded-full bg-bloopy"></div>
            <div
              className="text-lg hover:underline cursor-pointer"
              onClick={() => setShowUpdateGroupModal(true)}
            >
              {selectedChat.isGroupChat
                ? selectedChat.chatName
                : selectedChat.users.find((u) => u._id !== user._id)?.name ||
                  "Unknown"}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center my-4">
              <img
                className="w-7 h-7 animate-spin"
                src={loader_icon}
                alt="Loading"
              />
            </div>
          ) : (
            <div className="px-5 flex flex-col gap-3 h-[77.3%]  overflow-y-auto custom-scrollbar pb-2  pt-4">
              {messages.map((message, index) => {
                const prevMessage = messages[index - 1];
                const prevDate = prevMessage
                  ? new Date(prevMessage.createdAt).toDateString()
                  : null;
                const currDate = new Date(message.createdAt).toDateString();
                const showDate = prevDate !== currDate;

                return (
                  <React.Fragment key={message._id}>
                    {showDate && (
                      <div className="text-center text-xs text-zinc-400 my-2">
                        {currDate}
                      </div>
                    )}
                    <div
                      className={`flex max-w-[82%] items-top gap-2 
          ${
            user._id === message.sender._id
              ? "self-end text-right"
              : "text-left self-start"
          }`}
                    >
                      {user._id !== message.sender._id && (
                        <div className="w-7 h-7 bg-bloopy rounded-full"></div>
                      )}
                      <p className="border border-zinc-600 text-zinc-200 px-4 py-1 bg-zinc-700 rounded-lg flex flex-col">
                        {user._id !== message.sender._id && (
                          <span className="text-sm text-green-500">
                            {message.sender.name}
                          </span>
                        )}
                        {message.content}
                        <span
                          className={`text-xs text-zinc-400
              ${user._id === message.sender._id ? "text-right" : "text-left"}`}
                        >
                          {formatTime(message.createdAt)}
                        </span>
                      </p>
                    </div>
                  </React.Fragment>
                );
              })}

              
              {isTyping&&<div className="flex items-center gap-2 mb-20">
                <div className="w-7 h-7 bg-bloopy rounded-full"></div>

                <div className="border bg-zinc-700 border-zinc-600 px-4 flex gap-1 py-2 rounded-lg">
                  <div className="rounded-full w-3 h-3 bg-zinc-200 animate-pulse"></div>
                  <div className="rounded-full w-3 h-3 bg-zinc-400 animate-pulse"></div>
                  <div className="rounded-full w-3 h-3 bg-zinc-200 animate-pulse"></div>
                  </div>
                </div>
                }
                <div ref={messagesEndRef} />
            </div>
          )}
        </>
      )}

      <div className="md:absolute px-4 right-0 md:bottom-5 w-full  md:px-5 bottom-3 fixed z-20">
        <input
          value={newMessage}
          onChange={typingHandler}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="bg-zinc-700 rounded-lg w-full  outline-none md:px-7 px-3 py-4"
        />
        <div className="absolute bottom-0 right-0  flex justify-end px-8 items-center h-full ">
          <button
            onClick={sendMessage}
            className="px-2 py-1 rounded-lg border border-zinc-900 bg-zinc-900 hover:bg-bloopy"
          >
            send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
