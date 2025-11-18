import React, { useState, useEffect, useRef } from "react";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Notification from "@mui/icons-material/NotificationsNoneRounded";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");
  const profileImg = localStorage.getItem("profileImage");
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoggedIn) {
    return (
      <div className="w-full shadow-sm">
        <div className="bg-white py-3 container w-[1200px] mx-auto flex justify-between items-center">
          <div
            className="flex gap-[7px] items-center cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="overflow-hidden w-[43px] h-[43px] rounded-full bg-[#3DCBB1] text-white font-black text-center text-[38.71px] leading-[50.8px]">
              m
            </div>
            <h1 className="font-extrabold text-[17.79px]">MyCourse.io</h1>
          </div>

          <div className="flex items-center h-full gap-1 cursor-pointer">
            <p>Browse</p>
            <KeyboardArrowDownIcon className="pt-1" />
          </div>

          <div className="relative w-[400px] h-[37px]">
            <input
              type="text"
              placeholder="Search for course"
              className="w-full border-[1px] border-gray-300 focus:outline-none rounded-md py-2.5 pl-4 pr-10 bg-[#F9F9F9E5]"
              onFocus={() => navigate("/search")}
            />
            <span className="absolute right-3 top-2.5 text-gray-500">
              <SearchIcon />
            </span>
          </div>

          <p className="font-normal text-[16px] hover:underline cursor-pointer">
            Become Instructor
          </p>

          <div className="flex gap-5 items-center">

            <ShoppingCartIcon className="cursor-pointer" />
            <Notification className="cursor-pointer" />

            <div className="relative" ref={dropdownRef}>
              <div
                className="w-9 h-9 rounded-full cursor-pointer overflow-hidden bg-black"
                onClick={() => setOpen(!open)}
              >
                {profileImg && (
                  <img src={profileImg} className="w-full h-full object-cover" />
                )}
              </div>

              {open && (
                <div className="w-[267px] h-[350px] bg-white z-10 absolute top-[63px] right-0 rounded shadow-md">
                  <div className="absolute bg-white w-4 h-4 right-[10px] top-[-8px] rotate-[45deg]"></div>

                  <div className="container w-[235px] mx-auto pt-4">
                    <div>
                      <h1 className="font-normal text-[16px] leading-[24px] text-black">
                        Jonathan Doe
                      </h1>
                      <p className="font-normal text-sm leading-[18px] tracking-normal text-[#1B1B1B99]">
                        doe.jonathan@email.com
                      </p>
                    </div>

                    <div className="w-full h-[1px] bg-[#EEEEEE] my-3"></div>

                    <div className="flex flex-col items-start gap-3.5">
                      <button className="text-sm cursor-pointer hover:text-white w-full text-start hover:bg-gray-400 rounded-sm py-1 px-1">My Courses</button>
                      <button className="text-sm cursor-pointer hover:text-white w-full text-start hover:bg-gray-400 rounded-sm py-1 px-1">My Cart</button>
                      <button className="text-sm cursor-pointer hover:text-white w-full text-start hover:bg-gray-400 rounded-sm py-1 px-1">Wishlist</button>
                    </div>

                    <div className="w-full h-[1px] bg-[#EEEEEE] my-3"></div>

                    <div className="flex flex-col items-start gap-3.5">
                      <button className="text-sm cursor-pointer hover:text-white w-full text-start hover:bg-gray-400 rounded-sm py-1 px-1">Notifications</button>
                      <button className="text-sm cursor-pointer hover:text-white w-full text-start hover:bg-gray-400 rounded-sm py-1 px-1" onClick={() => navigate("/profile")}>Account Settings</button>
                    </div>

                    <div className="w-full h-[1px] bg-[#EEEEEE] my-2.5"></div>

                    <button className="text-sm text-[#FE416D] cursor-pointer w-full text-start hover:bg-gray-100 rounded-sm py-1 px-1">Logout</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full shadow-sm">
      <div className="bg-white py-3 container w-[1200px] mx-auto flex justify-between">
        <div
          className="flex gap-[7px] items-center cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <div className="overflow-hidden w-[43px] h-[43px] rounded-full bg-[#3DCBB1] text-white font-black text-[38.71px] text-center leading-[50.8px]">
            m
          </div>
          <h1 className="font-extrabold text-[17.79px]">MyCourse.io</h1>
        </div>

        <div className="relative w-[400px] h-[37px]">
          <input
            type="text"
            placeholder="Search for course"
            className="w-full border-[1px] border-gray-300 focus:outline-none rounded-md py-2.5 pl-4 pr-10 bg-[#F9F9F9E5]"
            onFocus={() => navigate("/search")}
          />
          <span className="absolute right-3 top-2.5 text-gray-500">
            <SearchIcon />
          </span>
        </div>

        <div className="flex gap-5 items-center">
          <ShoppingCartIcon />

          <button
            className="rounded-[12px] py-2 px-4 border font-bold text-[12px]"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="rounded-[12px] py-2 px-4 text-white bg-[#3DCBB1] font-bold text-[12px]"
            onClick={() => navigate("/sign-up")}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
