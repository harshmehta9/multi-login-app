"use client"
import { signIn } from "next-auth/react";
export default function Home() {
  return (
    <div className="page-root">
      <button
        className="google-btn"
        onClick={() => {
          signIn("google")
        }}
        aria-label="Sign in with Google"
      >
        <span className="g-icon" aria-hidden>
          {/* Google SVG */}
          <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#EA4335" d="M24 9.5c3.9 0 6.6 1.7 8.1 3.1l6-5.9C35.6 3.6 30.2 1.5 24 1.5 14.9 1.5 7.4 6.6 4 13.8l7.1 5.5C12.9 13.7 17.9 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-2.7-.4-3.9H24v7.4h12.6c-.5 2.9-2.3 5.6-5.1 7.2l7.9 6.1C44.6 37.5 46.5 31.5 46.5 24.5z"/>
            <path fill="#FBBC05" d="M11.1 28.9A14.7 14.7 0 0 1 10 24.5c0-1.6.3-3.1.8-4.4L3.7 14.6A24 24 0 0 0 0 24.5c0 3.9.9 7.6 2.7 10.9l8.4-6.5z"/>
            <path fill="#34A853" d="M24 46.5c6.2 0 11.6-2.1 15.6-5.7l-7.9-6.1c-2.2 1.5-5 2.4-7.7 2.4-6.1 0-11.1-4.2-12.9-9.9l-7.1 5.5C7.4 41.4 14.9 46.5 24 46.5z"/>
            <path fill="none" d="M0 0h48v48H0z"/>
          </svg>
        </span>
        <span className="btn-text">Sign in with Google</span>
        <span className="ripple" />
      </button>

      <style>{`
        .page-root{
          height:100vh;
          display:flex;
          align-items:center;
          justify-content:center;
          background: radial-gradient(1200px 600px at 10% 10%, #f0f6ff, transparent), linear-gradient(180deg,#ffffff,#f7fbff);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        .google-btn{
          position:relative;
          display:inline-flex;
          align-items:center;
          gap:12px;
          padding:12px 20px;
          background:linear-gradient(180deg,#fff,#f7f9ff);
          border:1px solid rgba(16,24,40,0.06);
          box-shadow: 0 6px 18px rgba(16,24,40,0.08), inset 0 1px 0 rgba(255,255,255,0.6);
          border-radius:12px;
          cursor:pointer;
          transition: transform 240ms cubic-bezier(.2,.9,.2,1), box-shadow 240ms;
          transform: translateY(0);
          overflow:hidden;
          min-width:260px;
        }

        .google-btn:hover{
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 12px 30px rgba(16,24,40,0.12);
        }

        .google-btn:active{
          transform: translateY(0) scale(.995);
          transition-duration:120ms;
        }

        .g-icon{
          width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center;
        }

        .g-icon svg{ display:block }

        .btn-text{
          font-weight:600;
          color:#0f172a;
          letter-spacing:0.2px;
          font-size:15px;
        }

        .google-btn:focus{ outline:none; box-shadow:0 10px 30px rgba(66,133,244,0.18); }

        /* ripple effect */
        .ripple{
          position:absolute; left:50%; top:50%; width:8px; height:8px; background:rgba(66,133,244,0.16);
          border-radius:50%; transform:translate(-50%,-50%) scale(0);
          pointer-events:none; opacity:0; transition: none;
        }

        .google-btn:active .ripple{
          animation: ripple 600ms ease-out;
        }

        @keyframes ripple{
          from{ transform:translate(-50%,-50%) scale(0); opacity:0.6 }
          to{ transform:translate(-50%,-50%) scale(30); opacity:0 }
        }

        /* subtle floating background movement */
        @keyframes floaty{
          0%{ transform: translateY(0) }
          50%{ transform: translateY(-6px) }
          100%{ transform: translateY(0) }
        }
        .google-btn{ animation: floaty 6s ease-in-out infinite; }

        @media (max-width:420px){
          .google-btn{ min-width:200px; padding:10px 14px; gap:10px }
          .btn-text{ font-size:14px }
        }
      `}</style>
    </div>
  );
}
