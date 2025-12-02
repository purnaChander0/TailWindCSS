import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";

function App() {
  return (
    <div className="flex flex-col h-screen w-full p-8 md:px-28 gap-16">
      <Navbar />
      <HeroSection />
    </div>
  );
}

export default App;
