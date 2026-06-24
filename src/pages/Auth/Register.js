import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { Toaster, toast } from "react-hot-toast";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";

const Register = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role");
  const conferenceName = searchParams.get("conferenceName");
  const conferenceId = searchParams.get("conferenceId");
  const emailFromUrl = searchParams.get("email"); // 👈 grab email from URL
  const isReviewer = role === "reviewer";
  const [expertiseOptions, setExpertiseOptions] = useState([]);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    defaultValues: { expertise: [] }
  });
  const navigate = useNavigate();

  // 👇 Pre-fill email from URL into the form on mount
  useEffect(() => {
    if (emailFromUrl) {
      setValue("email", decodeURIComponent(emailFromUrl));
    }
  }, [emailFromUrl, setValue]);

  useEffect(() => {
    const fetchConference = async () => {
      try {
        const res = await axios.get(`/api/conference/get-conference/${conferenceId}`);
        setExpertiseOptions(res.data.expertise);
      } catch (error) {
        console.error("Error fetching conference:", error);
        toast.error("Something went wrong while fetching conference details");
      }
    };
    if (conferenceId) fetchConference();
  }, [conferenceId]);

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, conferenceName, conferenceId, role };
      const res = await axios.post("api/auth/register", payload);
      if (res.data.success) { toast.success(res.data.message); navigate("/login"); }
      else toast.error(res.data.message);
    } catch (error) {
      toast.error("Something went wrong", { duration: 3000 });
    }
  };

  const inp = (hasErr) => `linput${hasErr ? " err" : ""}`;

  return (
    <Layout title="ConfForum - Register">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        :root {
          --teal:#4B707A; --teal-d:#2D5561; --teal-m:#5E8A95;
          --sage:#7F9C8E; --sage-l:#A8C4B8; --lime:#C5D9A4;
          --pale:#EEF5F4; --dark:#1C2B2E; --txt:#2A3E42; --soft:#5E787C; --bdr:#DDE9E6;
        }
        .rbg { min-height:100vh; display:flex; align-items:center; justify-content:center; background:var(--pale); padding:48px 16px; font-family:'Outfit',sans-serif; position:relative; overflow:hidden; }
        .rbg::before { content:''; position:absolute; width:700px; height:700px; border-radius:50%; background:radial-gradient(circle,rgba(75,112,122,.08) 0%,transparent 65%); top:-250px; right:-200px; pointer-events:none; }
        .rbg::after  { content:''; position:absolute; width:450px; height:450px; border-radius:50%; background:radial-gradient(circle,rgba(127,156,142,.07) 0%,transparent 65%); bottom:-100px; left:-120px; pointer-events:none; }
        .rcard { background:#fff; border-radius:24px; box-shadow:0 20px 56px rgba(28,43,46,.1),0 4px 16px rgba(28,43,46,.05); border:1px solid var(--bdr); width:100%; max-width:580px; overflow:hidden; position:relative; z-index:1; margin:24px 0; }
        .rtopbar { height:4px; background:linear-gradient(90deg,var(--teal-d),var(--teal),var(--sage),var(--lime)); }
        .rinner { padding:40px 40px 36px; }
        .ricon { width:66px; height:66px; border-radius:20px; background:var(--pale); border:1px solid rgba(75,112,122,.18); display:flex; align-items:center; justify-content:center; margin:0 auto 20px; box-shadow:0 4px 14px rgba(75,112,122,.12); }
        .rtitle { font-family:'DM Serif Display',serif; font-size:2rem; font-weight:400; font-style:italic; color:var(--dark); text-align:center; margin-bottom:4px; }
        .rsub { font-size:.875rem; color:var(--soft); text-align:center; margin-bottom:28px; }
        .rgrid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        @media(max-width:520px){ .rgrid{grid-template-columns:1fr;} }
        .rfull { grid-column:1/-1; }
        .rfield { display:flex; flex-direction:column; gap:5px; }
        .rlabel { font-size:.67rem; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--txt); }
        .linput { width:100%; padding:13px 15px; border-radius:12px; border:1.5px solid var(--bdr); background:#fafcfb; font-family:'Outfit',sans-serif; font-size:.9rem; color:var(--dark); outline:none; transition:border-color .2s,box-shadow .2s; box-sizing:border-box; }
        .linput:focus { border-color:var(--teal); background:#fff; box-shadow:0 0 0 3px rgba(75,112,122,.1); }
        .linput.err { border-color:#e53e3e; background:#fff8f8; }
        .linput.locked { background:#f0f5f4; color:var(--soft); cursor:not-allowed; border-color:var(--bdr); }
        .locked-badge { font-size:.65rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--teal); background:rgba(75,112,122,.1); border:1px solid rgba(75,112,122,.2); border-radius:6px; padding:2px 7px; display:inline-flex; align-items:center; gap:4px; width:fit-content; }
        .rerr { font-size:.72rem; color:#e53e3e; font-style:italic; }
        .rexpertise { background:var(--pale); padding:18px; border-radius:14px; border:1px solid var(--bdr); }
        .rexp-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:10px; }
        @media(max-width:440px){ .rexp-grid{grid-template-columns:1fr;} }
        .rcheck { display:flex; align-items:center; gap:10px; padding:10px 13px; background:#fff; border-radius:10px; border:1.5px solid var(--bdr); cursor:pointer; transition:border-color .2s; }
        .rcheck:hover { border-color:rgba(75,112,122,.3); }
        .rcheck input[type="checkbox"] { width:15px; height:15px; accent-color:var(--teal); cursor:pointer; }
        .rcheck label { font-size:.875rem; font-weight:500; color:var(--txt); cursor:pointer; user-select:none; }
        .rbtn { width:100%; padding:14px; border-radius:12px; border:none; background:var(--teal); color:#fff; font-family:'Outfit',sans-serif; font-size:.88rem; font-weight:800; letter-spacing:.05em; text-transform:uppercase; cursor:pointer; transition:background .2s,transform .2s,box-shadow .2s; box-shadow:0 6px 22px rgba(75,112,122,.35); margin-top:6px; }
        .rbtn:hover { background:var(--teal-m); transform:translateY(-2px); box-shadow:0 10px 28px rgba(75,112,122,.45); }
        .rbtn:active { transform:scale(.98); }
        .rfooter { text-align:center; padding-top:18px; border-top:1px solid var(--bdr); margin-top:20px; font-size:.875rem; color:var(--soft); }
        .rfooter-link { font-weight:700; color:var(--teal); background:none; border:none; cursor:pointer; text-decoration:underline; text-underline-offset:3px; text-decoration-thickness:2px; transition:color .2s; font-family:'Outfit',sans-serif; font-size:.875rem; }
        .rfooter-link:hover { color:var(--teal-m); }
      `}</style>

      <div className="rbg">
        <Toaster position="top-center" reverseOrder={false} />
        <div className="rcard">
          <div className="rtopbar" />
          <div className="rinner">
            <div className="ricon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4B707A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" />
              </svg>
            </div>
            <h2 className="rtitle">Create Account</h2>
            <p className="rsub">Join our global community of researchers</p>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="rgrid">
                <div className="rfield">
                  <label className="rlabel">Full Name</label>
                  <input type="text" placeholder="John Doe" {...register("name", { required: "Name is required" })} className={inp(errors.name)} required />
                  {errors.name && <p className="rerr">{errors.name.message}</p>}
                </div>

                {/* 👇 EMAIL FIELD — locked if coming from invite URL */}
                <div className="rfield">
                  <label className="rlabel" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    Email Address
                    {emailFromUrl && (
                      <span className="locked-badge">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                        </svg>
                        Locked
                      </span>
                    )}
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                    })}
                    className={`${inp(errors.email)}${emailFromUrl ? " locked" : ""}`}
                    readOnly={!!emailFromUrl}      // 👈 prevents typing
                    tabIndex={emailFromUrl ? -1 : 0} // 👈 skip tab focus when locked
                    required
                  />
                  {errors.email && <p className="rerr">{errors.email.message}</p>}
                </div>

                <div className="rfield">
                  <label className="rlabel">Password</label>
                  <input type="password" placeholder="••••••••" {...register("password", { required: "Password is required", minLength: { value: 6, message: "At least 6 characters" } })} className={inp(errors.password)} required />
                  {errors.password && <p className="rerr">{errors.password.message}</p>}
                </div>
                <div className="rfield">
                  <label className="rlabel">Phone Number</label>
                  <input type="tel" placeholder="+1 (234) 567-890" {...register("phone", { required: "Phone is required" })} className={inp(errors.phone)} required />
                  {errors.phone && <p className="rerr">{errors.phone.message}</p>}
                </div>
                <div className="rfield rfull">
                  <label className="rlabel">Mailing Address</label>
                  <input type="text" placeholder="123 Conference Way, City, Country" {...register("address", { required: "Address is required" })} className={inp(errors.address)} required />
                  {errors.address && <p className="rerr">{errors.address.message}</p>}
                </div>
              </div>

              {isReviewer && Array.isArray(expertiseOptions) && expertiseOptions.length > 0 && (
                <div className="rexpertise">
                  <label className="rlabel">Areas of Specialization</label>
                  <div className="rexp-grid">
                    {expertiseOptions.map((exp, i) => (
                      <div key={i} className="rcheck">
                        <input type="checkbox" id={`exp-${i}`} {...register("expertise")} value={exp} />
                        <label htmlFor={`exp-${i}`}>{exp}</label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="rfield">
                <label className="rlabel">Secret Recovery Key</label>
                <input type="text" placeholder="Memorable phrase for password reset" {...register("recovery_key", { required: "Recovery Key is required" })} className={inp(errors.recovery_key)} required />
                {errors.recovery_key && <p className="rerr">{errors.recovery_key.message}</p>}
              </div>

              <button type="submit" className="rbtn">
                {isReviewer ? "Register as Reviewer" : "Create Account"}
              </button>
            </form>

            <div className="rfooter">
              Already have an account?{" "}
              <button
                className="rfooter-link"
                onClick={() => navigate(
                  role && conferenceId && emailFromUrl
                    ? `/login?role=${role}&conferenceId=${conferenceId}&conferenceName=${conferenceName}&email=${emailFromUrl}`
                    : "/login"
                )}
              >
                Sign in instead
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Register;