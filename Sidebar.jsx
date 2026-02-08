
import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { BiLogOutCircle } from "react-icons/bi";
import useConversation from "../../Zustans/useConversation";


const Sidebar = () => {

    const navigate = useNavigate();
    const { authUser , setAuthUser } = useAuth();
    const [searchInput, setSearchInput] = useState('');
    const [searchUser, setSearchuser] = useState([]);
    const [chatUser, setchatUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const { messages, selectedConversation, setSelectedConversation } = useConversation();

    //show user with u chatted
    useEffect(() => {
        const chatUserHandler = async () => {
            setLoading(true)
            try {
                const chatters = await axios.get(`/api/user/currentchatters`)
                const data = chatters.data;
                if (data.success === false) {
                    setLoading(false)
                    console.log(data.message);
                }
                setLoading(false)
                setchatUser(data)
            }
            catch (error) {
                setLoading(false)
                console.log(error);
            }
        }
        chatUserHandler()
    }, [])
    console.log(chatUser);

    // show user from search result
    const handelSearchSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)
        try {
            const search = await axios.get(`/api/user/search?search=${searchInput}`);
            const data = search.data;
            if (data.success === false) {
                setLoading(false)
                console.log(data.message);
            }
            setLoading(false)
            if (data.length === 0) {
                toast.info("User not found!!")
            } else {
                setSearchuser(data)
            }
        }
        catch (error) {
            setLoading(false)
            console.log(error);
        }
    }

      //show which user is selected
    const handelUserClick = (user) => {
        setSelectedConversation(user);
        setSelectedUserId(user._id)
    }

     //back  from search result
    const handSearchback = () => {
        setSearchuser([])
        setSearchInput('')
    }
    
    // user lougout
    const handelLogOut =async () => {

        const logout = window.prompt("type 'UserName' To LOGOUT");
        if(logout === authUser.username){
             setLoading(true)
        try {
            const logout = await axios.post('/api/auth/logout')
            const data = logout.data;
            if (data?.success === false) {
                setLoading(false)
                console.log(data.message);
            }
            toast.info(data.message)
            localStorage.removeItem('chatapp')
            setAuthUser(null)
            setLoading(false)
            navigate('/login')
        }
        catch(error){
           setLoading(false)
           console.log(error)
        }

        }else{
            toast.info("LogOut Cancelled")
        }


    }

  

    return (
        <div className="h-full w-auto px-1">
            <div className="flex justify-between gap-2">
                <form onSubmit={handelSearchSubmit} className="w-auto flex items-center justify-between bg-white rounded-full">
                    <input
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        type="text"
                        className="px-4 w-auto bg-transparent outline-none rounded-full"
                        placeholder="search user"
                    />
                    <button className="btn btn-circle bg-sky-700 hover:bg-gray-950"><FaSearch /></button>
                </form>
                <img
                    onClick={() => navigate(`/profile/${authUser?._id}`)}
                    src={authUser?.profilepic} className="self-center h-12 w-12 hover:scale-110 cursor-pointer" />
            </div>
            <div className="divider px-3"></div>
            {searchUser?.length > 0 ? (
                <>
                    <div className="min-h-[70%] max-h-[80%] m overflow-y-auto scrollbar">
                        <div className="w-auto">
                            {searchUser.map((user, index) =>
                                <div key={user._id}>
                                    <div onClick={() => handelUserClick(user)}
                                        className={`flex gap-3 items-center rounded p-2 py-1 cursor-pointer
                                        ${selectedUserId === user?._id ? 'bg-sky-500' : ''}`}>
                                        <div className="avatar">
                                            <div className="w-12 rounded-full h-12">
                                                <img src={user.profilepic} alt='user.img' />
                                            </div>
                                        </div>
                                        <div className="flex flex-col flex-1">
                                            <p className="font-bold text-gray-950">{user.username}</p>
                                        </div>
                                    </div>
                                    <div className="divider divide-solid px-6 h-[1px]"></div>     //
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="mt-auto px-1 flex">
                        <button onClick={handSearchback} className="bg-white rounded-full px-2 py-1 self-center"><IoArrowBack size={25} /></button>
                    </div>
                </>
            ) : (
                <>
                    <div className="min-h-[70%] max-h-[80%] m overflow-y-auto scrollbar">
                        <div className="w-auto">
                            {chatUser.length === 0 ? (
                                <>
                                    <div className="font-bold items-center flex flex-col text-xl text-yellow-500">
                                        <h1>Why are you alone !!!</h1>
                                        <h1>Search username to chat</h1>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {
                                        chatUser.map((user, index) => (
                                            <div key={user._id}>
                                                <div onClick={() => handelUserClick(user)}
                                                    className={`flex gap-3 items-center rounded p-2 py-1 cursor-pointer
                                                ${selectedUserId === user?._id ? 'bg-sky-500' : ''}`}>

                                                    <div className="avatar">
                                                        <div className="w-12 rounded-full h-12">
                                                            <img src={user.profilepic} alt='user.img' />
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col flex-1">
                                                        <p className="font-bold text-gray-950">{user.username}</p>
                                                    </div>

                                                </div>
                                                <div className="divider divide-solid px-3 h-[1px]"></div>

                                            </div>
                                        ))
                                    }
                                </>
                            )}
                        </div>
                    </div>

                    <div className="mt-auto px-1 py-1 flex">
                        <button onClick={handelLogOut} className="hover:bg-red-600 w-10 curser-pointer hover:text-white round-lg">
                            <BiLogOutCircle size={25} />
                        </button>
                        <p className="text-sm py-1">Logout</p>
                    </div>
                </>
            )}
        </div>
    )
}


export default Sidebar