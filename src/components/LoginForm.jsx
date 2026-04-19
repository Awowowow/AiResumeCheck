import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles, User } from "lucide-react";
import React, { useState } from "react";

const LoginForm = ({
  isSignIn,
  setIsSignIn,
  onLogin,
  onSignUp,
  loading,
  error,
}) => 
  {
    const [emailId, setEmailId] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");



  return (
    <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
      <div
        className="orb w-72 h-72 bg-violet-700/15"
        style={{ top: "10%", right: "10%" }}
      />

      <div className="card-glow w-full max-w-md rounded-3xl p-8 relative z-10 animate-in">
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #ec4899)",
            }}
          >
            <Sparkles size={12} className="text-white" />
          </div>
          <span className="text-white font-bold tracking-tight">CareerAI</span>
        </div>

        <div className="mb-7">
          <h2
            className="text-white text-3xl font-bold mb-1.5"
            style={{ letterSpacing: "-1px" }}
          >
            {isSignIn ? "Welcome back" : "Join CareerAI"}
          </h2>
          <p className="text-white/35 text-sm font-medium">
            {isSignIn
              ? "Sign in to your account to continue"
              : "Create your account and start matching"}
          </p>
        </div>

        <div
          className="flex gap-1 p-1 rounded-xl mb-7"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <button
            type="button"
            className={`tab-pill ${isSignIn ? "tab-active" : "tab-inactive"}`}
            onClick={() => setIsSignIn(true)

            }
          >
            Sign In
          </button>
          <button
            type="button"
            className={`tab-pill ${!isSignIn ? "tab-active" : "tab-inactive"}`}
            onClick={() => setIsSignIn(false)}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          if(isSignIn){
            onLogin({emailId, password})
          } else{
            onSignUp({ firstName, lastName, emailId, password});
          }
        }
      } 
        className="space-y-4">
          {!isSignIn && (
            <div className="grid grid-cols-2 gap-3">
              {["First name", "Last name"].map((ph) => (
                <div key={ph} className="relative">
                  <User
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder={ph}
                    className="input-glass"
                    required
                    value = {ph ==="First name" ? firstName : lastName}
                    onChange={(e) => ph === "First name"
                      ? setFirstName(e.target.value)
                      : setLastName(e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          )}

          <div className="relative">
            <Mail
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
            />
            <input
              type="email"
              placeholder="Email address"
              className="input-glass"
              required
              value= {emailId}
              onChange={(e) => setEmailId(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="input-glass"
              style={{ paddingRight: "42px" }}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>

          {!isSignIn && (
            <div className="relative">
              <Lock
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
              />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm password"
                className="input-glass"
                style={{ paddingRight: "42px" }}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors"
              >
                {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          )}

          {isSignIn && (
            <div className="flex justify-end -mt-1">
              <a
                href="#"
                className="text-xs text-violet-400 hover:text-violet-300 transition-colors font-semibold"
              >
                Forgot password?
              </a>
            </div>
          )}

{error && (
  <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl">
    <p className="text-red-400 text-sm font-medium">{error}</p>
  </div>
)}

          <button type="submit" className="btn-primary mt-1">
            <span className="flex items-center justify-center gap-2">
              {isSignIn ? "Sign In" : "Create Account"}
              <ArrowRight size={15} />
            </span>
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />
          <span
            className="text-xs font-semibold"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            or continue with
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />
        </div>

        <div className="flex gap-3">
          <button type="button" className="social-btn">
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </button>
          <button type="button" className="social-btn">
            <div
              className="w-3.5 h-3.5 rounded-sm flex items-center justify-center"
              style={{ background: "#0077b5" }}
            >
              <span
                className="text-white font-bold leading-none"
                style={{ fontSize: "8px" }}
              >
                in
              </span>
            </div>
            LinkedIn
          </button>
        </div>

        <p
          className="text-center mt-6 text-xs font-semibold"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          {isSignIn ? "New here? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setIsSignIn(!isSignIn)}
            className="text-violet-400 hover:text-violet-300 transition-colors font-bold"
          >
            {isSignIn ? "Create account" : "Sign in"}
          </button>
        </p>

        <p
          className="text-center mt-3 text-xs font-medium"
          style={{ color: "rgba(255,255,255,0.15)" }}
        >
          By continuing you agree to our{" "}
          <a
            href="#"
            className="underline hover:text-white/30 transition-colors"
          >
            Terms
          </a>
          {" & "}
          <a
            href="#"
            className="underline hover:text-white/30 transition-colors"
          >
            Privacy
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
