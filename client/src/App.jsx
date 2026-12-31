import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage";
import ChatPage from "./components/ChatPage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoutes from "./components/ProtectedRoute";
import { UserContextProvider } from "./context/UserContext";
import ServerStatusBanner from "./components/ServerStatusBanner";
import axios from "axios";  // ✅ Import Axios

// ✅ Set the default base URL globally
axios.defaults.baseURL = "http://localhost:5000";

function App() {
  return (
    <>
      <UserContextProvider>
        <ServerStatusBanner />
        <Routes>
          <Route path="/" Component={HomePage} />
          <Route path="/login" Component={Login} />
          <Route path="/signup" Component={Signup} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/chats" Component={ChatPage} />
          </Route>
        </Routes>
      </UserContextProvider>
    </>
  );
}

export default App;
