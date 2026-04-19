import {
  ArrowLeft,
  AlertCircle,
  Wrench,
  Zap,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router";

const sectionLinks = [
  { label: "Score", href: "#score" },
  { label: "Issues", href: "#issues" },
  { label: "Fixes", href: "#fixes" },
  { label: "Skills", href: "#skills" },
  { label: "Jobs", href: "#jobs" },
];

const getScoreColor = (score) => {
  if (score >= 80)
    return {
      ring: "#10b981",
      text: "text-emerald-400",
      bg: "bg-emerald-400/10",
      label: "Excellent",
    };
  if (score >= 60)
    return {
      ring: "#f59e0b",
      text: "text-amber-400",
      bg: "bg-amber-400/10",
      label: "Good",
    };
  return {
    ring: "#ef4444",
    text: "text-red-400",
    bg: "bg-red-400/10",
    label: "Needs Work",
  };
};

const ScoreRing = ({ score }) => {
  const { ring, text, label } = getScoreColor(score);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="10"
          />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={ring}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1.2s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-black ${text}`}>{score}</span>
          <span className="text-white/30 text-xs font-medium mt-0.5">
            / 100
          </span>
        </div>
      </div>
      <span className={`text-sm font-semibold mt-3 ${text}`}>{label}</span>
    </div>
  );
};

const AnalysisPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const analysis = location.state?.analysis;
  const { score, issues, fixes, skills } = analysis;
  const scoreStyle = getScoreColor(score);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .app { font-family: 'Plus Jakarta Sans', sans-serif; }
        .mesh-bg {
          background-color: #060608;
          background-image:
            radial-gradient(ellipse 70% 50% at 10% 0%, rgba(16,185,129,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 90% 100%, rgba(124,58,237,0.08) 0%, transparent 55%);
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.5s ease-out forwards; }
        .fade-up-1 { animation: fadeUp 0.5s ease-out 0.1s both; }
        .fade-up-2 { animation: fadeUp 0.5s ease-out 0.2s both; }
        .fade-up-3 { animation: fadeUp 0.5s ease-out 0.3s both; }
        .fade-up-4 { animation: fadeUp 0.5s ease-out 0.4s both; }
      `}</style>

      <div className="app mesh-bg min-h-screen text-white">
        {/* NAVBAR SECTION */}
        <div
          className="sticky top-0 z-40 border-b border-white/6"
          style={{
            background: "rgba(6,6,8,0.85)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
            <button
              onClick={() => navigate("/home")}
              className="flex items-center gap-1.5 text-white/35 hover:text-white/65 text-xs font-medium transition-colors"
            >
              <ArrowLeft size={13} /> Home
            </button>
            <div className="flex items-center gap-1">
              {sectionLinks.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white/30 hover:text-white/70 hover:bg-white/5 transition-all"
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-white/30 text-xs font-medium hidden sm:inline">
                Complete
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="mb-10 fade-up">
            <h1
              className="text-3xl font-black tracking-tight mb-1.5"
              style={{ letterSpacing: "-1px" }}
            >
              Resume Analysis
            </h1>
            <p className="text-white/35 text-sm">
              Here's a detailed breakdown of your resume
            </p>
          </div>

          <div
            id="score"
            className="scroll-mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 fade-up-1"
          >
            <div className="md:col-span-1 bg-white/3 border border-white/8 rounded-2xl p-6 flex flex-col items-center justify-center gap-4">
              <p className="text-white/30 text-xs font-semibold uppercase tracking-widest">
                Overall Score
              </p>
              {<ScoreRing score={score} />}
            </div>
            <div className="md:col-span-2 grid grid-cols-2 gap-4">
              {/* ADD: stat cards using issues.length, fixes.length, skills.length */}
              <div className="bg-red-400/8 border border-red-400/15 rounded-2xl p-5 flex flex-col justify-between">
                <AlertCircle size={18} className="text-red-400 mb-3" />
                <div>
                  <div className="text-2xl font-black text-red-400 mb-0.5">
                    {issues.length}
                  </div>
                  <div className="text-white/30 text-xs font-medium">
                    Issues Found
                  </div>
                </div>
              </div>
              <div className="bg-amber-400/8 border border-amber-400/15 rounded-2xl p-5 flex flex-col justify-between">
                <Wrench size={18} className="text-amber-400 mb-3" />
                <div>
                  <div className="text-2xl font-black text-amber-400 mb-0.5">
                    {fixes.length}
                  </div>
                  <div className="text-white/30 text-xs font-medium">
                    Fixes Available
                  </div>
                </div>
              </div>
              <div className="bg-violet-400/8 border border-violet-400/15 rounded-2xl p-5 flex flex-col justify-between">
                <Zap size={18} className="text-violet-400 mb-3" />
                <div>
                  <div className="text-2xl font-black text-violet-400 mb-0.5">
                    {skills.length}
                  </div>
                  <div className="text-white/30 text-xs font-medium">
                    Skills 
                  </div>
                </div>
              </div>
              <div className="bg-white/3 border border-white/8 rounded-2xl p-5 flex flex-col justify-between">
                <CheckCircle2 size={18} className="text-white/30 mb-3" />
                <div>
                  <div className="text-2xl font-black text-white/50 mb-0.5">
                    {scoreStyle.label}
                  </div>
                  <div className="text-white/30 text-xs font-medium">
                    Score Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 fade-up-2">
            
            {/* ISSUES SECTION */}
            <div
              id="issues"
              className="scroll-mt-16 bg-white/3 border border-white/8 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-7 h-7 bg-red-400/10 rounded-lg flex items-center justify-center">
                  <AlertCircle size={14} className="text-red-400" />
                </div>
                <h2 className="font-bold text-sm">Issues Found</h2>
              </div>
              <div className="space-y-3">
                {issues.map((issue, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-red-400/5 border border-red-400/10 rounded-xl"
                  >
                    <span className="w-5 h-5 bg-red-400/15 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-red-400 text-xs font-bold">{i + 1}</span>
                    </span>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {issue}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FIXES SECTION */}
            <div
              id="fixes"
              className="scroll-mt-16 bg-white/3 border border-white/8 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-7 h-7 bg-emerald-400/10 rounded-lg flex items-center justify-center">
                  <Wrench size={14} className="text-emerald-400" />
                </div>
                <h2 className="font-bold text-sm">How to Fix</h2>
              </div>
              <div className="space-y-3">
                {fixes.map((fix, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-emerald-400/5 border border-emerald-400/10 rounded-xl"
                  >
                    <ChevronRight
                      size={15}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <p className="text-white/60 text-sm leading-relaxed">
                      {fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SKILLS SECTION */}
          <div
            id="skills"
            className="scroll-mt-16 bg-white/3 border border-white/8 rounded-2xl p-6 mb-6 fade-up-3"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 bg-violet-400/10 rounded-lg flex items-center justify-center">
                <Zap size={14} className="text-violet-400" />
              </div>
              <h2 className="font-bold text-sm">Skills Detected</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-white/5 border border-white/8 rounded-lg text-xs font-semibold text-white/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* JOBS SECTION */}
          <div id="jobs" className="scroll-mt-16 fade-up-4">
            <button 
            onClick={() => navigate("/jobs")}
            className="w-full py-4 bg-emerald-400 hover:bg-emerald-300 text-[#060608] font-bold rounded-2xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(110,231,183,0.25)] text-sm">
              <Zap size={15} /> Find Matching Jobs
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalysisPage;
