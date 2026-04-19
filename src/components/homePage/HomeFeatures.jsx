import { AlertCircle, BarChart3, Briefcase, CheckCircle2, Sparkles, Target } from 'lucide-react'
import React from 'react'

const HomeFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Target size={12} /> Features
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-14">Everything your job search needs</h2>
  
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
  
            {/* Resume Scoring — wide */}
            <div className="lg:col-span-2 bg-[#0f1117] border border-white/[0.07] rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start hover:border-white/12 transition-all">
              <div>
                <div className="w-12 h-12 bg-emerald-400/10 rounded-xl flex items-center justify-center mb-5">
                  <BarChart3 size={22} className="text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-3">Detailed Resume Scoring</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-6">
                  We score your resume across 12 dimensions including ATS compatibility, keyword density, impact language, and quantified achievements. You'll know exactly what to fix.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 bg-red-400/5 border border-red-400/15 rounded-xl p-3.5">
                    <AlertCircle size={14} className="text-red-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-white/50 leading-relaxed">
                      <span className="text-white font-semibold">Missing quantified achievements</span> — Bullet points with no measurable results are flagged and rewritten for you.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-amber-400/5 border border-amber-400/15 rounded-xl p-3.5">
                    <AlertCircle size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-white/50 leading-relaxed">
                      <span className="text-white font-semibold">Low keyword density</span> — We identify which role-specific keywords are missing and where to add them.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-emerald-400/5 border border-emerald-400/15 rounded-xl p-3.5">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-white/50 leading-relaxed">
                      <span className="text-white font-semibold">Strong sections</span> — We highlight what's already working so you know what to keep.
                    </p>
                  </div>
                </div>
              </div>
  
              {/* Static score panel */}
              <div className="bg-white/4 border border-white/[0.07] rounded-2xl p-6">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm font-bold">Score Breakdown</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-md">Strong</span>
                </div>
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-5xl font-extrabold tracking-tighter text-emerald-400">82</span>
                  <span className="text-lg text-white/20 pb-1">/ 100</span>
                </div>
                <div className="h-1.5 bg-white/6ded-full mb-6 overflow-hidden">
                  <div className="h-full w-[82%] bg-linear-to-rrom-emerald-400 to-emerald-500 rounded-full" />
                </div>
                <div className="space-y-4">
                  {[
                    { label: "ATS Pass Rate", val: 78, color: "bg-amber-400", hex: "#fbbf24" },
                    { label: "Impact Language", val: 91, color: "bg-emerald-400", hex: "#6ee7b7" },
                    { label: "Keyword Match",  val: 74, color: "bg-amber-400", hex: "#fbbf24" },
                    { label: "Formatting",     val: 95, color: "bg-emerald-400", hex: "#6ee7b7" },
                    { label: "Achievements",   val: 68, color: "bg-red-400",    hex: "#f87171" },
                    { label: "Clarity",        val: 88, color: "bg-emerald-400", hex: "#6ee7b7" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="text-xs text-white/30 font-medium w-28 shrink-0">{item.label}</span>
                      <div className="flex-1 h-1 bg-white/5ded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.val}%` }} />
                      </div>
                      <span className="text-xs font-bold w-6 text-right" style={{ color: item.hex }}>{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
  
            {/* AI Rewrites */}
            <div className="bg-[#0f1117] border border-white/[0.07] rounded-2xl p-8 hover:border-white/12er:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-violet-400/10 rounded-xl flex items-center justify-center mb-5">
                <Sparkles size={22} className="text-violet-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">Line-by-Line AI Rewrites</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                Don't just know what's wrong — see the fix. For every weak bullet, we show you an AI-rewritten version you can copy directly into your resume.
              </p>
              <div className="bg-white/3er border-white/[0.07] rounded-xl p-4 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-white/25 mb-2">Before</p>
                  <p className="text-sm text-red-400/80 bg-red-400/5 border border-red-400/10 rounded-lg p-3 leading-relaxed">
                    "Worked on backend systems and helped improve performance"
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-white/25 mb-2">After ✦ AI Rewrite</p>
                  <p className="text-sm text-emerald-400/90 bg-emerald-400/5 border border-emerald-400/10 rounded-lg p-3 leading-relaxed">
                    "Architected 4 core microservices, reducing API response time by 62% and cutting infrastructure costs by $18k/month"
                  </p>
                </div>
              </div>
            </div>
  
            {/* Job Matching */}
            <div className="bg-[#0f1117] border border-white/[0.07] rounded-2xl p-8 hover:border-white/12er:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-sky-400/10 rounded-xl flex items-center justify-center mb-5">
                <Briefcase size={22} className="text-sky-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">Smart Job Matching</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                We analyze your full experience profile and match you to roles where you'll actually get interviews — every match includes a compatibility score and the gaps to close.
              </p>
              <div className="space-y-3">
                {[
                  { initial: "S", bg: "bg-blue-900/40",   text: "text-blue-400",  role: "Sr. Frontend Engineer",  company: "Stripe",   match: 97, matchColor: "text-emerald-400" },
                  { initial: "L", bg: "bg-violet-900/40", text: "text-violet-400",role: "Product Engineer",        company: "Linear",   match: 93, matchColor: "text-emerald-400" },
                  { initial: "V", bg: "bg-slate-800",     text: "text-slate-300", role: "Developer Advocate",      company: "Vercel",   match: 87, matchColor: "text-amber-400" },
                ].map((j) => (
                  <div key={j.company} className="flex items-center gap-3 bg-white/3 border border-white/[0.07] rounded-xl p-3">
                    <div className={`w-9 h-9 rounded-lg ${j.bg} ${j.text} flex items-center justify-center text-sm font-extrabold shrink-0`}>
                      {j.initial}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{j.role}</p>
                      <p className="text-xs text-white/40">{j.company}</p>
                    </div>
                    <span className={`text-sm font-extrabold ${j.matchColor}`}>{j.match}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
  )
}

export default HomeFeatures