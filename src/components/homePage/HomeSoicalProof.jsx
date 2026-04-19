import { BarChart3, Briefcase, Sparkles, Users } from 'lucide-react'
import React from 'react'

const HomeSoicalProof = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Users size={12} /> Why CareerAI
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-14">Built around what actually gets you hired</h2>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: <BarChart3 size={20} className="text-emerald-400" />,
                iconBg: "bg-emerald-400/10",
                title: "12-Dimension Scoring",
                desc: "We go beyond surface checks. Every resume is evaluated on ATS compatibility, keyword gaps, impact language, formatting, and more — with a score for each.",
              },
              {
                icon: <Sparkles size={20} className="text-violet-400" />,
                iconBg: "bg-violet-400/10",
                title: "AI-Powered Rewrites",
                desc: "Every flagged issue comes with a suggested fix. Copy it, tweak it, paste it. No staring at a blank cursor wondering how to improve your own writing.",
              },
              {
                icon: <Briefcase size={20} className="text-sky-400" />,
                iconBg: "bg-sky-400/10",
                title: "Real Job Matches",
                desc: "Matched against 10,000+ live roles updated daily. We rank them by true fit — not just keyword overlap — so you spend time on roles you can actually land.",
              },
            ].map((card) => (
              <div key={card.title} className="bg-[#0f1117] border border-white/[0.07] rounded-2xl p-7 hover:border-white/12 hover:-translate-y-1 transition-all">
                <div className={`w-11 h-11 ${card.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                  {card.icon}
                </div>
                <h3 className="font-bold text-base tracking-tight mb-3">{card.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>
  )
}

export default HomeSoicalProof