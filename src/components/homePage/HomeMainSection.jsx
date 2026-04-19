import { Upload } from 'lucide-react'
import React from 'react'
import HomeMainUploadSection from './HomeMainUploadSection'

const HomeMainSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AI-Powered · Live Job Matching
            </div>
  
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tighter mb-6">
              Your resume,{" "}
              <span className="bg-linear-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                scored &amp; optimized.
              </span>
            </h1>
  
            <p className="text-white/40 text-base leading-relaxed max-w-md mb-10">
              Upload your resume. Get an instant AI score, specific improvement
              suggestions, and jobs matched to exactly who you are — not just your
              keywordsa.
            </p>
  
            <div className="flex items-center gap-4 mb-12">
              <button className="flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#0a1a12] font-bold px-6 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(110,231,183,0.3)]">
                <Upload size={16} /> Analyze My Resume
              </button>
              <button className="text-sm font-medium border border-white/10 hover:border-white/25 hover:bg-white/4 px-6 py-3.5 rounded-xl transition-all">
                See How It Works
              </button>
            </div>
  
            <div className="flex items-center gap-8">
              {[
                { num: "94%", label: "Match accuracy" },
                { num: "2min", label: "Avg. analysis" },
                { num: "50k+", label: "Jobs matched" },
              ].map((s, i) => (
                <div key={s.label} className="flex items-center gap-8">
                  {i > 0 && <div className="w-px h-8 bg-white/[0.07]" />}
                  <div>
                    <div className="text-2xl font-extrabold tracking-tighter">{s.num}</div>
                    <div className="text-xs text-white/40 font-medium mt-0.5">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <HomeMainUploadSection/>
        </section>
  )
}

export default HomeMainSection