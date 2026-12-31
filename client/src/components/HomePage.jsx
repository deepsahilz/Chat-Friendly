import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserState } from '../context/UserContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = UserState(); 
  // console.log("from home",user);

  useEffect(() => {
    if (user) {
      navigate("/chats"); 
    }
  }, [user]); 

  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Chat App</h1>
      <div className="flex space-x-4">
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/signup")}
          className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition"
        >
          Signup
        </button>
      </div>
    </div>
  );
};

export default HomePage;
