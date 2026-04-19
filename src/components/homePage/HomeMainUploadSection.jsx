import axios from "axios";
import { Shield, Upload, Zap } from "lucide-react";
import React, { useRef, useState } from "react";
import { BASE_URL } from "../../utils/const";
import { useNavigate } from "react-router";

const HomeMainUploadSection = () => {
  const [files, setFiles] = useState();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleDivClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    console.log(file);
    if (file) {
      setFiles(file);
    }
  };

  const resumeFetch = async () => {  // ← add async
    if (!files) return;
    setLoading(true);
    try {
        const formData = new FormData();
        formData.append("resume", files);
        
        const res = await axios.post(BASE_URL + "/resume/analyze", formData, {  // ← add await
            withCredentials: true,
            headers: { "Content-Type": "multipart/form-data" },
        });
        navigate("/analysis", { state: { analysis: res.data.data } });
    } catch (err) {
        console.log(err);
    } finally {
        setLoading(false);
    }
};

  return (
    <div className="bg-white/3 border border-white/10 rounded-3xl p-7 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-400/40 to-transparent" />

      <div
        onClick={handleDivClick}
        className="border-2 border-dashed border-emerald-400/20 hover:border-emerald-400/60 hover:bg-emerald-400/5 rounded-2xl p-10 text-center cursor-pointer transition-all mb-5"
      >
        {files ? (
          <>
            <div className="w-14 h-14 bg-emerald-400/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Upload size={24} className="text-emerald-400" />
            </div>
            <p className="font-bold mb-1 text-emerald-400">{files.name}</p>
            <p className="text-sm text-white/40">
              {(files.size / 1024).toFixed(1)} KB
            </p>
          </>
        ) : (
          <div className="w-14 h-14 bg-emerald-400/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Upload size={24} className="text-emerald-400" />
          </div>
        )}
        <p className="font-bold mb-1">Drop your resume here</p>
        <p className="text-sm text-white/40">or click to browse files</p>
        <div className="flex gap-2 justify-center mt-4">
          {["PDF", "DOC", "DOCX"].map((f) => (
            <span
              key={f}
              className="text-xs font-semibold text-white/30 border border-white/10 px-2.5 py-1 rounded-md"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={resumeFetch}
        disabled={loading || !files}
        className="w-full bg-linear-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 text-[#0a1a12] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(110,231,183,0.3)]"
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Zap size={16} /> Analyze Resume — It's Free{" "}
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-white/20 font-medium">
        <Shield size={11} /> Your data is encrypted and never shared
      </div>
    </div>
  );
};

export default HomeMainUploadSection;
