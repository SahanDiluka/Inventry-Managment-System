// Header.js
// Header.js
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleDark } from "../actions/uiAction";
import { loadUserFromStorage } from "../actions/authAction";
import {
  FiPackage,
  FiMoon,
  FiLogOut,
  FiClock,
  FiCalendar,
  FiSun,
} from "react-icons/fi";

export default function Header() {
  const dispatch = useDispatch();
  const [currentTime, setCurrentTime] = useState(new Date());

  const { darkMode } = useSelector((state) => state.ui);
  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(()=>{
    dispatch(loadUserFromStorage());
  },[])

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      className={`fixed top-2 left-68 right-4  p-4 shadow-lg rounded-xl z-50 flex items-center justify-between  ${
        darkMode ? ` bg-gray-800` : `bg-white`
      }`}
    >
      {/* Left Section */}
      <div className="flex items-center space-x-3">
        <FiPackage
          className={`w-6 h-6 font-bold ${
            darkMode ? `text-green-300` : `text-green-800`
          }`}
        />
        <h1
          className={`text-lg font-bold text-left  ${
            darkMode ? `text-green-300` : `text-green-800`
          }`}
        >
          Inventory Management System
        </h1>
      </div>

      <div className="flex flex-row">
        <div className="flex items-center space-x-3">
          <div className="flex items-center mr-3 space-x-2 bg-green-100 px-3 py-2 rounded-lg text-green-700 font-semibold">
            <span>
              #{auth.id} {auth.username}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3  mr-4">
          <div className="flex items-center space-x-2 bg-green-100 px-3 py-2 rounded-lg text-green-700 font-semibold">
            <FiCalendar className="w-5 h-5" />
            <span>{formatDate(currentTime)}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-green-100 px-3 py-2 rounded-lg text-green-700 font-semibold">
            <FiClock className="w-5 h-5" />
            <span>{formatTime(currentTime)}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            className="p-1 pr-2 flex flex-row bg-green-600 font-semibold ml-2 mr-2 text-white rounded-lg hover:bg-green-700"
            onClick={() => {
              dispatch(toggleDark());
            }}
          >
            {darkMode ? (
              <><FiSun className="w-5 h-5 mt-0.5 mr-1 " /> <span>Light</span></>
            ) : (
              <><FiMoon className="w-5 h-5 mt-0.5 mr-1 " /> <span>Dark</span></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
