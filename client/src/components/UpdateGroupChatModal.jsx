import { useEffect, useRef, useState } from "react";
import { UserState } from "../context/UserContext";
import axios from "axios";

export default function UpdateGroupChatModal() {
    const [search, setSearch] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user,setChats, chats, selectedChat, setShowUpdateGroupModal,showUpdateGroupModal } = UserState();
    const [chatName, setChatName] = useState(selectedChat.chatName);
    const inputRef = useRef(null);
    axios.defaults.baseURL = "http://localhost:5000";

    useEffect(() => {
        if (showUpdateGroupModal) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [showUpdateGroupModal]);

    console.log(selectedChat)

    const handleSearch = async (query) => {
        setSearch(query);
        if (!query) return setSearchResults([]);

        try {
            const { data } = await axios.get(`/api/user?search=${query}`, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            setSearchResults(data);
        } catch (error) {
            console.log("Search error:", error);
        }
    };

    const handleRename = async () => {
    if (!selectedChat || !chatName || chatName === selectedChat.chatName) return;

    try {
        setLoading(true);
        await axios.put(`/api/chat/rename`, { chatId: selectedChat._id, chatName }, {
            headers: { Authorization: `Bearer ${user.token}` },
        });
        selectedChat.chatName = chatName;

        setChats((prevChats) =>
            prevChats ? prevChats.map(c => (c._id === selectedChat._id ? { ...c, chatName } : c)) : []
        );

        setShowUpdateGroupModal(false);
    } catch (error) {
        console.log(error);
    } finally {
        setLoading(false);
    }
};

    const handleAddUser = async (userToAdd) => {
        if (selectedChat.users.find(u => u._id === userToAdd._id)) return;
        try {
            setLoading(true);
            await axios.put(`/api/chat/groupadd`, { chatId: selectedChat._id, userId: userToAdd._id }, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            selectedChat.users.push(userToAdd);
            setChats([...chats]);
            setSearch("");
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleRemoveUser = async (userId) => {
        if (selectedChat.groupAdmin._id !== user._id) return alert("Only admin can remove users!");
        try {
            setLoading(true);
            await axios.put(`/api/chat/groupremove`, { chatId: selectedChat._id, userId }, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            selectedChat.users = selectedChat.users.filter(user => user._id !== userId);
            setChats([...chats]);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 flex z-[20] items-center justify-center backdrop-blur-sm bg-black bg-opacity-50">
            <div className="bg-zinc-900 text-white border animate-popping border-zinc-800 w-96 p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Update Group Chat</h2>
                    <button onClick={() => setShowUpdateGroupModal(false)} className="text-zinc-400 hover:text-white">&times;</button>
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    value={chatName}
                    onChange={(e) => setChatName(e.target.value)}
                    className="w-full p-2 bg-zinc-800 text-white border border-zinc-700 rounded-md focus:ring-2 focus:ring-blue-500 mb-3"
                />
                <button onClick={()=>handleRename()} className="w-full mb-3 bg-blue-600 hover:bg-blue-500 py-2 rounded-md font-semibold">
                    Rename
                </button>
                <div className="relative">
                <input
                    type="text"
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full p-2 bg-zinc-800 text-white border border-zinc-700 rounded-md focus:ring-2 focus:ring-blue-500"
                />
                {search && (
                    <div className="absolute w-full bg-zinc-800 border border-zinc-700 rounded-md mt-1 max-h-40 overflow-y-auto">
                        {searchResults.length > 0 ? (
                            searchResults.slice(0, 5).map((user) => (
                                <div key={user._id} className="px-3 py-2 hover:bg-zinc-700 cursor-pointer" onClick={() => handleAddUser(user)}>
                                    {user.name}
                                </div>
                            ))
                        ) : (
                            <p className="p-3 text-sm text-zinc-400">No users found</p>
                        )}
                    </div>
                )}
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                    {selectedChat.users.map((user) => (
                        <div key={user._id} className="bg-zinc-800 px-3 py-1 flex items-center rounded-lg">
                            <span>{user.name}</span>
                            {selectedChat.groupAdmin._id === user._id ? (
                                <span className="ml-2 text-sm text-green-400 -mb-[2px]">Admin</span>
                            ) : (
                                <button onClick={() => handleRemoveUser(user._id)} className="ml-2 text-red-400 hover:text-red-500">&times;</button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
