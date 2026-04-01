import { ToastContainer } from 'react-toastify'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link, useLocation } from "react-router-dom";
import { handleError, handleSuccess } from '../utils'


const Navbar = () => {
  const location = useLocation();
  const [logedInUser, setlogedInUser] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    setlogedInUser(localStorage.getItem('loggedInUser'))
    // console.log("running")
  }, [])
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Cibil Score", path: "/cibil" },
    { name: "Products", path: "/products" },
  ];

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('loggedInUser')
    handleSuccess("Logged out successfully")
    setTimeout(() => {
      navigate('/login')
    }, 1000);
  }
  return (
    <div className='mt-3'>

      <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white px-18 py-7 rounded-full flex justify-between mx-auto items-center shadow-lg sticky w-[95vw]  top-0 z-50">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 hover:scale-105 transition duration-300 cursor-pointer">
          Direct Credit
        </h1>

      {/* <h2>{logedInUser}</h2> */}

        {/* Links */}
        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="relative group"
            >
              <span
                className={`transition duration-300 ${location.pathname === link.path
                  ? "text-blue-400"
                  : "text-white"
                  }`}
              >
                {link.name}
              </span>

              {/* Underline Animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          {/* Login Button */}
          <Link to="/login">
            <button className="relative overflow-hidden bg-blue-500 px-5 py-2 rounded-full font-medium transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
              Login
            </button>
          </Link>

          {/* Logout Button */}
          <button to="/logout"
            className="relative overflow-hidden bg-red-500 px-5 py-2 rounded-full font-medium transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/50"
            onClick={handleLogout}>
            Logout
          </button>
          <Link to='/upload'>
          <button
            className="relative overflow-hidden bg-red-500 px-5 py-2 rounded-full font-medium transition duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/50">
            Upload
          </button>
          </Link>
        </div>

      </nav>
      <ToastContainer />
    </div>

  );
};

export default Navbar;
