

import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-pink-600/90 to-rose-500/90 backdrop-blur-md shadow-md"
          : "bg-gradient-to-r from-pink-600 to-rose-500 shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Logo"
            className="w-12 sm:w-16 h-12 sm:h-16 rounded-full border-2 border-white"
          />
          {/* <h1 className="text-lg sm:text-2xl font-bold text-white tracking-wide">
            SURAKSHA
          </h1> */}
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-widest font-[Poppins] drop-shadow-md">
  SURAKSHA
</h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden sm:flex space-x-6 text-white text-lg">
          <Link to="home" smooth={true} duration={500} offset={-60} className="hover:text-yellow-300 cursor-pointer">
            Home
          </Link>
          <Link to="rights" smooth={true} duration={500} offset={-60} className="hover:text-yellow-300 cursor-pointer">
            Rights
          </Link>
          <Link to="consulting" smooth={true} duration={500} offset={-60} className="hover:text-yellow-300 cursor-pointer">
            Consulting
          </Link>
          <Link to="chat" smooth={true} duration={500} offset={-60} className="hover:text-yellow-300 cursor-pointer">
            Chat with AI
          </Link>
        </div>

        {/* Hamburger Menu */}
        <div className="sm:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`sm:hidden bg-pink-600 text-white overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-64 py-2" : "max-h-0"
        }`}
      >
        <Link to="home" smooth={true} duration={500} offset={-60} className="block px-4 py-2 hover:bg-pink-500" onClick={() => setIsOpen(false)}>
          Home
        </Link>
        <Link to="rights" smooth={true} duration={500} offset={-60} className="block px-4 py-2 hover:bg-pink-500" onClick={() => setIsOpen(false)}>
          Rights
        </Link>
        <Link to="consulting" smooth={true} duration={500} offset={-60} className="block px-4 py-2 hover:bg-pink-500" onClick={() => setIsOpen(false)}>
          Consulting
        </Link>
        <Link to="chat" smooth={true} duration={500} offset={-60} className="block px-4 py-2 hover:bg-pink-500" onClick={() => setIsOpen(false)}>
          Chat with AI
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;