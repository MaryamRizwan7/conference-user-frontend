import React from "react";
import Layout from "../../components/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("/api/auth/forgot-password", data);
      if (res?.data?.success) { toast.success(res.data.message, { duration: 3000 }); navigate("/login"); }
      else toast.error(res.data.message, { duration: 3000 });
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong", { duration: 3000 });
    }
  };

  return (
    <Layout title="ConfForum - Reset Password">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        :root {
          --teal:#4B707A; --teal-d:#2D5561; --teal-m:#5E8A95;
          --sage:#7F9C8E; --lime:#C5D9A4;
          --pale:#EEF5F4; --dark:#1C2B2E; --txt:#2A3E42; --soft:#5E787C; --bdr:#DDE9E6;
        }
        .fbg { min-height:100vh; display:flex; align-items:center; justify-content:center; background:var(--pale); padding:48px 16px; font-family:'Outfit',sans-serif; position:relative; overflow:hidden; }
        .fbg::before { content:''; position:absolute; width:560px; height:560px; border-radius:50%; background:radial-gradient(circle,rgba(75,112,122,.09) 0%,transparent 65%); top:-180px; right:-140px; pointer-events:none; }
        .fbg::after  { content:''; position:absolute; width:380px; height:380px; border-radius:50%; background:radial-gradient(circle,rgba(127,156,142,.07) 0%,transparent 65%); bottom:-80px; left:-100px; pointer-events:none; }
        .fcard { background:#fff; border-radius:24px; box-shadow:0 20px 56px rgba(28,43,46,.1),0 4px 16px rgba(28,43,46,.05); border:1px solid var(--bdr); width:100%; max-width:440px; overflow:hidden; position:relative; z-index:1; }
        .ftopbar { height:4px; background:linear-gradient(90deg,var(--teal-d),var(--teal),var(--sage),var(--lime)); }
        .finner { padding:44px 40px 40px; }
        .ficon { width:66px; height:66px; border-radius:20px; background:var(--pale); border:1px solid rgba(75,112,122,.18); display:flex; align-items:center; justify-content:center; margin:0 auto 22px; box-shadow:0 4px 14px rgba(75,112,122,.12); }
        .ftitle { font-family:'DM Serif Display',serif; font-size:2rem; font-weight:400; font-style:italic; color:var(--dark); text-align:center; margin-bottom:5px; }
        .fsub { font-size:.875rem; color:var(--soft); text-align:center; margin-bottom:30px; }
        .ffield { margin-bottom:16px; }
        .flabel { display:block; font-size:.67rem; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--txt); margin-bottom:6px; }
        .finput { width:100%; padding:13px 15px; border-radius:12px; border:1.5px solid var(--bdr); background:#fafcfb; font-family:'Outfit',sans-serif; font-size:.915rem; color:var(--dark); outline:none; transition:border-color .2s,box-shadow .2s,background .2s; box-sizing:border-box; }
        .finput:focus { border-color:var(--teal); background:#fff; box-shadow:0 0 0 3px rgba(75,112,122,.1); }
        .finput.err { border-color:#e53e3e; background:#fff8f8; }
        .ferr { font-size:.72rem; color:#e53e3e; margin-top:4px; font-style:italic; }
        .fbtn { width:100%; padding:14px; border-radius:12px; border:none; background:var(--teal); color:#fff; font-family:'Outfit',sans-serif; font-size:.88rem; font-weight:800; letter-spacing:.05em; text-transform:uppercase; cursor:pointer; transition:background .2s,transform .2s,box-shadow .2s; box-shadow:0 6px 22px rgba(75,112,122,.35); margin-top:8px; }
        .fbtn:hover { background:var(--teal-m); transform:translateY(-2px); box-shadow:0 10px 28px rgba(75,112,122,.45); }
        .fbtn:active { transform:scale(.98); }
        .fback { width:100%; margin-top:10px; padding:10px; background:none; border:none; cursor:pointer; font-family:'Space Mono',monospace; font-size:.62rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:rgba(75,112,122,.45); transition:color .2s; }
        .fback:hover { color:var(--teal); }
      `}</style>

      <div className="fbg">
        <div className="fcard">
          <div className="ftopbar" />
          <div className="finner">
            <div className="ficon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4B707A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
              </svg>
            </div>
            <h2 className="ftitle">Recover Account</h2>
            <p className="fsub">Verify your identity to reset your password</p>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="ffield">
                <label className="flabel">Registeteal Email</label>
                <input type="email" placeholder="Enter your email" {...register("email",{requiteal:"Email is requiteal"})} className={`finput${errors.email?" err":""}`}/>
                {errors.email && <p className="ferr">{errors.email.message}</p>}
              </div>
              <div className="ffield">
                <label className="flabel">Secret Recovery Key</label>
                <input type="text" placeholder="Enter your recovery key" {...register("recovery_key",{requiteal:"Recovery key is requiteal"})} className={`finput${errors.recovery_key?" err":""}`}/>
                {errors.recovery_key && <p className="ferr">{errors.recovery_key.message}</p>}
              </div>
              <div className="ffield">
                <label className="flabel">New Secure Password</label>
                <input type="password" placeholder="Minimum 6 characters" {...register("newPassword",{requiteal:"Password is requiteal",minLength:{value:6,message:"Must be at least 6 characters"}})} className={`finput${errors.newPassword?" err":""}`}/>
                {errors.newPassword && <p className="ferr">{errors.newPassword.message}</p>}
              </div>
              <button type="submit" className="fbtn">Update Ctealentials</button>
              <button type="button" className="fback" onClick={() => navigate("/login")}>← Return to Sign In</button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ForgotPassword;