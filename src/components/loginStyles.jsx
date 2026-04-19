export const loginStyles = `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        .app { font-family: 'Plus Jakarta Sans', sans-serif; }
        .mesh-bg {
          background-color: #060608;
          background-image:
            radial-gradient(ellipse 80% 60% at 20% 10%, rgba(124,58,237,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 90%, rgba(236,72,153,0.12) 0%, transparent 55%),
            radial-gradient(ellipse 50% 40% at 60% 40%, rgba(6,182,212,0.07) 0%, transparent 50%);
        }
        .card-glow {
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(255,255,255,0.07);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.04) inset, 0 32px 80px rgba(0,0,0,0.5), 0 0 120px rgba(124,58,237,0.08);
        }
        .input-glass {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 13px 16px 13px 42px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #f1f0f5;
          outline: none;
          transition: all 0.2s ease;
        }
        .input-glass::placeholder { color: rgba(255,255,255,0.2); font-weight: 400; }
        .input-glass:focus {
          background: rgba(255,255,255,0.07);
          border-color: rgba(139,92,246,0.6);
          box-shadow: 0 0 0 3px rgba(139,92,246,0.12), 0 0 20px rgba(139,92,246,0.06);
        }
        .input-glass:-webkit-autofill,
        .input-glass:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #0d0c12 inset, 0 0 0 3px rgba(139,92,246,0.12);
          -webkit-text-fill-color: #f1f0f5;
          transition: background-color 5000s;
        }
        .btn-primary {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%);
          border: none;
          border-radius: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: white;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.25s ease;
          letter-spacing: -0.2px;
        }
        .btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #6d28d9 0%, #9333ea 50%, #db2777 100%);
          opacity: 0;
          transition: opacity 0.25s;
        }
        .btn-primary:hover::before { opacity: 1; }
        .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 30px rgba(124,58,237,0.4); }
        .btn-primary > * { position: relative; z-index: 1; }
        .social-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.6);
          cursor: pointer;
          transition: all 0.2s;
        }
        .social-btn:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.14);
          color: rgba(255,255,255,0.85);
          transform: translateY(-1px);
        }
        .tab-pill {
          flex: 1;
          padding: 9px;
          border: none;
          border-radius: 8px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }
        .tab-active { background: rgba(255,255,255,0.1); color: white; box-shadow: 0 1px 3px rgba(0,0,0,0.3); }
        .tab-inactive { background: transparent; color: rgba(255,255,255,0.3); }
        .tab-inactive:hover { color: rgba(255,255,255,0.55); }
        .feature-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(139,92,246,0.12);
          border: 1px solid rgba(139,92,246,0.25);
          border-radius: 100px;
          padding: 5px 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: #c4b5fd;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .float-1 { animation: float 6s ease-in-out infinite; }
        .float-2 { animation: float 8s ease-in-out infinite 1s; }
        .float-3 { animation: float 7s ease-in-out infinite 2s; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in { animation: fadeSlideUp 0.5s ease-out forwards; }
        .noise-overlay {
          position: fixed; inset: 0; pointer-events: none; z-index: 9; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
      `