import { BarChart3, Briefcase, Upload, Zap } from 'lucide-react'
import React from 'react'

const HomeHowItWorks = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Zap size={12} /> Process
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-4">Three steps to your next job</h2>
          <p className="text-white/40 text-base max-w-md leading-relaxed">
            No fluff. Upload your resume and get actionable results in under two minutes.
          </p>
  
          <div className="grid grid-cols-1 md:grid-cols-3 mt-14 divide-y md:divide-y-0 md:divide-x divide-white/[0.07] border border-white/[0.07] rounded-2xl overflow-hidden">
            {[
              {
                num: "01",
                icon: <Upload size={20} className="text-emerald-400" />,
                iconBg: "bg-emerald-400/10",
                title: "Upload Your Resume",
                desc: "Drop in your PDF or Word doc. We support all major formats and extract every detail — work history, skills, education, and more.",
              },
              {
                num: "02",
                icon: <BarChart3 size={20} className="text-amber-400" />,
                iconBg: "bg-amber-400/10",
                title: "Get Your Score & Fixes",
                desc: "Our AI scores your resume across 12 dimensions — ATS compatibility, keyword density, impact language, and more — with specific line-by-line suggestions.",
              },
              {
                num: "03",
                icon: <Briefcase size={20} className="text-violet-400" />,
                iconBg: "bg-violet-400/10",
                title: "Get Matched to Jobs",
                desc: "Based on your experience and skills, we surface live roles from 10,000+ companies ranked by how well they actually fit you.",
              },
            ].map((step) => (
              <div key={step.num} className="p-8 bg-[#0f1117] hover:bg-[#151820] transition-colors">
                <div className="text-6xl font-extrabold tracking-tighter text-emerald-400/8 leading-none mb-5">
                  {step.num}
                </div>
                <div className={`w-11 h-11 ${step.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg mb-3 tracking-tight">{step.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
  )
}

export default HomeHowItWorks