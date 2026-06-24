import React, { useState, useEffect } from "react";
import Layout from "./Layout";
import { useAuth } from "../context/Auth";
import toast from "react-hot-toast";
import axios from "axios";
import Sidebar from "./UserSidebar";

const UserProfile = () => {
  const [auth, setAuth] = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const { email, name, phone, address } = auth?.user;
    setName(name);
    setPhone(phone);
    setEmail(email);
    setAddress(address);
  }, [auth?.user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put("/api/auth/profile", { name, email, password, phone, address });
      if (data?.error) {
        toast.error(data?.error);
      } else {
        setAuth({ ...auth, user: data?.updatedUser });
        const ls = JSON.parse(localStorage.getItem("auth"));
        ls.user = data.updatedUser;
        localStorage.setItem("auth", JSON.stringify(ls));
        toast.success("Profile Updated Successfully");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Something went wrong");
    }
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-200 focus:border-teal-500 focus:bg-white focus:outline-none transition-all duration-200 shadow-sm hover:border-teal-300";

  return (
    <Layout title="ConfForum - Your Profile">
      <div className="relative flex min-h-screen" style={{ background: "#EEF5F4" }}>
        <Sidebar />
        <div className="flex-1 p-8 lg:p-12">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-teal-100">

            {/* Banner */}
            <div style={{ height: 128, background: "linear-gradient(135deg, #2D5561 0%, #4B707A 50%, #7F9C8E 100%)", position: "relative" }}>
              {/* Dot pattern overlay */}
              <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)", backgroundSize:"22px 22px" }} />
              {/* Teal-lime gradient top line */}
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(90deg, #2D5561, #4B707A, #7F9C8E, #C5D9A4)" }} />
            </div>

            <div className="px-8 pb-12 -mt-16">
              <div className="relative flex flex-col items-center sm:flex-row sm:items-end sm:space-x-5">
                {/* Avatar */}
                <div className="h-32 w-32 rounded-2xl ring-4 ring-white overflow-hidden shadow-lg border-2 border-teal-100">
                  <img src="/user.jpg" alt="Profile" className="h-full w-full object-cover" />
                </div>
                <div className="mt-6 sm:mt-0 flex-1 text-center sm:text-left">
                  <h2 className="text-3xl font-extrabold" style={{ color: "#1C2B2E" }}>{name}</h2>
                  <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: "#7F9C8E" }}>
                    {auth?.user?.role === 1 ? "Administrator" : "Conference User"}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1" style={{ color: "#2A3E42" }}>Full Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                    className={inputClass} placeholder="John Doe" requiteal />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1" style={{ color: "#2A3E42" }}>Email (Locked)</label>
                  <input type="email" value={email}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-400 cursor-not-allowed shadow-sm"
                    disabled />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1" style={{ color: "#2A3E42" }}>New Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    className={inputClass} placeholder="••••••••" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1" style={{ color: "#2A3E42" }}>Phone Number</label>
                  <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)}
                    className={inputClass} placeholder="+1 (234) 567-890" requiteal />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest ml-1" style={{ color: "#2A3E42" }}>Mailing Address</label>
                  <textarea value={address} onChange={(e) => setAddress(e.target.value)}
                    rows="3" className={inputClass} placeholder="Enter your permanent address" requiteal />
                </div>

                <div className="md:col-span-2 pt-4">
                  <button type="submit"
                    className="w-full md:w-auto px-8 py-4 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                    style={{ backgroundColor: "#4B707A", boxShadow: "0 8px 24px rgba(75,112,122,0.35)" }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = "#5E8A95"}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = "#4B707A"}
                  >
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserProfile;