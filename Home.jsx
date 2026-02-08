import ReactDOM from 'react-dom/client'
import { useAuth } from '../context/AuthContext';
import Sidebar from './components/Sidebar';
import MessageContainer from './components/MessageContainer';
import { useState } from 'react';

const Home = () => {
    
    const { authUser } = useAuth();
    const [selectedUser , setSelectedUser] = useState(null);
    const [isSidebarVisible , setIsSidebarVisible] = useState(true);


    const handelUserSelect=(user)=>{
        setSelectedUser(user);
        setIsSidebarVisible(false);

    }
    const handelShowSidebar=()=>{
        setIsSidebarVisible(true);
        setSelectedUser(null);

    }
    return (
      
        <div className='flex justify-between min-w-full md:min-w-[500px] md:max-w-[65%] px-2 h-[955]
        md:h-full rounded-xl shadow-lg bg-gray-400 bg-clip-padding backdrop-filter backdrop-blue-lg bg-opacity-0'>

            <div className={`w-fully py-2 md:flex ${isSidebarVisible ? '' : 'hidden'}`}>
                <Sidebar onSelectUser={handelUserSelect}/>
            </div>

            <div className={`divider divider-horizontal px-3 md:flex ${isSidebarVisible ? '' : 'hidden'} ${selectedUser ? '' : 'hidden'}`}></div>

            <div className={`flex-auto ${selectedUser ? '' : 'hidden md:flex'}`}>
                <MessageContainer onBackUser={handelShowSidebar}/>
            </div>

        </div>


    )
}

export default Home;