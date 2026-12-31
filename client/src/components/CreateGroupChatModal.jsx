import { useEffect, useRef, useState } from "react";
import { UserState } from "../context/UserContext";
import axios from "axios";

export default function CreateGroupChatModal() {
    const [chatName, setChatName] = useState("");
    const [search, setSearch] = useState("");
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user, showGroupModal, setShowGroupModal, setChats, chats } = UserState();
    const inputRef = useRef(null); // For auto-focus

    // Auto-focus on chat name input when modal opens
    useEffect(() => {
        if (showGroupModal) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [showGroupModal]);

    // Handle user search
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

    // Add user to group (Limit to 5 users)
    const addUser = (userToAdd) => {
        if (selectedUsers.length >= 5) {
            alert("You can only add up to 5 users!");
            return;
        }
        if (!selectedUsers.find((u) => u._id === userToAdd._id)) {
            setSelectedUsers([...selectedUsers, userToAdd]);
        }
        setSearch("");
    };

    // Remove user from group
    const removeUser = (id) => {
        setSelectedUsers(selectedUsers.filter((user) => user._id !== id));
    };

    // Create group chat
    const handleSubmit = async () => {
        if (!chatName || selectedUsers.length === 0) {
            alert("Please enter a chat name and add at least one user.");
            return;
        }

        setLoading(true);
        try {
            const { data } = await axios.post(
                `/api/chat/group`,
                {
                    name: chatName,
                    users: JSON.stringify(selectedUsers.map((u) => u._id)),
                },
                { headers: { Authorization: `Bearer ${user.token}` } }
            );
            // setChats([data, ...chats]);
            console.log("hi");
            setShowGroupModal(false);
            setChatName("");
            setSelectedUsers([]);
            alert("Group chat created successfully!");
        } catch (error) {
            console.log(error)
            alert("Failed to create group chat!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 flex z-[20] items-center justify-center backdrop-blur-sm bg-black bg-opacity-50">
            <div className="bg-zinc-900 text-white border animate-popping border-zinc-800 w-96 p-6 rounded-lg shadow-lg">
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Create Group Chat</h2>
                    <button onClick={() => setShowGroupModal(false)} className="text-zinc-400 hover:text-white">&times;</button>
                </div>

                {/* Chat Name Input */}
                <input 
                    ref={inputRef}
                    type="text" 
                    placeholder="Chat Name" 
                    value={chatName} 
                    onChange={(e) => setChatName(e.target.value)} 
                    className="w-full p-2 bg-zinc-800 text-white border border-zinc-700 rounded-md focus:ring-2 focus:ring-blue-500 mb-3"
                />

                {/* User Search Input */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full p-2 bg-zinc-800 text-white border border-zinc-700 rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                    {/* Search Results */}
                    {search && (
                        <div className="absolute w-full bg-zinc-800 border border-zinc-700 rounded-md mt-1 max-h-40 overflow-y-auto">
                            {searchResults.length > 0 ? (
                                searchResults.slice(0, 5).map((user) => (
                                    <div
                                        key={user._id}
                                        className="px-3 py-2 hover:bg-zinc-700 cursor-pointer"
                                        onClick={() => addUser(user)}
                                    >
                                        {user.name}
                                    </div>
                                ))
                            ) : (
                                <p className="p-3 text-sm text-zinc-400">No users found</p>
                            )}
                        </div>
                    )}
                </div>

                {/* Selected Users */}
                <div className="flex flex-wrap gap-2 mt-3">
                    {selectedUsers.map((user) => (
                        <div key={user._id} className="bg-zinc-800 px-3 py-1 flex items-center rounded-lg">
                            <span>{user.name}</span>
                            <button onClick={() => removeUser(user._id)} className="ml-2 text-red-400 hover:text-red-500">&times;</button>
                        </div>
                    ))}
                </div>

                {/* Create Button with Loading State */}
                <button 
                    onClick={handleSubmit} 
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-500 py-2 rounded-md font-semibold flex justify-center"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create"}
                </button>
            </div>
        </div>
    );
}
