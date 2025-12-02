import React from "react";

function HeroSection() {
  return (
    <div className="mt-5 flex items-center justify-center md:mt-5 md:justify-between flex-wrap">
      <div>
        <span className="text-blue-400 text-xl">Welcome to my site</span>
        <h1 className="text-5xl md:text-4xl mt-8 text-blue-500 leading-tight">
          Hi, I'm John Doe , a <br /> UI UX{" "}
          <span className="text-blue-600">Designer</span>
        </h1>
        <span className="flex md:w-[35rem] mt-8 text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae
          iusto, laborum dolorum unde ab modi ad, et veritatis tempore officiis
        </span>
        <div className="flex items-center gap-4 mt-8">
          <button className="cursor-pointer bg-blue-600 text-white py-2 px-6  text-xl rounded-md hover:bg-blue-600/80">
            Hire Me
          </button>
          <button className="text-white py-2 px-6 bg-blue-600 hover:bg-blue-600/80 rounded-md cursor-pointer text-xl">
            View Resume
          </button>
        </div>
      </div>
      <div>
        <img
          src="/assets/work.png"
          alt="heroimg"
          className="w-[25rem] h-[25rem] mt-16 md:mt-0"
        />
      </div>
    </div>
  );
}

export default HeroSection;
