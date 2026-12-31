import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import loaderImg from '../assets/images/loader_icon2.svg';
import axios from 'axios'
import { UserState } from '../context/UserContext';

const Signup = () => {

  const {user} = UserState();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errResponse, setErrResponse] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/chats');
    }
  }, [user]); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrResponse('');
  
    try {
      
      const {data} = await axios.post("/api/user",
        { name, email, password },
        {headers: {"Content-Type": "application/json",},}
      );
  
      // localStorage.setItem("userInfo", JSON.stringify(data));
      console.log("Signup successful:", data);
      setLoading(false);
      navigate("/login");
    } catch (error) {
      console.error("Error during signup:", error.response?.data?.message || error.message);
      if (error.response) {
        setErrResponse(error.response.data.message || 'Signup failed. Please try again.');
      } else if (error.request) {
        setErrResponse('Cannot connect to the server. Make sure the backend is running on http://localhost:5000.');
      } else {
        setErrResponse('An unexpected error occurred. Please try again.');
      }
      setLoading(false);
      
    }
  };
  

  return (
    <div className="min-h-screen font-nb flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
              title="Enter a valid email address"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {errResponse ? (
            <div className="mb-3 text-sm text-red-600">{errResponse}</div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className={`w-full ${loading ? 'bg-blue-600' : 'bg-blue-500'} text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition`}
          >
            {loading ? (
              <div className="flex justify-center items-center gap-3">
                Processing
                <img className="w=5 h-5 invert animate-spin" src={loaderImg} />
              </div>
            ) : (
              'Sign Up'
            )}
          </button>
        </form>
        <p className="text-sm text-gray-600 text-center mt-4">
          Already have an account?{' '}
          <Link to="/Login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
