import React, { useState, useEffect } from "react";
import { useAuth } from "../context/Auth";
import { toast } from "react-hot-toast";
import { useNavigate, NavLink, Link } from "react-router-dom";

const Header = () => {
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isOrganizer = auth?.roles?.some((r) => r.role === "organizer");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest(".cf-user-area")) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    setAuth({ ...auth, user: null, token: "" });
    localStorage.removeItem("auth");
    toast.success("Logout Successfully", { duration: 3000 });
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Space+Mono:wght@700&display=swap');

        .cf-nav {
          font-family: 'Outfit', sans-serif;
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          background: rgba(75,112,122,0.75);
          backdrop-filter: blur(24px) saturate(200%);
          -webkit-backdrop-filter: blur(24px) saturate(200%);
          border-bottom: 1px solid rgba(107,154,168,0.25);
          box-shadow: 0 2px 24px rgba(0,0,0,0.14);
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .cf-nav.cf-scrolled {
          background: rgba(75,112,122,0.92);
          border-bottom: 1px solid rgba(107,154,168,0.2);
          box-shadow: 0 2px 28px rgba(0,0,0,0.22);
        }

        .cf-inner {
          max-width: 1300px; margin: 0 auto;
          padding: 0 24px; height: 72px;
          display: flex; align-items: center; justify-content: space-between;
        }

        /* Logo */
        .cf-logo { display:flex; align-items:center; gap:14px; text-decoration:none; flex-shrink:0; }
        .cf-logo-img { height:98px; width:auto; object-fit:contain; transition:transform .3s ease, filter .3s ease; filter:drop-shadow(0 2px 8px rgba(168,222,222,0.3)); }
        .cf-logo:hover .cf-logo-img { transform:scale(1.06); filter:drop-shadow(0 4px 16px rgba(168,222,222,0.5)); }
        .cf-logo-text { font-family:'Outfit',sans-serif; font-weight:800; font-size:1.22rem; color:#fff; letter-spacing:-.02em; }
        .cf-logo-text span { color:#a8dede; }

        /* Desktop nav */
        .cf-desktop { display:flex; align-items:center; gap:32px; }
        .cf-link { position:relative; color:rgba(255,255,255,.85); font-weight:600; font-size:.78rem; letter-spacing:.1em; text-transform:uppercase; text-decoration:none; transition:color .2s; padding-bottom:2px; white-space:nowrap; }
        .cf-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:1.5px; background:#a8dede; border-radius:99px; transition:width .25s ease; }
        .cf-link:hover { color:#fff; }
        .cf-link:hover::after, .cf-link.active::after { width:100%; }

        /* Auth buttons */
        .cf-auth { display:flex; align-items:center; gap:10px; }
        .cf-btn-ghost { padding:8px 20px; border-radius:8px; font-family:'Outfit',sans-serif; font-weight:600; font-size:.76rem; letter-spacing:.08em; text-transform:uppercase; color:rgba(255,255,255,.88); background:transparent; border:1.5px solid rgba(255,255,255,.22); text-decoration:none; transition:background .2s,border-color .2s; white-space:nowrap; }
        .cf-btn-ghost:hover { background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.38); }
        .cf-btn-solid { padding:8px 20px; border-radius:8px; font-family:'Outfit',sans-serif; font-weight:700; font-size:.76rem; letter-spacing:.08em; text-transform:uppercase; color:#fff; background:#4B707A; border:none; text-decoration:none; transition:background .2s,box-shadow .2s; box-shadow:0 2px 12px rgba(75,112,122,.35); cursor:pointer; white-space:nowrap; }
        .cf-btn-solid:hover { background:#5E8A95; box-shadow:0 4px 18px rgba(75,112,122,.45); }

        /* User dropdown */
        .cf-user-area { position:relative; }
        .cf-user-btn { display:flex; align-items:center; gap:9px; padding:7px 14px; border-radius:10px; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.18); color:#fff; cursor:pointer; transition:background .2s; font-family:'Outfit',sans-serif; font-size:.84rem; font-weight:600; white-space:nowrap; }
        .cf-user-btn:hover { background:rgba(255,255,255,.18); }
        .cf-avatar { width:28px; height:28px; border-radius:50%; background:rgba(255,255,255,.2); display:flex; align-items:center; justify-content:center; font-size:.72rem; font-weight:800; color:#fff; flex-shrink:0; }
        .cf-drop { position:absolute; right:0; top:calc(100% + 12px); width:220px; background:#fff; border-radius:16px; box-shadow:0 16px 48px rgba(0,0,0,.16); border:1px solid rgba(221,233,230,.6); overflow:hidden; z-index:200; }
        .cf-drop-item { display:flex; align-items:center; gap:8px; padding:11px 16px; font-size:.85rem; font-weight:600; color:#2A3E42; text-decoration:none; transition:background .18s,color .18s; cursor:pointer; background:none; border:none; width:100%; text-align:left; font-family:'Outfit',sans-serif; }
        .cf-drop-item:hover { background:#EEF5F4; color:#4B707A; }
        .cf-drop-item.danger { color:#5E787C; }
        .cf-drop-item.danger:hover { background:#EEF5F4; color:#2D5561; }

        /* Hamburger — hidden on desktop */
        .cf-hamburger { display:none; background:none; border:none; cursor:pointer; color:#fff; padding:6px; align-items:center; justify-content:center; border-radius:8px; transition:background .2s; }
        .cf-hamburger:hover { background:rgba(255,255,255,.1); }

        /* Mobile menu — hidden by default */
        .cf-mobile-menu { display:none; }
        .cf-mobile-link { color:rgba(255,255,255,.85); font-weight:600; font-size:.84rem; letter-spacing:.08em; text-transform:uppercase; text-decoration:none; padding:12px 0; display:block; border-bottom:1px solid rgba(255,255,255,.07); transition:color .2s; }
        .cf-mobile-link:last-child { border-bottom:none; }
        .cf-mobile-link:hover { color:#fff; }
        .cf-mobile-divider { height:1px; background:rgba(255,255,255,.07); margin:4px 0; }
        .cf-mobile-btn { display:block; width:100%; text-align:left; padding:12px 0; font-family:'Outfit',sans-serif; font-size:.84rem; font-weight:600; letter-spacing:.08em; text-transform:uppercase; background:none; border:none; cursor:pointer; border-bottom:1px solid rgba(255,255,255,.07); transition:color .2s; }
        .cf-mobile-btn.sign-out { color:rgba(255,180,180,.8); }
        .cf-mobile-btn.sign-out:hover { color:#fff; }
        .cf-mobile-btn.panel { color:rgba(255,255,255,.85); }
        .cf-mobile-btn.panel:hover { color:#fff; }

        /* ── BREAKPOINTS ── */
        @media (max-width: 768px) {
          /* Hide desktop nav + auth buttons */
          .cf-desktop { display:none !important; }
          .cf-auth { display:none !important; }

          /* Show hamburger */
          .cf-hamburger { display:flex !important; }

          /* Show mobile menu when open */
          .cf-mobile-menu.open {
            display:flex;
            flex-direction:column;
            padding:8px 24px 20px;
            border-top:1px solid rgba(255,255,255,.1);
          }
        }

        @media (max-width: 480px) {
          .cf-inner { padding:0 16px; }
          .cf-logo-img { height:36px; }
          .cf-logo-text { font-size:1rem; }
        }
      `}</style>

      <nav className={`cf-nav${scrolled ? " cf-scrolled" : ""}`}>
        <div className="cf-inner">

          {/* Logo */}
          <Link to="/" className="cf-logo">
            <img src="/Clogo.png" alt="ConfForum" className="cf-logo-img" />
            <span className="cf-logo-text">Conf<span>Forum</span></span>
          </Link>

          {/* Desktop nav links */}
          <div className="cf-desktop">
            <NavLink to="/" className={({isActive}) => `cf-link${isActive?" active":""}`}>Home</NavLink>
            <NavLink to="/learn-more" className={({isActive}) => `cf-link${isActive?" active":""}`}>About</NavLink>
            {auth?.user && (
              <>
                <NavLink to="/all-conferences" className={({isActive}) => `cf-link${isActive?" active":""}`}>Conferences</NavLink>
                {isOrganizer && (
                  <NavLink to="/userdashboard/create-conference" className={({isActive}) => `cf-link${isActive?" active":""}`}>Create</NavLink>
                )}
              </>
            )}
          </div>

          {/* Right side — auth + hamburger */}
          <div style={{display:"flex", alignItems:"center", gap:10}}>

            {/* Desktop auth */}
            <div className="cf-auth">
              {!auth?.user ? (
                <>
                  <NavLink to="/login" className="cf-btn-ghost">Sign In</NavLink>
                  <NavLink to="/register" className="cf-btn-solid">Get Started</NavLink>
                </>
              ) : (
                <div className="cf-user-area">
                  <button className="cf-user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <div className="cf-avatar">{auth.user.name.charAt(0).toUpperCase()}</div>
                    <span>{auth.user.name}</span>
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" style={{opacity:.6}}>
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06 0L10 10.293l3.71-3.08a.75.75 0 111.04 1.08l-4.25 3.5a.75.75 0 01-.98 0l-4.25-3.5a.75.75 0 010-1.08z" clipRule="evenodd"/>
                    </svg>
                  </button>
                  {dropdownOpen && (
                    <div className="cf-drop">
                      <div style={{padding:"8px 8px 4px"}}>
                        <NavLink
                          to={`/${auth?.user?.role === 1 ? "admindashboard/admin-dashboard" : "userdashboard/user-dashboard"}`}
                          className="cf-drop-item"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{opacity:.5}}>
                            <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                          </svg>
                          Control Panel
                        </NavLink>
                        <button onClick={handleLogout} className="cf-drop-item danger">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{opacity:.5}}>
                            <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Hamburger */}
            <button className="cf-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`cf-mobile-menu${menuOpen ? " open" : ""}`}>
          <NavLink to="/" className="cf-mobile-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/learn-more" className="cf-mobile-link" onClick={() => setMenuOpen(false)}>About</NavLink>
          {auth?.user && (
            <NavLink to="/all-conferences" className="cf-mobile-link" onClick={() => setMenuOpen(false)}>Conferences</NavLink>
          )}
          {isOrganizer && (
            <NavLink to="/userdashboard/create-conference" className="cf-mobile-link" onClick={() => setMenuOpen(false)}>Create</NavLink>
          )}
          {auth?.user ? (
            <>
              <button className="cf-mobile-btn panel" onClick={() => { navigate(auth?.user?.role === 1 ? "/admindashboard/admin-dashboard" : "/userdashboard/user-dashboard"); setMenuOpen(false); }}>
                Control Panel
              </button>
              <button className="cf-mobile-btn sign-out" onClick={() => { handleLogout(); setMenuOpen(false); }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="cf-mobile-link" onClick={() => setMenuOpen(false)}>Sign In</NavLink>
              <NavLink to="/register" className="cf-mobile-link" onClick={() => setMenuOpen(false)}>Get Started</NavLink>
            </>
          )}
        </div>
      </nav>

      {/* Spacer */}
      <div style={{height:72}} />
    </>
  );
};

export default Header;