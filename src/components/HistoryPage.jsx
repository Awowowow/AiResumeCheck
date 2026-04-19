import axios from "axios";
import { FileText, Clock, ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/const";

const getScoreColor = (score) => {
  if (score >= 80)
    return {
      text: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
      label: "Excellent",
    };
  if (score >= 60)
    return {
      text: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
      label: "Good",
    };
  return {
    text: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20",
    label: "Needs Work",
  };
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await axios.get(BASE_URL + "/resume/history", {
        withCredentials: true,
      });
      setHistory(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .app { font-family: 'Plus Jakarta Sans', sans-serif; }
        .mesh-bg {
          background-color: #060608;
          background-image:
            radial-gradient(ellipse 60% 40% at 20% 0%, rgba(124,58,237,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 100%, rgba(16,185,129,0.06) 0%, transparent 55%);
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .fade-up { animation: fadeUp 0.4s ease-out both; }
        .fade-up-1 { animation: fadeUp 0.4s ease-out 0.05s both; }
        .fade-up-2 { animation: fadeUp 0.4s ease-out 0.1s both; }
      `}</style>

      <div className="app mesh-bg min-h-screen text-white">
        <div className="max-w-4xl mx-auto px-6 py-10">
          {/* header */}
          <div className="mb-8 fade-up">
            <h1 className="text-3xl font-black mb-1.5" style={{ letterSpacing: "-1px" }}>
              Analysis History
            </h1>
            <p className="text-white/35 text-sm">All your past resume analyses</p>
          </div>

          {/* shimmer */}
          {loading && (
            <div className="flex flex-col gap-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/8 p-5"
                  style={{ position: "relative", overflow: "hidden", background: "rgba(255,255,255,0.03)", height: 72 }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
                      animation: "shimmer 1.5s infinite",
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* history list */}
          {!loading && history.length > 0 && (
            <div className="space-y-3 fade-up-1">
              {history.map((item, i) => {
                const s = getScoreColor(item.score);
                return (
                  <div
                    key={i}
                    onClick={() => navigate("/analysis", { state: { analysis: item } })}
                    className="group bg-white/3 hover:bg-white/5 border border-white/8 hover:border-white/12 rounded-2xl p-5 flex items-center justify-between transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                        <FileText size={16} className="text-white/40" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm mb-0.5">{item.filename}</p>
                        <div className="flex items-center gap-2 text-white/30 text-xs">
                          <Clock size={10} />
                          <span>{formatDate(item.createdAt)}</span>
                          <span>·</span>
                          <span>{item.issues.length} issues</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className={`${s.bg} border ${s.border} rounded-xl px-3 py-1.5 text-center`}>
                        <div className={`text-lg font-black ${s.text} leading-none`}>{item.score}</div>
                        <div className="text-white/25 text-xs font-medium mt-0.5">score</div>
                      </div>
                      <ChevronRight size={14} className="text-white/20 group-hover:text-white/50 transition-colors" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* empty state */}
          {!loading && history.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center fade-up-2">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                <RotateCcw size={22} className="text-white/20" />
              </div>
              <p className="font-bold text-white/40 mb-1">No analyses yet</p>
              <p className="text-white/20 text-sm">Upload a resume to get started</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default HistoryPage;