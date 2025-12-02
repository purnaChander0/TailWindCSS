import React from "react";

function Navbar() {
  return (
    <nav className="m-2 flex gap-4 md:gap-0 items-center md:items-cente justify-between flex-wrap md:flex-row">
      <span className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl">
        A
      </span>
      <div className="flex items-center justify-center gap-2">
        <span className="text-gray-600 flex items-center justify-center gap-2 cursor-pointer hover:text-blue-400">
          <img src="/assets/home-icon.svg" alt="" className="h-10 w-8" />
          <span className="py-2 font-medium text-xl">Home</span>
        </span>{" "}
        <span className="flex items-center text-gray-600 justify-center gap-2 cursor-pointer hover:text-blue-400">
          <img src="/assets/user-icon.svg" alt="" className="h-10 w-8" />
          <span className="py-2 font-medium text-xl">About Me</span>
        </span>{" "}
        <span className="text-gray-600 flex items-center justify-center gap-2 cursor-pointer hover:text-blue-400">
          <img src="/assets/phone-icon.svg" alt="" className="h-10 w-8" />
          <span className="py-2 font-medium text-xl">Contact Me</span>
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
