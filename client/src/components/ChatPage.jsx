import React, { useEffect, useState } from 'react'
import axios from 'axios'
import SearchModal from './SearchModal'
import MyChats from './MyChats'
import ChatBox from './ChatBox'
import { useNavigate } from 'react-router-dom'
import { UserState } from '../context/UserContext'
import CreateGroupChatModal from './CreateGroupChatModal'
import UpdateGroupChatModal from './UpdateGroupChatModal'


const ChatPage = () => {

const navigate = useNavigate();
const {user,setUser,showGroupModal,showUpdateGroupModal, setShowUpdateGroupModal,notification, setNotification} = UserState();
const [showMenu,setShowMenu]=useState(false);
const [showSearch,setShowSearch]=useState(false);
// console.log("from chatpage",user);

const handleLogout=()=>{
  localStorage.removeItem("userInfo");
  setUser('');
  navigate("/")
}

  return (
    <div className='w-full min-h-[100vh] h-full bg-zinc-900 text-zinc-100 font-nb'>
      <div className='w-full sticky z-10 bg-zinc-800 flex justify-between items-center px-4 md:px-7  py-2'>
        <div className='flex gap-7 justify-center items-center'>

          <h1 className='font-semibold font-rejouice tracking-wider text-[21px] leading-none -mb-1'>ChatBro.<span className='text-sm ml-1'>co</span></h1>
          <div onClick={()=>{setShowSearch(true)}} className={`cursor-pointer text-zinc-300 hover:text-white`}>
          Search
          </div>
            
        </div>
        <div className='flex gap-2'>
          {notification&&<div>n</div>}
          <div onClick={()=>{setShowMenu(!showMenu)}} className='flex relative gap-2 bg-zinc-700 border border-zinc-600 rounded-lg px-4 py-1 items-center cursor-pointer'>

            <div className='bg-bloopy w-[25px] h-[25px] rounded-full'/>
            {user?(<h1>{user.name}</h1>):"..."}
            <h1 className={`rotate-90 text-xl text-zinc-400 font-mono mt-[2px] pointer-events-none`}>{showMenu ? '<' : '>'}</h1>
            {showMenu&&<div className='bg-zinc-700 absolute text-zinc-200 border border-zinc-500 rounded-lg w-[9rem] flex flex-col  top-[42px] shadow-lg right-0 justify-start items-start p-1'>
              <h1 className='mx-3 border-b border-zinc-600 py-1'>My Profile</h1>
              <button onClick={handleLogout} className=' mx-3 py-1'>Log out</button>
              </div>}
          </div>
        </div>
      
      </div>
      
      <div className='flex flex-col md:flex-row h-auto md:h-[87vh] relative gap-7 md:gap-3 mx-4  md:mx-7 pt-5'>
        <MyChats/>
        <ChatBox/>
      </div>
      
      {/* {showSearch&&<div className='bg-black absolute top-0 opacity-40 w-full h-full '></div>} */}
      {showSearch&&<SearchModal setShowSearch={setShowSearch}/>}
      {showGroupModal&&<CreateGroupChatModal></CreateGroupChatModal>}
      {showUpdateGroupModal&&<UpdateGroupChatModal></UpdateGroupChatModal>}
    </div>
  )
}

export default ChatPage