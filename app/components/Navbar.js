'use client';

import React, { useEffect, useState, useRef } from 'react';


import { useSession, signOut } from "next-auth/react";
import Link from 'next/link';

const Navbar = () => {
  const { data: session } = useSession();
  const [showDropdown, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);



  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex justify-between items-center flex-col container mx-auto sm:flex-row">

        {/* Logo */}
        <div className="text-2xl font-bold sm:text-2xl">BuyMeaChai!</div>

        <div className="relative">
          {session ? (
            <>
              {/* Dropdown Button */}
              <button
                type="button"
                onClick={() => setDropdownOpen(!showDropdown)}
                className="inline-flex items-center justify-center text-white bg-blue-600 hover:bg-blue-700 font-medium rounded px-4 py-2 focus:outline-none"
              >
                Welcome <b>{session.user.name}</b>
                <svg
                  className="w-4 h-4 ms-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div
                  ref={dropdownRef}
                  className="absolute right-0 mt-2 w-44 bg-gray-800 border border-gray-700 rounded shadow-lg z-50"
                >
                  <ul className="text-sm font-medium">
                    <li>
                      <Link
                        href="/"
                        className="block px-4 py-2 hover:bg-gray-900"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Home Page
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/dashboard"
                        className="block px-4 py-2 hover:bg-gray-900"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Dashboard
                      </Link>
                    </li>

                    <li>
                      <Link href={`/${encodeURIComponent(session.user.username)}`} className="block px-4 py-2 hover:bg-gray-900">
                        Your Page
                      </Link>
                      
                  </li>

                  <li>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        signOut();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-900 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
                </div>
              )}
        </>
        ) : (
        <Link href="/login">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 font-medium text-sm px-4 py-2 rounded">
            Login
          </button>
        </Link>
          )}
      </div>
    </div>
    </nav >
  );
};

export default Navbar;
