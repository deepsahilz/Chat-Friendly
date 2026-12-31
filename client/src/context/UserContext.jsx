import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext({});

export const UserContextProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [selectedChat, setSelectedChat] = useState();
    const [loading, setLoading] = useState(true);
    const [showGroupModal, setShowGroupModal] = useState(false);
    const [chats,setChats] = useState([])
    const [showUpdateGroupModal, setShowUpdateGroupModal] = useState(false);
    const [notification, setNotification] = useState([null])
    
    useEffect(() => {
        const storedUser = localStorage.getItem("userInfo");
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
            } catch (error) {
                console.error("Error parsing user data:", error);
            }
        }
        setLoading(false); 

    }, [navigate]);

    return (
        <UserContext.Provider value={{ user, setUser,chats,setChats,notification, setNotification ,selectedChat,setSelectedChat,showGroupModal,setShowGroupModal,showUpdateGroupModal, setShowUpdateGroupModal}}>
            {!loading ? children : <p>Loading...</p>} 
              </UserContext.Provider>
    );
};

export const UserState = () => {
    return useContext(UserContext);
}
