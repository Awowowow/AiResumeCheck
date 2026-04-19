import { Clock, Upload } from 'lucide-react'
import React from 'react'

const HomeCta = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20">
          <div className="relative bg-emerald-400/6 border border-emerald-400/15 rounded-3xl px-12 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-400/6 rounded-full blur-3xl pointer-events-none" />
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-4">
                Ready to get your resume scored?
              </h2>
              <p className="text-white/40 text-base leading-relaxed max-w-md">
                It's free, takes 2 minutes, and you'll walk away knowing exactly what to fix and which jobs to apply to.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <button className="flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#0a1a12] font-bold px-8 py-4 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(110,231,183,0.3)] w-full lg:w-auto">
                <Upload size={16} /> Upload Resume — It's Free
              </button>
              <div className="flex items-center gap-2 text-xs text-white/25 font-medium">
                <Clock size={12} /> Results in under 2 minutes
              </div>
            </div>
          </div>
        </div>
  )
}

export default HomeCta