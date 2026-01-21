import React, { useState } from 'react';
import Logo from '../assets/rent_logo.jpg';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[#30364F] text-white shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto">
        
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img src={Logo} alt="Logo" className="w-12 rounded-full"/>
          <h1 className="font-bold text-xl md:text-2xl">SOM CAR RENTAL</h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 items-center">
          <li className="hover:bg-[#5B23FF] px-3 py-1 rounded transition duration-300"><a href="#">Home</a></li>
          <li className="hover:bg-[#5B23FF] px-3 py-1 rounded transition duration-300"><a href="#">Cars</a></li>
          <li className="hover:bg-[#5B23FF] px-3 py-1 rounded transition duration-300"><a href="#">About</a></li>
          <li className="hover:bg-[#5B23FF] px-3 py-1 rounded transition duration-300"><a href="#">Contact</a></li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex gap-3 items-center">
          <button className="border border-white px-4 py-1 rounded hover:bg-[#5B23FF] hover:border-none transition duration-300">Login</button>
          <button className="bg-[#5B23FF] px-4 py-1 rounded hover:bg-[#7C47FF] transition duration-300">Register</button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-[#30364F] text-white flex flex-col gap-3 px-6 py-4">
          <li className="hover:bg-[#5B23FF] px-3 py-2 rounded transition duration-300"><a href="#">Home</a></li>
          <li className="hover:bg-[#5B23FF] px-3 py-2 rounded transition duration-300"><a href="#">Cars</a></li>
          <li className="hover:bg-[#5B23FF] px-3 py-2 rounded transition duration-300"><a href="#">About</a></li>
          <li className="hover:bg-[#5B23FF] px-3 py-2 rounded transition duration-300"><a href="#">Contact</a></li>
          <div className="flex flex-col gap-2 mt-2">
            <button className="border border-white px-4 py-1 rounded hover:bg-[#5B23FF] hover:border-none transition duration-300">Login</button>
            <button className="bg-[#5B23FF] px-4 py-1 rounded hover:bg-[#7C47FF] transition duration-300">Register</button>
          </div>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
