import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserState } from '../context/UserContext';

const Login = () => {
  const navigate = useNavigate();
  const { user } = UserState();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errResponse, setErrResponse] = useState('');
  axios.defaults.baseURL = "http://localhost:5000";

  useEffect(() => {
    if (user) {
      navigate('/chats');
    }
  }, [user]); 
  
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try{
    const { data } = await axios.post('/api/user/login',
      { email, password },
      { headers: { 'Content-Type': 'application/json' } }
    );
    console.log(data);
    localStorage.setItem('userInfo', JSON.stringify(data));
    navigate("/chats");

  } catch (error) {
    console.error('Login failed', error);
  
    if (error.response) {
      setErrResponse(error.response.data.message || 'An error occurred. Please try again later.');
    } else if (error.request) {
      setErrResponse('Cannot connect to the server. Please check your internet or try again later.');
    } else {
      setErrResponse('An unexpected error occurred. Please try again.');
    }
  }finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen font-nb flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {errResponse?(<div className='text-red-500'>{errResponse}</div>):null}

          <button
            type="submit"
            className={`w-full ${loading ? 'bg-blue-600' : 'bg-blue-500'} text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition`}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Login'}
          </button>
        </form>
        <p className="text-sm text-gray-600 text-center mt-4">
          Don't have an account?{' '}
          <Link to="/Signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
