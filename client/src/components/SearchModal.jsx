import axios from 'axios';
import React, { useState } from 'react';
import { UserState } from '../context/UserContext';
import searchIcon from '../assets/images/searchIcon.svg'

const SearchModal = ({setShowSearch}) => {
  const { user,selectedChat,setSelectedChat } = UserState();
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState([]);
  const [search, setSearch] = useState("");
  const [searched, setSearched] = useState(false); 

  axios.defaults.baseURL = "http://localhost:5000";

  const handleSearch = async() => {
    if (search.trim() === "") return; 
    setSearched(true); 
    
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/user?search=${search}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      console.log("brooo Error:", error);
    }
  };

  const accessChat=async(userId)=>{
    console.log(userId);
    try {
      // setLoading(true);
      const { data } = await axios.post(`/api/chat`,{userId} ,{
      headers: { Authorization: `Bearer ${user.token}` },});
      console.log(data);
      setSelectedChat(data);
      }catch(error){
        console.log("brooo Error in accesschat:", error);
      }
  };

  return (
    <div className='absolute z-20 inset-0 flex items-center justify-center backdrop-blur-sm bg-black bg-opacity-50'>
      <div className='bg-zinc-800 w-[20rem] md:w-[25rem] mt-20  border-zinc-700 animate-popping  shadow-lg border top-5 rounded-lg absolute '>

        <div className='flex gap-3 mb-5 m-3 justify-center'>
          <div className='w-full  bg-zinc-900 h-[2.7rem] relative rounded-lg'>

          <input
            className=' w-[85%]  absolute bg-transparent outline-none h-[2.7rem] px-4 py-2 '
            placeholder='Search...'
            value={search}
            onChange={(e) => {setSearch(e.target.value);setSearched(false)}}
            />
            <button onClick={handleSearch} className='absolute right-[6px] top-[5px] transition-colors hover:bg-bloopy rounded-full p-[7px] w-12  '><img className='w-[18px] mx-auto h-[18px] invert' src={searchIcon}/></button>
          </div>
          <button onClick={() => setShowSearch(false) } className='text-[24px]  transition-colors hover:text-red-500 -mt-1'>&times;</button>
        </div>

        {/* {searched||<h1 className='text-center text-zinc-300 text-sm mt-5'>"Type something to Search"</h1>} */}

        {loading ? (
          <div className='h-[10rem] mx-4'>
          <div className='bg-zinc-600 w-full  h-[3.6rem] rounded-lg animate-pulse border border-zinc-500'></div>
          </div>
        ) : (
          <>
            {searched && searchResult.length === 0 ? (
              <div className='text-center text-zinc-300 mt-5 mb-5'>
                No results for "<span className='font-bold'>{search}</span>"
              </div>
            ) : (
              <div className='flex flex-col gap-2 px-3 overflow-y-auto h-[50vh] md:h-[16rem] pb-5'>
              {searchResult?.map((user) => (
                <div
                  key={user._id}
                  onClick={()=>{accessChat(user._id);setShowSearch(false);}}
                  className='bg-zinc-600 hover:bg-zinc-500 border border-zinc-500 flex gap-2 items-center rounded-lg px-3 py-2 cursor-pointer'
                >
                  <div className='bg-bloopy w-10 h-10 rounded-full'></div>
                  <div>
                    <h1 className='leading-none text-lg mb-[3px]'>{user.name}</h1>
                    <h1 className='text-zinc-300 text-sm leading-none'>{user.email}</h1>
                  </div>
                </div>
              ))}
              </div>)}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchModal;
