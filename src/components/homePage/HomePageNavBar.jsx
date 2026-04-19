import { ChevronRight, Sparkles } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const HomePageNavBar = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-12 py-4 border-b border-white/[0.07] bg-[#08090c]/80 backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
              <Sparkles size={14} className="text-[#0a1a12]" />
            </div>
            <span className="font-bold text-lg tracking-tight">CareerAI</span>
          </div>
  
          <ul className="hidden md:flex items-center gap-8 list-none">
            {["How it Works", "Features", "Jobs", "Pricing"].map((l) => (
              <li key={l}>
                <a href="#" className="text-sm font-medium text-white/40 hover:text-white transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
  
          <div className="flex items-center gap-3">
            <Link to = "/history" className="flex items-center gap-1.5 text-sm font-bold bg-emerald-400 hover:bg-emerald-300 text-[#0a1a12] px-4 py-2 rounded-lg transition-all">
              See History <ChevronRight size={14} />
            </Link>
          </div>
        </nav>
  )
}

export default HomePageNavBar