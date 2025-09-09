

const Navbar = ({ dark, setDark }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <nav className="w-full flex items-center justify-between py-2 px-4 sm:px-8 md:px-10 bg-white border-b border-black fixed top-0 left-0 z-50 h-16">
      <div className="text-xl sm:text-2xl font-bold text-black tracking-wide select-none" style={{letterSpacing: '0.05em'}}>leo9</div>
      {/* Desktop Nav */}
      <ul className="hidden md:flex items-center space-x-4 lg:space-x-8 xl:space-x-12 mx-auto">
        <li className="text-black text-base lg:text-lg cursor-pointer flex items-center hover:text-red-600 transition-colors duration-200">Work</li>
        <li
          className="relative text-black text-base lg:text-lg cursor-pointer flex items-center hover:text-red-600 group transition-colors duration-200"
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          Services
          <span className="ml-2 inline-block relative">
            <span className="block group-hover:opacity-0 transition-all duration-200 w-2 h-2 rounded-full bg-black"></span>
            <svg className="w-4 h-4 absolute top-0 left-0 right-0 bottom-0 m-auto opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300" fill="none" stroke="black" strokeWidth="3.5" viewBox="0 0 20 20">
              <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {/* Dropdown Card */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 min-w-[220px] bg-white shadow-xl rounded-2xl z-20 px-6 py-5 transition-all duration-300 ease-in-out transform ${servicesOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'} flex flex-col gap-2 border border-gray-100`}
            style={{ boxShadow: '0 8px 32px 0 rgba(0,0,0,0.10)' }}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="font-semibold text-gray-900 text-base mb-2">Our Services</div>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">UI/UX Design</a>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Web Development</a>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">App Development</a>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Brand Strategy</a>
          </div>
        </li>
        <li className="text-black text-base lg:text-lg cursor-pointer flex items-center hover:text-red-600 transition-colors duration-200">Clients</li>
        <li
          className="relative text-black text-base lg:text-lg cursor-pointer flex items-center hover:text-red-600 group transition-colors duration-200"
          onMouseEnter={() => setAboutOpen(true)}
          onMouseLeave={() => setAboutOpen(false)}
        >
          About
          <span className="ml-2 inline-block relative">
            <span className="block group-hover:opacity-0 transition-all duration-200 w-2 h-2 rounded-full bg-black"></span>
            <svg className="w-4 h-4 absolute top-0 left-0 right-0 bottom-0 m-auto opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300" fill="none" stroke="black" strokeWidth="3.5" viewBox="0 0 20 20">
              <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {/* Dropdown Card */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 min-w-[220px] bg-white shadow-xl rounded-2xl z-20 px-6 py-5 transition-all duration-300 ease-in-out transform ${aboutOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'} flex flex-col gap-2 border border-gray-100`}
            style={{ boxShadow: '0 8px 32px 0 rgba(0,0,0,0.10)' }}
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <div className="font-semibold text-gray-900 text-base mb-2">About Us</div>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Our Story</a>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">The Team</a>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Careers</a>
            <a href="#" className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Contact</a>
          </div>
        </li>
        <li className="flex items-center space-x-3 lg:space-x-6">
          <span className="text-black text-base lg:text-lg cursor-pointer hover:text-red-600 transition-colors duration-200">Knowledge</span>
          {/* Sun/Moon Toggle */}
          <button
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/80 dark:bg-black/80 shadow hover:scale-110 transition-transform duration-200 border border-gray-200 ml-2"
            aria-label="Toggle dark mode"
            onClick={() => setDark((d) => !d)}
            style={{ outline: 'none' }}
          >
            {dark ? (
              // Moon icon
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" className="w-6 h-6 text-black dark:text-white">
                <path d="M15.5 10c0 3.03-2.47 5.5-5.5 5.5a5.5 5.5 0 0 1 0-11c.41 0 .81.04 1.2.12a.5.5 0 0 1 .13.94A4.5 4.5 0 0 0 10 15.5c2.48 0 4.5-2.02 4.5-4.5 0-.16-.01-.32-.03-.48a.5.5 0 0 1 .94-.13c.08.39.09.79.09 1.11Z" fill="currentColor" />
              </svg>
            ) : (
              // Sun icon
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" className="w-6 h-6 text-yellow-400">
                <circle cx="10" cy="10" r="4.2" stroke="currentColor" strokeWidth="2.2" fill="none" />
                <circle cx="10" cy="2.2" r="1.1" fill="currentColor" />
                <circle cx="10" cy="17.8" r="1.1" fill="currentColor" />
                <circle cx="2.2" cy="10" r="1.1" fill="currentColor" />
                <circle cx="17.8" cy="10" r="1.1" fill="currentColor" />
                <circle cx="4.1" cy="4.1" r="1.1" fill="currentColor" />
                <circle cx="15.9" cy="4.1" r="1.1" fill="currentColor" />
                <circle cx="4.1" cy="15.9" r="1.1" fill="currentColor" />
                <circle cx="15.9" cy="15.9" r="1.1" fill="currentColor" />
              </svg>
            )}
          </button>
          <button className="px-5 py-2 text-base lg:text-lg bg-black text-white font-semibold hover:bg-gray-800 transition-colors duration-200 ml-2 lg:ml-4 h-10 lg:h-11 flex items-center justify-center min-w-[90px] lg:min-w-[120px]">
            Contact
          </button>
        </li>
      </ul>
      {/* Mobile: Dark mode toggle and hamburger */}
      <div className="flex items-center md:hidden ml-auto gap-2">
        <button
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/80 dark:bg-black/80 shadow hover:scale-110 transition-transform duration-200 border border-gray-200"
          aria-label="Toggle dark mode"
          onClick={() => setDark((d) => !d)}
          style={{ outline: 'none' }}
        >
          {dark ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" className="w-6 h-6 text-black dark:text-white">
              <path d="M15.5 10c0 3.03-2.47 5.5-5.5 5.5a5.5 5.5 0 0 1 0-11c.41 0 .81.04 1.2.12a.5.5 0 0 1 .13.94A4.5 4.5 0 0 0 10 15.5c2.48 0 4.5-2.02 4.5-4.5 0-.16-.01-.32-.03-.48a.5.5 0 0 1 .94-.13c.08.39.09.79.09 1.11Z" fill="currentColor" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" className="w-6 h-6 text-yellow-400">
              <circle cx="10" cy="10" r="4.2" stroke="currentColor" strokeWidth="2.2" fill="none" />
              <circle cx="10" cy="2.2" r="1.1" fill="currentColor" />
              <circle cx="10" cy="17.8" r="1.1" fill="currentColor" />
              <circle cx="2.2" cy="10" r="1.1" fill="currentColor" />
              <circle cx="17.8" cy="10" r="1.1" fill="currentColor" />
              <circle cx="4.1" cy="4.1" r="1.1" fill="currentColor" />
              <circle cx="15.9" cy="4.1" r="1.1" fill="currentColor" />
              <circle cx="4.1" cy="15.9" r="1.1" fill="currentColor" />
              <circle cx="15.9" cy="15.9" r="1.1" fill="currentColor" />
            </svg>
          )}
        </button>
        <button className="flex items-center p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
          <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-end md:hidden">
          <div className="w-3/4 max-w-xs bg-white h-full shadow-lg p-6 flex flex-col space-y-6 animate-slide-in">
            <button className="self-end mb-4" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <a href="#" className="text-black text-lg font-medium hover:text-red-600 transition-colors" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#" className="text-black text-lg font-medium hover:text-red-600 transition-colors" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#" className="text-black text-lg font-medium hover:text-red-600 transition-colors" onClick={() => setMenuOpen(false)}>Clients</a>
            <a href="#" className="text-black text-lg font-medium hover:text-red-600 transition-colors" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#" className="text-black text-lg font-medium hover:text-red-600 transition-colors" onClick={() => setMenuOpen(false)}>Knowledge</a>
            <button className="w-full mt-4 px-5 py-2 text-lg bg-black text-white font-semibold hover:bg-gray-800 transition-colors duration-200 rounded">
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import React, { useState } from "react";
