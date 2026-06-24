import React, { useState } from "react";
import Layout from "../../components/Layout";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/Auth";

const ADMIN_PORTAL_URL = "http://localhost:8000";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAdminBanner, setShowAdminBanner] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const params = new URLSearchParams(location.search);
  const inviteRole = params.get("role");
  const inviteConferenceId = params.get("conferenceId");
  const inviteEmail = params.get("email");

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setShowAdminBanner(false);
    try {
      const payload = {
        ...data,
        ...(inviteRole && { role: inviteRole }),
        ...(inviteConferenceId && { conferenceId: inviteConferenceId }),
      };
      const res = await axios.post("api/auth/login", payload);
      if (res.data.success) {
        if (res.data.user?.role === 1) { setShowAdminBanner(true); return; }
        toast.success(res.data.message);
        localStorage.setItem("token", res.data.token);
        setAuth({ ...auth, user: res.data.user, token: res.data.token });
        localStorage.setItem("auth", JSON.stringify(res.data));
        navigate(location.state || "/");
      } else { toast.error(res.data.message); }
    } catch (error) {
      if (error?.response?.data?.message) toast.error(error.response.data.message);
      else toast.error("Something went wrong");
    } finally { setIsSubmitting(false); }
  };

  return (
    <Layout title="ConfForum - Login">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        :root {
          --teal:#4B707A; --teal-d:#2D5561; --teal-m:#5E8A95;
          --sage:#7F9C8E; --sage-l:#A8C4B8; --lime:#C5D9A4;
          --pale:#EEF5F4; --dark:#1C2B2E; --txt:#2A3E42; --soft:#5E787C; --bdr:#DDE9E6;
        }
        .lbg { min-height:100vh; display:flex; align-items:center; justify-content:center; background:var(--pale); padding:48px 16px; font-family:'Outfit',sans-serif; position:relative; overflow:hidden; }
        .lbg::before { content:''; position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle,rgba(75,112,122,.09) 0%,transparent 65%); top:-200px; right:-150px; pointer-events:none; }
        .lbg::after  { content:''; position:absolute; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle,rgba(127,156,142,.07) 0%,transparent 65%); bottom:-100px; left:-100px; pointer-events:none; }
        .lcard { background:#fff; border-radius:24px; box-shadow:0 20px 56px rgba(28,43,46,.1),0 4px 16px rgba(28,43,46,.05); border:1px solid var(--bdr); width:100%; max-width:460px; overflow:hidden; position:relative; z-index:1; }
        .ltopbar { height:4px; background:linear-gradient(90deg,var(--teal-d),var(--teal),var(--sage),var(--lime)); }
        .linner { padding:44px 40px 40px; }
        .licon { width:66px; height:66px; border-radius:20px; background:var(--pale); border:1px solid rgba(75,112,122,.18); display:flex; align-items:center; justify-content:center; margin:0 auto 22px; box-shadow:0 4px 14px rgba(75,112,122,.12); }
        .ltitle { font-family:'DM Serif Display',serif; font-size:2rem; font-weight:400; font-style:italic; color:var(--dark); text-align:center; margin-bottom:5px; letter-spacing:-.01em; }
        .lsub { font-size:.875rem; color:var(--soft); text-align:center; margin-bottom:28px; }
        .lfield { margin-bottom:16px; }
        .llabel { display:block; font-size:.67rem; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--txt); margin-bottom:6px; }
        .llabel-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; }
        .linput { width:100%; padding:13px 15px; border-radius:12px; border:1.5px solid var(--bdr); background:#fafcfb; font-family:'Outfit',sans-serif; font-size:.915rem; color:var(--dark); outline:none; transition:border-color .2s,box-shadow .2s,background .2s; box-sizing:border-box; }
        .linput:focus { border-color:var(--teal); background:#fff; box-shadow:0 0 0 3px rgba(75,112,122,.1); }
        .linput.err { border-color:#e53e3e; background:#fff8f8; }
        .linput.pr { padding-right:46px; }
        .linput.locked { background:#f5f7f7; cursor:not-allowed; color:var(--soft); }
        /* FIX 4: single toggle button, no duplicate icons */
        .ltoggle { position:absolute; right:13px; top:50%; transform:translateY(-50%); background:none; border:none; cursor:pointer; color:var(--soft); display:flex; align-items:center; padding:0; transition:color .2s; }
        .ltoggle:hover { color:var(--teal); }
        .lerr { font-size:.72rem; color:#e53e3e; margin-top:4px; font-style:italic; }
        .lforgot { font-size:.7rem; font-weight:700; color:var(--teal); background:none; border:none; cursor:pointer; letter-spacing:.06em; text-transform:uppercase; transition:color .2s; padding:0; font-family:'Outfit',sans-serif; }
        .lforgot:hover { color:var(--teal-m); }
        .lbtn { width:100%; padding:14px; border-radius:12px; border:none; background:var(--teal); color:#fff; font-family:'Outfit',sans-serif; font-size:.88rem; font-weight:800; letter-spacing:.05em; text-transform:uppercase; cursor:pointer; transition:background .2s,transform .2s,box-shadow .2s; box-shadow:0 6px 22px rgba(75,112,122,.35); display:flex; align-items:center; justify-content:center; gap:8px; margin-top:8px; }
        .lbtn:hover:not(:disabled) { background:var(--teal-m); transform:translateY(-2px); box-shadow:0 10px 28px rgba(75,112,122,.45); }
        .lbtn:disabled { opacity:.7; cursor:not-allowed; }
        .lspinner { width:15px; height:15px; border:2px solid rgba(255,255,255,.3); border-top-color:#fff; border-radius:50%; animation:lspin .7s linear infinite; }
        @keyframes lspin { to{transform:rotate(360deg)} }
        .lfooter { text-align:center; margin-top:20px; padding-top:18px; border-top:1px solid var(--bdr); font-size:.875rem; color:var(--soft); }
        .lfooter-link { font-weight:700; color:var(--teal); background:none; border:none; cursor:pointer; text-decoration:underline; text-underline-offset:3px; text-decoration-thickness:2px; transition:color .2s; font-family:'Outfit',sans-serif; font-size:.875rem; }
        .lfooter-link:hover { color:var(--teal-m); }
        .admin-banner { display:flex; flex-direction:column; gap:10px; background:#fffbeb; border:1px solid #fde68a; border-radius:14px; padding:14px 16px; margin-bottom:16px; }
        .admin-banner-link { display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:9px 18px; border-radius:10px; font-size:.82rem; font-weight:700; color:#fff; background:var(--teal); text-decoration:none; transition:background .2s; }
        .admin-banner-link:hover { background:var(--teal-m); }
        .invite-banner { display:flex; align-items:flex-start; gap:10px; background:rgba(75,112,122,.07); border:1px solid rgba(75,112,122,.18); border-radius:14px; padding:12px 14px; margin-bottom:16px; }
      `}</style>

      <div className="lbg">
        <div className="lcard">
          <div className="ltopbar" />
          <div className="linner">
            <div className="licon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4B707A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
            </div>
            <h2 className="ltitle">Welcome Back</h2>
            <p className="lsub">
              {inviteRole === "organizer" ? "Sign in to accept your organizer invitation" : "Sign in to your ConfForum account"}
            </p>

            {/* Admin banner */}
            {showAdminBanner && (
              <div className="admin-banner">
                <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0,marginTop:1}}>
                    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  <p style={{fontSize:".84rem",color:"#92400e",fontWeight:600}}>You are an Admin. Please login from the Admin Portal.</p>
                </div>
                <a href={ADMIN_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="admin-banner-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  Go to Admin Portal
                </a>
              </div>
            )}

            {/* Invite banner */}
            {inviteRole === "organizer" && (
              <div className="invite-banner">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#4B707A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0,marginTop:1}}>
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <p style={{fontSize:".83rem",color:"var(--txt)",fontWeight:500}}>
                  You've been invited as an <strong>Organizer</strong>. Sign in with your invited email to accept.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Email */}
              <div className="lfield">
                <label className="llabel">Email Address</label>
                <div style={{position:"relative"}}>
                  <input
                    type="email" placeholder="name@institution.edu"
                    defaultValue={inviteEmail || ""} readOnly={!!inviteEmail}
                    {...register("email", { required:"Email is required", pattern:{value:/^\S+@\S+$/i,message:"Invalid email"} })}
                    className={`linput${errors.email?" err":""}${inviteEmail?" locked":""}`}
                  />
                  {inviteEmail && (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{position:"absolute",right:13,top:"50%",transform:"translateY(-50%)"}}>
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                  )}
                </div>
                {errors.email && <p className="lerr">{errors.email.message}</p>}
              </div>

              {/* Password */}
              <div className="lfield">
                <div className="llabel-row">
                  <label className="llabel" style={{margin:0}}>Password</label>
                  <button type="button" className="lforgot" onClick={() => navigate("/forgot-password")}>Forgot?</button>
                </div>
                {/* FIX 4: single toggle icon — only one eye icon rendered at a time */}
                <div style={{position:"relative"}}>
                  <input
                    type={showPassword ? "text" : "password"} placeholder="••••••••"
                    {...register("password", { required:"Password is required", minLength:{value:6,message:"At least 6 characters"} })}
                    className={`linput pr${errors.password?" err":""}`}
                  />
                  <button type="button" className="ltoggle" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                      </svg>
                    ) : (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && <p className="lerr">{errors.password.message}</p>}
              </div>

              <button type="submit" className="lbtn" disabled={isSubmitting}>
                {isSubmitting ? (<><div className="lspinner"/>Signing In...</>) : "Sign In to Dashboard"}
              </button>
            </form>

            <div className="lfooter">
              New to ConfForum?{" "}
              <button className="lfooter-link" onClick={() => navigate(inviteEmail ? `/register?role=${inviteRole}&conferenceId=${inviteConferenceId}&email=${inviteEmail}` : "/register")}>
                Create an account
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;