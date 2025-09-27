// Layout.js
import React from "react";
import Sidebar from "./SideBar";
import Header from "./Header";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

export default function Layout() {
  const location = useLocation();
  const isRootPath = location.pathname === "/layout";
  const {darkMode} = useSelector((state)=>state.ui)

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? `bg-gray-900` : 'bg-slate-50'}  p-2`}>
      {/* Sidebar */}
      <div className="fixed top-0 left-0 w-64 h-screen m-0">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 ml-64 flex flex-col ">
        {/* Header */}
        <Header />

        <div className={`flex-1 mt-20 p-6  ${darkMode ? `bg-gray-800` : 'bg-white'} rounded-xl overflow-auto m-2 shadow-lg`}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
