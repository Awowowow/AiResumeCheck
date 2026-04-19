import { Sparkles } from 'lucide-react'
import React from 'react'

const HomeFooter = () => {
  return (
    <footer className="border-t border-white/[0.07] px-6 lg:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
              <Sparkles size={12} className="text-[#0a1a12]" />
            </div>
            <span className="font-bold tracking-tight">CareerAI</span>
          </div>
          <span className="text-xs text-white/20">© 2025 CareerAI. All rights reserved.</span>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Contact"].map((l) => (
              <a key={l} href="#" className="text-xs text-white/25 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </footer>
  )
}

export default HomeFooter