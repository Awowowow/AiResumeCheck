import React from "react";
import { Sparkles } from "lucide-react";
import { STATS } from "../utils/landingPageConstants";

const LandingPageMain = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-8 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600">AI-Powered Career Platform</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-fadeInUp leading-tight">
          Find Your Dream Job
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            With AI Intelligence
          </span>
        </h1>

        <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto animate-fadeInUp animation-delay-200">
          Let artificial intelligence match you with perfect opportunities, create tailored resumes, and accelerate your career growth.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 animate-fadeInUp animation-delay-400">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingPageMain;