import { Briefcase } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router'

const Navbar = ({scrolled}) => {
    const navigate = useNavigate();
  return (
    <div>
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-lg shadow-sm" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                CareerAI
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition font-medium cursor-pointer">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition font-medium cursor-pointer">
                How It Works
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition font-medium cursor-pointer">
                Testimonials
              </a>
            </div>

            <div className="flex items-center gap-4">

              <button
                onClick={() => navigate("/login")}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-500/30 cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar