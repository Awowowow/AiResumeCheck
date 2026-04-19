import { CheckCircle2, Sparkles } from 'lucide-react'
import React from 'react'

const LeftPanel = () => {
  return (
    <div className="hidden lg:flex w-[55%] flex-col justify-between p-14 relative overflow-hidden">
          <div
            className="orb w-96 h-96 bg-violet-600/20"
            style={{ top: "-5rem", left: "-5rem" }}
          />
          <div
            className="orb w-80 h-80 bg-pink-600/15"
            style={{ bottom: "5rem", right: "2rem" }}
          />
          <div
            className="orb w-64 h-64 bg-cyan-500/10"
            style={{ top: "40%", left: "40%" }}
          />

          <div className="relative z-10 flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #ec4899)",
              }}
            >
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              CareerAI
            </span>
          </div>

          <div className="relative z-10">
            <div className="feature-badge mb-8">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
              AI-Powered Career Intelligence
            </div>
            <h1
              className="text-white font-extrabold leading-[1.08] mb-6"
              style={{
                fontSize: "clamp(44px, 4.5vw, 62px)",
                letterSpacing: "-2px",
              }}
            >
              Get hired
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #f472b6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                smarter,
              </span>
              <br />
              not harder.
            </h1>
            <p className="text-white/40 text-base leading-relaxed max-w-xs font-medium">
              AI scores your resume, finds the gaps, and surfaces roles that
              match exactly who you are.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "Resume scored in under 2 minutes",
                "Personalized fix suggestions",
                "Matched to 10,000+ live roles",
              ].map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <CheckCircle2
                    size={15}
                    className="text-violet-400 shrink-0"
                  />
                  <span className="text-white/50 text-sm font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex gap-4">
            {[
              { n: "94%", l: "Match rate" },
              { n: "2min", l: "Avg analysis" },
              { n: "10k+", l: "Live roles" },
            ].map((s, i) => (
              <div
                key={s.l}
                className={`float-${
                  i + 1
                } flex-1 rounded-2xl p-4 border border-white/5`}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  className="text-white text-2xl font-bold mb-0.5"
                  style={{ letterSpacing: "-1px" }}
                >
                  {s.n}
                </div>
                <div className="text-white/35 text-xs font-semibold">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
  )
}

export default LeftPanel