// Sidebar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../actions/authAction";
import { useNavigate } from 'react-router-dom';
import {
  FiLogOut,
  FiMenu,
  FiHome,
  FiPackage,
  FiSettings,
  FiTrendingUp,
  FiBox,
  FiUsers,
} from "react-icons/fi";

export default function Sidebar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const {darkMode} = useSelector((state)=>state.ui)
  
  const handleLogOut = ()=>{
    dispatch(logout());
    navigate("/");
  }

  const menuItems = [
    {
      name: "Dashboard",
      path: "/layout/dashboard",
      icon: <FiHome className="w-5 h-5 text-black" />,
      gradient: "from-green-400 to-green-500",
      hoverGradient: "from-green-500 to-green-600",
      activeGradient: "from-green-600 to-green-700",
    },
    {
      name: "Products",
      path: "/layout/products",
      icon: <FiPackage className="w-5 h-5 text-black" />,
      gradient: "from-green-400 to-green-500",
      hoverGradient: "from-green-500 to-green-600",
      activeGradient: "from-green-600 to-green-700",
    },
    {
      name: "Analytics",
      path: "/layout/analytics",
      icon: <FiTrendingUp className="w-5 h-5 text-black" />,
      gradient: "from-green-400 to-green-500",
      hoverGradient: "from-green-500 to-green-600",
      activeGradient: "from-green-600 to-green-700",
    },
    {
      name: "Inventory",
      path: "/layout/inventory",
      icon: <FiBox className="w-5 h-5 text-black" />,
      gradient: "from-green-400 to-green-500",
      hoverGradient: "from-green-500 to-green-600",
      activeGradient: "from-green-600 to-green-700",
    },
    {
      name: "Customers",
      path: "/layout/customers",
      icon: <FiUsers className="w-5 h-5 text-black" />,
      gradient: "from-green-400 to-green-500",
      hoverGradient: "from-green-500 to-green-600",
      activeGradient: "from-green-600 to-green-700",
    },
    {
      name: "Settings",
      path: "/layout/settings",
      icon: <FiSettings className="w-5 h-5 text-black" />,
      gradient: "from-green-400 to-green-500",
      hoverGradient: "from-green-500 to-green-600",
      activeGradient: "from-green-600 to-green-700",
    },
  ];

  return (
    <div className={`flex flex-col h-[calc(100vh-1rem)] ${darkMode ? `bg-gray-800` : `bg-gradient-to-br from-gray-50 to-gray-100`} p-4 rounded-r-xl shadow-2xl m-2 pt-2 `}>
      <div className="flex items-center justify-between space-x-3 mb-8 p-2">
        <div
          className="flex items-center justify-between ml-3 p-4 rounded-lg 
                  bg-gradient-to-r from-red-500 via-red-600 to-red-500
                  shadow-lg hover:from-red-400 hover:via-red-500 hover:to-red-600
                  transition-colors duration-300 cursor-pointer px-10 border-2 border-red-900"
          onClick={handleLogOut}
        >
          <FiLogOut className="w-6 h-6 text-white mr-2" />
          <h1 className="text-white font-bold">Logout</h1>
        </div>
      </div>

      <ul className="flex flex-col gap-3 ">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const baseClasses =
            "flex items-center space-x-3 w-full py-4 px-4 rounded-xl text-white font-semibold transition-all duration-300 transform shadow-lg";
          const hoverClasses =
            "hover:scale-105 hover:-translate-y-0.5 hover:shadow-xl";

          return (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`
                  ${baseClasses}
                  ${hoverClasses}
                  bg-gradient-to-r ${
                    isActive ? item.activeGradient : item.gradient
                  }
                  hover:bg-gradient-to-r hover:${item.hoverGradient}
                  ${
                    isActive ? "ring-2 ring-white ring-opacity-50" : ""
                  } border-2 border-green-900
                `}
              >
                <div className={`p-1.5 rounded-lg  `}>{item.icon}</div>
                <span className="flex-1 text-left text-black">{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
