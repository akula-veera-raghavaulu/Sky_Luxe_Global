"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      
      {/* Glass background */}
      <div className="backdrop-blur-md bg-black/40 border-b border-white/10">
        
        <div className="flex justify-between items-center px-6 md:px-12 py-4">

          {/* Logo */}
          <h1 className="text-white text-xl font-bold tracking-wide">
            Sky Luxe Global ✈️
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 text-sm text-gray-200">
            <a href="#" className="hover:text-white transition">Home</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#portfolio" className="hover:text-white transition">Portfolio</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-2xl"
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden px-6 pb-4 space-y-3 text-gray-200">
            <a href="#" className="block">Home</a>
            <a href="#about" className="block">About</a>
            <a href="#services" className="block">Services</a>
            <a href="#portfolio" className="block">Portfolio</a>
            <a href="#contact" className="block">Contact</a>
          </div>
        )}

      </div>
    </nav>
  );
}