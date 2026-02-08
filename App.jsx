import Login from "./login/Login.jsx";
import { ToastContainer} from 'react-toastify';
import React from "react";
import { Route, Routes } from "react-router-dom";
import Register from "./register/Register.jsx";
import Home from "./home/Home.jsx";
import { VerifyUser } from "../utils/VerifyUser.jsx";
import Sidebar from "./home/components/Sidebar.jsx";

function App() {

  return (
    <>
     <div className="p-2 w-screen h-screen flex items-center justify-center">
      <Routes>
        
        <Route path="/home" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route element={<VerifyUser/>}>
        <Route path="/" element={<Home/>}/>
        </Route>
      </Routes>
      <ToastContainer/>
     </div>
      
    </>
  )
}

export default App
